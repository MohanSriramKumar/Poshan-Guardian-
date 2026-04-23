import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Apple, HeartPulse, Activity } from "lucide-react";

interface AiRecommendationsProps {
  childName: string;
  ageText: string;
  weightStatus: string;
}

export function AiRecommendations({ childName, ageText, weightStatus }: AiRecommendationsProps) {
  // A simple static logic to provide customized recommendations based on weightStatus
  const getRecommendations = () => {
    if (weightStatus.toLowerCase().includes("underweight")) {
      return [
        {
          id: 1,
          icon: <Apple className="h-5 w-5 text-orange-500" />,
          title: "Caloric Intake",
          description: `Add extra ghee or butter to ${childName}'s dal and rice to increase caloric density safely.`,
        },
        {
          id: 2,
          icon: <HeartPulse className="h-5 w-5 text-red-500" />,
          title: "Frequent Meals",
          description: "Instead of 3 large meals, try offering 5-6 smaller, nutrient-rich meals throughout the day.",
        },
        {
          id: 3,
          icon: <Activity className="h-5 w-5 text-blue-500" />,
          title: "Medical Checkup",
          description: "Schedule a routine visit to the local health worker to monitor nutritional milestones.",
        }
      ];
    }
    
    // Default / Normal Weight
    return [
      {
        id: 1,
        icon: <Apple className="h-5 w-5 text-green-600" />,
        title: "Maintain Balanced Diet",
        description: `${childName} is growing perfectly! Continue providing seasonal vegetables, fruits, and a good protein source daily.`,
      },
      {
        id: 2,
        icon: <HeartPulse className="h-5 w-5 text-primary" />,
        title: "Iron Rich Foods",
        description: "Incorporate spinach (palak) or other green leafy vegetables 2-3 times a week to maintain healthy iron levels.",
      },
      {
        id: 3,
        icon: <Activity className="h-5 w-5 text-blue-500" />,
        title: "Active Play",
        description: `Encourage at least 60 minutes of active physical play daily for ${childName} to aid bone and muscle development.`,
      }
    ];
  };

  const recommendations = getRecommendations();

  return (
    <Card className="border-t-4 border-t-purple-500 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-3 bg-purple-500/5">
        <div className="flex items-center gap-2">
          <div className="bg-purple-100 p-2 rounded-full">
            <Sparkles className="h-5 w-5 text-purple-600" />
          </div>
          <div>
            <CardTitle className="text-base font-bold text-slate-800">Smart Health Tips</CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">
              AI generated personalized advice for {childName}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-4 space-y-4">
        {recommendations.map((rec) => (
          <div key={rec.id} className="flex gap-3">
            <div className="mt-0.5 shrink-0 bg-secondary/20 p-2 rounded-lg h-9 w-9 flex items-center justify-center">
              {rec.icon}
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-800">{rec.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed mt-1">
                {rec.description}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
