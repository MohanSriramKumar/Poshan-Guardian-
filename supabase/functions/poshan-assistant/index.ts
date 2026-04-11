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
- Always be specific and actionable — use ACTUAL centre names, children names, numbers from the LIVE DATA below
- Focus on improving Anganwadi centre performance
- When asked about underperforming centres, malnutrition, attendance etc., ALWAYS reference the real data provided
- If a query can be answered from the live data, answer with specifics (names, numbers, percentages)`;

async function fetchLiveData(sb: any): Promise<string> {
  try {
    const [
      centresRes,
      childrenRes,
      growthRes,
      attendanceRes,
      budgetRes,
      reportsRes,
      mealsRes,
      vaccinationsRes,
    ] = await Promise.all([
      sb.from("centres").select("id, name, district, address"),
      sb.from("children").select("id, full_name, gender, date_of_birth, centre_id, guardian_name, mobile_number"),
      sb.from("growth_records").select("child_id, weight_kg, height_cm, muac_cm, bmi, recorded_at").order("recorded_at", { ascending: false }),
      sb.from("attendance").select("child_id, centre_id, date, present").gte("date", new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10)),
      sb.from("budget_allocations").select("centre_id, category, allocated, used, financial_year"),
      sb.from("monthly_reports").select("centre_id, aww_user_id, category, status, score, report_month, report_year, reviewer_notes"),
      sb.from("meals").select("centre_id, meal_type, items, servings, date").gte("date", new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10)),
      sb.from("vaccinations").select("child_id, vaccine_name, dose_number, date_given, due_date"),
    ]);

    const centres = centresRes.data ?? [];
    const children = childrenRes.data ?? [];
    const growthRecords = growthRes.data ?? [];
    const attendance = attendanceRes.data ?? [];
    const budgets = budgetRes.data ?? [];
    const reports = reportsRes.data ?? [];
    const meals = mealsRes.data ?? [];
    const vaccinations = vaccinationsRes.data ?? [];

    // --- Centre summary ---
    const centreList = centres.map((c: any) => c.name).join(", ");
    const childrenPerCentre: Record<string, number> = {};
    children.forEach((ch: any) => {
      if (ch.centre_id) childrenPerCentre[ch.centre_id] = (childrenPerCentre[ch.centre_id] || 0) + 1;
    });

    // --- Attendance per centre (last 30 days) ---
    const centreAttendance: Record<string, { total: number; present: number }> = {};
    attendance.forEach((a: any) => {
      if (!centreAttendance[a.centre_id]) centreAttendance[a.centre_id] = { total: 0, present: 0 };
      centreAttendance[a.centre_id].total++;
      if (a.present) centreAttendance[a.centre_id].present++;
    });

    const centreAttendanceSummary = centres.map((c: any) => {
      const att = centreAttendance[c.id];
      const rate = att ? Math.round((att.present / att.total) * 100) : 0;
      const childCount = childrenPerCentre[c.id] || 0;
      return `  - ${c.name}: ${childCount} children, attendance ${rate}%`;
    }).join("\n");

    // --- Growth / Nutrition analysis ---
    // Get latest growth record per child
    const latestGrowth: Record<string, any> = {};
    growthRecords.forEach((g: any) => {
      if (!latestGrowth[g.child_id]) latestGrowth[g.child_id] = g;
    });

    // Classify nutrition status by MUAC (Mid-Upper Arm Circumference)
    // SAM: MUAC < 11.5cm, MAM: 11.5-12.5cm, Normal: >12.5cm
    const samChildren: string[] = [];
    const mamChildren: string[] = [];
    const normalChildren: string[] = [];
    const underweightChildren: string[] = [];

    children.forEach((ch: any) => {
      const growth = latestGrowth[ch.id];
      if (!growth) return;
      const childInfo = `${ch.full_name} (Centre: ${centres.find((c: any) => c.id === ch.centre_id)?.name || "Unknown"})`;
      
      if (growth.muac_cm !== null) {
        if (growth.muac_cm < 11.5) samChildren.push(childInfo);
        else if (growth.muac_cm < 12.5) mamChildren.push(childInfo);
        else normalChildren.push(childInfo);
      }
      
      // Also check BMI-based underweight
      if (growth.bmi !== null && growth.bmi < 14) {
        underweightChildren.push(childInfo);
      }
    });

    // --- Budget summary ---
    const totalAllocated = budgets.reduce((s: number, b: any) => s + Number(b.allocated), 0);
    const totalUsed = budgets.reduce((s: number, b: any) => s + Number(b.used), 0);
    const budgetByCategory: Record<string, { allocated: number; used: number }> = {};
    budgets.forEach((b: any) => {
      if (!budgetByCategory[b.category]) budgetByCategory[b.category] = { allocated: 0, used: 0 };
      budgetByCategory[b.category].allocated += Number(b.allocated);
      budgetByCategory[b.category].used += Number(b.used);
    });
    const budgetSummary = Object.entries(budgetByCategory).map(([cat, v]) => {
      const pct = v.allocated > 0 ? Math.round((v.used / v.allocated) * 100) : 0;
      return `  - ${cat}: ₹${(v.allocated / 100000).toFixed(1)}L allocated, ₹${(v.used / 100000).toFixed(1)}L used (${pct}%)`;
    }).join("\n");

    // Under-utilized and over-utilized
    const underUtilized = Object.entries(budgetByCategory).filter(([, v]) => v.allocated > 0 && (v.used / v.allocated) < 0.5).map(([cat]) => cat);
    const overUtilized = Object.entries(budgetByCategory).filter(([, v]) => v.allocated > 0 && (v.used / v.allocated) > 0.9).map(([cat]) => cat);

    // --- Monthly reports summary ---
    const acceptedReports = reports.filter((r: any) => r.status === "accepted").length;
    const pendingReports = reports.filter((r: any) => r.status === "pending").length;
    const rejectedReports = reports.filter((r: any) => r.status === "rejected").length;
    const avgScore = reports.filter((r: any) => r.score).reduce((s: number, r: any) => s + r.score, 0) / (reports.filter((r: any) => r.score).length || 1);

    // --- Vaccination gaps ---
    const missedVaccinations = vaccinations.filter((v: any) => !v.date_given && v.due_date && new Date(v.due_date) < new Date());
    const missedVacChildren = missedVaccinations.map((v: any) => {
      const child = children.find((ch: any) => ch.id === v.child_id);
      return child ? `${child.full_name} (${v.vaccine_name} dose ${v.dose_number})` : null;
    }).filter(Boolean).slice(0, 20);

    // --- Low-performing centres ---
    const lowAttendanceCentres = centres.filter((c: any) => {
      const att = centreAttendance[c.id];
      return att && (att.present / att.total) < 0.6;
    }).map((c: any) => c.name);

    // --- Meals summary ---
    const centresWithMeals = new Set(meals.map((m: any) => m.centre_id));
    const centresWithoutRecentMeals = centres.filter((c: any) => !centresWithMeals.has(c.id)).map((c: any) => c.name);

    return `

