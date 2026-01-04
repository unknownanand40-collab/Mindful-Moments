"use client";

import { useState } from "react";
import {
  generateMindfulPrompt,
  type GenerateMindfulPromptInput,
  type GenerateMindfulPromptOutput,
} from "@/ai/flows/generate-mindful-prompt";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { LoaderCircle } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const promptOptions: GenerateMindfulPromptInput[] = [
  "Relax",
  "Improve focus",
  "Calm racing thoughts",
  "Light mental refresh",
  "Reduce screen fatigue",
];

export function MindfulPrompts() {
  const [isLoading, setIsLoading] = useState(false);
  const [
    promptData,
    setPromptData,
  ] = useState<GenerateMindfulPromptOutput | null>(null);
  const { toast } = useToast();

  const handleGeneratePrompt = async (intent: GenerateMindfulPromptInput) => {
    setIsLoading(true);
    setPromptData(null);
    try {
      const result = await generateMindfulPrompt(intent);
      setPromptData(result);
    } catch (error) {
      console.error("Failed to generate mindful prompt:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate prompt. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full overflow-hidden shadow-lg border-none bg-card">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">
          AI-Powered Mindful Prompts
        </CardTitle>
        <CardDescription>
          Select your goal to receive a simple, calming activity.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-wrap gap-3 justify-center">
          {promptOptions.map((option) => (
            <Button
              key={option}
              variant="outline"
              onClick={() => handleGeneratePrompt(option)}
              disabled={isLoading}
            >
              {option}
            </Button>
          ))}
        </div>

        {isLoading && (
          <div className="flex justify-center items-center p-12">
            <LoaderCircle className="w-12 h-12 animate-spin text-primary" />
          </div>
        )}

        {promptData && (
          <Card className="bg-accent animate-fade-in">
            <CardHeader>
              <CardTitle className="font-headline text-xl text-accent-foreground">
                {promptData.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-accent-foreground/80">
              <div>
                <h3 className="font-semibold text-lg flex items-center gap-2 mb-2 text-accent-foreground">
                  🧩 Recommended Mind Game
                </h3>
                <p>{promptData.mindGame}</p>
              </div>
              <Separator className="bg-border/50" />
              <div>
                <h3 className="font-semibold text-lg flex items-center gap-2 mb-2 text-accent-foreground">
                  🎯 How to Play
                </h3>
                <p className="whitespace-pre-wrap">{promptData.howToPlay}</p>
              </div>
              <Separator className="bg-border/50" />
              <div>
                <h3 className="font-semibold text-lg flex items-center gap-2 mb-2 text-accent-foreground">
                  🌿 Why This Helps
                </h3>
                <p>{promptData.whyHelps}</p>
              </div>
              <Separator className="bg-border/50" />
              <div>
                <h3 className="font-semibold text-lg flex items-center gap-2 mb-2 text-accent-foreground">
                  ⏸️ Gentle Reminder
                </h3>
                <p>{promptData.gentleReminder}</p>
              </div>
            </CardContent>
            <CardFooter>
              <p className="text-xs text-muted-foreground p-4 bg-background/50 rounded-md w-full">
                <span className="font-bold">ℹ️ Disclaimer:</span>{" "}
                {promptData.disclaimer}
              </p>
            </CardFooter>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
