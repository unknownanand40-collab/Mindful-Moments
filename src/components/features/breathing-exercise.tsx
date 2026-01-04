"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { generateAdaptiveSoundscape } from "@/ai/flows/adaptive-soundscapes";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { AudioWaveform, LoaderCircle, Pause, Play } from "lucide-react";

export function BreathingExercise() {
  const [breathingRate, setBreathingRate] = useState(6);
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isVisualizerActive, setIsVisualizerActive] = useState(false);
  const [breatheText, setBreatheText] = useState("Press Start to Begin");
  const audioRef = useRef<HTMLAudioElement>(null);
  const { toast } = useToast();

  const animationDuration = useMemo(() => 60 / breathingRate, [breathingRate]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isVisualizerActive) {
      const cycle = () => {
        setBreatheText("Breathe In...");
        setTimeout(() => {
          setBreatheText("Breathe Out...");
        }, (animationDuration * 1000) / 2);
      };
      cycle();
      interval = setInterval(cycle, animationDuration * 1000);
    } else {
      setBreatheText("Press Start to Begin");
    }
    return () => clearInterval(interval);
  }, [isVisualizerActive, animationDuration]);

  const handleGenerateSoundscape = async () => {
    setIsLoading(true);
    setAudioSrc(null);
    if (isAudioPlaying) {
      togglePlayPause();
    }
    try {
      const { soundscape } = await generateAdaptiveSoundscape({
        breathingPattern: `${breathingRate} breaths per minute`,
      });
      setAudioSrc(soundscape);
      toast({
        title: "Soundscape Ready",
        description: "Your personalized soundscape has been generated.",
      });
    } catch (error) {
      console.error("Failed to generate soundscape:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate soundscape. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isAudioPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
    }
  };

  const toggleVisualizer = () => {
    setIsVisualizerActive(!isVisualizerActive);
  };

  return (
    <Card className="w-full overflow-hidden shadow-lg border-none bg-card">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">
          Guided Breathing &amp; Soundscape
        </CardTitle>
        <CardDescription>
          Sync your breath with the visualizer and listen to an adaptive
          soundscape.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-8 items-center">
        <div className="flex flex-col items-center justify-center p-8 bg-accent rounded-lg aspect-square">
          <div
            className="w-48 h-48 bg-primary rounded-full flex items-center justify-center text-center p-4 transition-all duration-300"
            style={{
              animation: isVisualizerActive
                ? `breathe ${animationDuration}s ease-in-out infinite`
                : "none",
            }}
          >
            <span className="text-xl font-medium text-primary-foreground">
              {breatheText}
            </span>
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <label
              htmlFor="breathing-rate"
              className="block text-sm font-medium text-foreground mb-2"
            >
              Breaths per Minute: {breathingRate}
            </label>
            <Slider
              id="breathing-rate"
              min={4}
              max={10}
              step={1}
              value={[breathingRate]}
              onValueChange={(value) => setBreathingRate(value[0])}
              disabled={isVisualizerActive}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={toggleVisualizer}
              className="flex-1"
              variant={isVisualizerActive ? "secondary" : "default"}
            >
              {isVisualizerActive ? "Stop Visualizer" : "Start Visualizer"}
            </Button>
            <Button
              onClick={handleGenerateSoundscape}
              disabled={isLoading || isVisualizerActive}
              className="flex-1"
            >
              {isLoading ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <AudioWaveform />
              )}
              <span>{isLoading ? "Generating..." : "Generate Soundscape"}</span>
            </Button>
          </div>

          {audioSrc && (
            <div className="flex items-center gap-4 p-3 bg-accent rounded-lg animate-fade-in">
              <Button onClick={togglePlayPause} size="icon" variant="ghost">
                {isAudioPlaying ? (
                  <Pause className="w-6 h-6" />
                ) : (
                  <Play className="w-6 h-6" />
                )}
              </Button>
              <p className="text-sm font-medium text-accent-foreground">
                Your soundscape is ready.
              </p>
              <audio
                ref={audioRef}
                src={audioSrc}
                onPlay={() => setIsAudioPlaying(true)}
                onPause={() => setIsAudioPlaying(false)}
                onEnded={() => setIsAudioPlaying(false)}
                loop
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
