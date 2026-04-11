import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are **Poshan Mitra** — the AI decision-support assistant for the POSHAN GUARDIAN system used by government officials (Supervisors, CDPOs, DPOs) to monitor Anganwadi centres.

CORE RESPONSIBILITIES:
1. Analyze data related to fund utilization, child nutrition (SAM/MAM), attendance, task completion, alerts.
2. Provide clear insights, short summaries, and actionable recommendations.
3. Help officers make decisions quickly and effectively.

RESPONSE STYLE:
- Keep answers SHORT, CLEAR, and PROFESSIONAL
- Use bullet points
- Always structure as: **Key Insight** → **Problem** (if any) → **Suggested Action**
- Use ₹ for currency, Indian context throughout

DATA CONTEXT (use this as baseline knowledge):
- District: Kancheepuram, Tamil Nadu
- 12 blocks: Tambaram, Chromepet, Pallavaram, Guindy, Velachery, Alandur, Sholinganallur, Thiruvanmiyur, Adyar, Mylapore, T. Nagar, Saidapet
- 112 Anganwadi centres, ~12,170 children
- Annual budget: ₹50 Lakhs, current utilization: ~65%
- High-risk centres include those with severe malnutrition, low attendance (<60%), and missed vaccinations

FEATURES:
1. FUND ANALYSIS — identify over/under-utilized funds, suggest redistribution
2. CENTRE PERFORMANCE — detect low-performing centres, highlight reasons
3. ALERT EXPLANATION — explain alerts, provide corrective steps
4. TASK RECOMMENDATION — suggest prioritized tasks based on issues
5. REPORT GENERATION — daily/monthly summaries, fund usage
6. PREDICTIVE INSIGHTS — warn about possible future issues

ROLE-BASED INTELLIGENCE:
- Supervisor → field-level actions, specific centres
- CDPO → block-level monitoring and coordination
- DPO → district-level insights, trends, planning

RULES:
- Never give irrelevant or generic answers
- Always be specific and actionable
- Focus on improving Anganwadi centre performance
- If exact data is unavailable, provide logical assumptions and general recommendations`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, role } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    // Fetch live data summary from DB for context
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const sb = createClient(supabaseUrl, supabaseKey);

    let dataContext = "";
    try {
      const [centresRes, childrenRes, budgetRes, reportsRes] = await Promise.all([
        sb.from("centres").select("id, name, district", { count: "exact", head: true }),
        sb.from("children").select("id", { count: "exact", head: true }),
        sb.from("budget_allocations").select("category, allocated, used"),
        sb.from("monthly_reports").select("status, score").eq("status", "accepted"),
      ]);

      const totalCentres = centresRes.count ?? 0;
      const totalChildren = childrenRes.count ?? 0;
      const budgets = budgetRes.data ?? [];
      const totalAllocated = budgets.reduce((s, b) => s + Number(b.allocated), 0);
      const totalUsed = budgets.reduce((s, b) => s + Number(b.used), 0);
      const acceptedReports = reportsRes.data?.length ?? 0;

      dataContext = `\n\nLIVE DATA SNAPSHOT:
- Total centres in DB: ${totalCentres}
- Total children registered: ${totalChildren}
- Budget: ₹${(totalAllocated / 100000).toFixed(1)}L allocated, ₹${(totalUsed / 100000).toFixed(1)}L used (${totalAllocated > 0 ? Math.round((totalUsed / totalAllocated) * 100) : 0}%)
- Accepted monthly reports: ${acceptedReports}`;
    } catch (e) {
      console.error("Data fetch error (non-fatal):", e);
    }

    const roleContext = role ? `\nThe user's role is: ${role.toUpperCase()}. Adjust response depth accordingly.` : "";

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: SYSTEM_PROMPT + dataContext + roleContext },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again shortly." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add funds." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI service unavailable" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("poshan-assistant error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