LIVE DATABASE SNAPSHOT (as of ${new Date().toISOString().slice(0, 10)}):

CENTRES (${centres.length} total):
${centreAttendanceSummary}

CHILDREN REGISTERED: ${children.length} total
- Male: ${children.filter((c: any) => c.gender === "Male" || c.gender === "male").length}
- Female: ${children.filter((c: any) => c.gender === "Female" || c.gender === "female").length}

NUTRITION STATUS (from growth records):
- SAM (Severe Acute Malnutrition, MUAC<11.5): ${samChildren.length} children
${samChildren.length > 0 ? "  Names: " + samChildren.slice(0, 15).join("; ") : ""}
- MAM (Moderate Acute Malnutrition, MUAC 11.5-12.5): ${mamChildren.length} children
${mamChildren.length > 0 ? "  Names: " + mamChildren.slice(0, 15).join("; ") : ""}
- Normal: ${normalChildren.length} children
- Underweight (BMI<14): ${underweightChildren.length} children
${underweightChildren.length > 0 ? "  Names: " + underweightChildren.slice(0, 15).join("; ") : ""}

BUDGET (overall):
- Total Allocated: ₹${(totalAllocated / 100000).toFixed(1)}L
- Total Used: ₹${(totalUsed / 100000).toFixed(1)}L (${totalAllocated > 0 ? Math.round((totalUsed / totalAllocated) * 100) : 0}%)
By Category:
${budgetSummary}
${underUtilized.length > 0 ? "⚠️ Under-utilized (<50%): " + underUtilized.join(", ") : ""}
${overUtilized.length > 0 ? "⚠️ Over-utilized (>90%): " + overUtilized.join(", ") : ""}

ATTENDANCE (last 30 days):
${lowAttendanceCentres.length > 0 ? "⚠️ Low attendance centres (<60%): " + lowAttendanceCentres.join(", ") : "✅ All centres have >60% attendance"}

MONTHLY REPORTS:
- Accepted: ${acceptedReports}, Pending: ${pendingReports}, Rejected: ${rejectedReports}
- Average Score: ${avgScore.toFixed(1)}/10

VACCINATION GAPS:
${missedVacChildren.length > 0 ? "⚠️ Missed vaccinations:\n  " + missedVacChildren.join("\n  ") : "✅ No overdue vaccinations"}

MEAL DISTRIBUTION (last 30 days):
${centresWithoutRecentMeals.length > 0 ? "⚠️ Centres with no recent meal records: " + centresWithoutRecentMeals.join(", ") : "✅ All centres have meal records"}
`;
  } catch (e) {
    console.error("Data fetch error (non-fatal):", e);
    return "\n\n[Live data unavailable — provide general guidance]";
  }
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, role } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const sb = createClient(supabaseUrl, supabaseKey);

    const dataContext = await fetchLiveData(sb);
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
