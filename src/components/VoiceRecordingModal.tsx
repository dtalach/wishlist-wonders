import { useEffect, useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Mic, X, Check } from "lucide-react";

interface VoiceRecordingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onTranscript: (text: string) => void;
}

export const VoiceRecordingModal = ({
  open,
  onOpenChange,
  onTranscript,
}: VoiceRecordingModalProps) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  useEffect(() => {
    if (open) {
      setIsListening(true);
      setTranscript("");
      
      // Simulate voice recognition for demo
      const timer = setTimeout(() => {
        setTranscript("wireless headphones");
      }, 1500);

      return () => clearTimeout(timer);
    } else {
      setIsListening(false);
      setTranscript("");
    }
  }, [open]);

  const handleConfirm = () => {
    if (transcript) {
      onTranscript(transcript);
    }
    onOpenChange(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md border-none bg-background/95 backdrop-blur-lg">
        <div className="flex flex-col items-center space-y-6 py-6">
          {/* Animated Microphone */}
          <div className="relative">
            {isListening && (
              <>
                <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
                <div className="absolute inset-[-8px] animate-pulse rounded-full bg-primary/10" />
              </>
            )}
            <div
              className={`relative flex h-24 w-24 items-center justify-center rounded-full transition-all duration-300 ${
                isListening
                  ? "bg-primary scale-110"
                  : "bg-muted scale-100"
              }`}
            >
              <Mic
                className={`h-12 w-12 transition-colors duration-300 ${
                  isListening ? "text-primary-foreground" : "text-muted-foreground"
                }`}
              />
            </div>
          </div>

          {/* Status Text */}
          <div className="text-center space-y-2">
            <h3 className="text-lg font-semibold">
              {isListening && !transcript ? "Listening..." : transcript ? "Got it!" : "Ready"}
            </h3>
            <p className="text-sm text-muted-foreground">
              {isListening && !transcript
                ? "Speak naturally to search for gifts"
                : transcript
                ? "Found your search"
                : "Tap to start"}
            </p>
          </div>

          {/* Transcript Display */}
          {transcript && (
            <div className="w-full animate-fade-in rounded-lg bg-muted/50 p-4 text-center">
              <p className="text-base font-medium text-foreground">"{transcript}"</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex w-full gap-3">
            <Button
              variant="outline"
              size="lg"
              className="flex-1 gap-2"
              onClick={handleCancel}
            >
              <X className="h-4 w-4" />
              Cancel
            </Button>
            {transcript && (
              <Button
                size="lg"
                className="flex-1 gap-2 bg-primary hover:bg-primary/90 animate-scale-in"
                onClick={handleConfirm}
              >
                <Check className="h-4 w-4" />
                Search
              </Button>
            )}
          </div>

          {/* Visual Indicator */}
          {isListening && !transcript && (
            <div className="flex gap-1">
              <div className="h-1 w-1 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
              <div className="h-1 w-1 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
              <div className="h-1 w-1 animate-bounce rounded-full bg-primary" />
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
