import { useState } from "react";
import { Mic, Loader2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function AiVoiceDictation({ onDataExtracted }: { onDataExtracted: (data: any) => void }) {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleMicClick = () => {
    if (isRecording) {
      setIsRecording(false);
      setIsProcessing(true);
      // Simulate API call to the Python NLP backend or Gemini API
      setTimeout(() => {
        setIsProcessing(false);
        onDataExtracted({
          weight: "12.5",
          height: "90",
          name: "Rishi Verma",
          muac: "13"
        });
        toast.success("Voice processed! Fields auto-filled.");
      }, 2000);
    } else {
      setIsRecording(true);
    }
  };

  return (
    <div className={`p-4 rounded-xl border flex items-center justify-between mb-4 transition-all duration-300 ${isRecording ? 'bg-primary/5 border-primary/30 shadow-md ring-2 ring-primary/20' : 'bg-slate-50 border-slate-200'}`}>
      <div className="flex-1">
        <div className="flex items-center gap-2">
           <p className="text-sm font-bold text-slate-800">Voice Dictation</p>
           {isRecording && <span className="text-[9px] font-bold uppercase tracking-wider text-primary animate-pulse bg-primary/10 px-2 rounded-full py-0.5">Listening...</span>}
           {isProcessing && <span className="text-[9px] font-bold uppercase tracking-wider text-secondary-foreground animate-pulse bg-secondary/10 px-2 rounded-full py-0.5">Transcribing...</span>}
        </div>
        <p className="text-[10px] text-muted-foreground mt-1 max-w-[85%]">
          Tap the mic and speak naturally. Example: "Child weight 12.5 kg, height 90"
        </p>
      </div>
      
      <Button 
        type="button"
        variant={isRecording ? "default" : "secondary"}
        size="icon" 
        className={`rounded-full h-12 w-12 shrink-0 shadow-sm transition-transform duration-300 ${isRecording ? "scale-110 animate-pulse bg-primary hover:bg-primary/90" : "bg-white hover:bg-slate-100 border border-slate-200"}`}
        onClick={handleMicClick}
        disabled={isProcessing}
      >
        {isProcessing ? <Loader2 className="h-5 w-5 animate-spin text-slate-500" /> : <Mic className={`h-6 w-6 ${isRecording ? "text-white" : "text-primary"}`} />}
      </Button>
    </div>
  );
}
