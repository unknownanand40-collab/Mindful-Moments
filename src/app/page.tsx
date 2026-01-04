import { Header } from '@/components/layout/header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BreathingExercise } from '@/components/features/breathing-exercise';
import { MindfulPrompts } from '@/components/features/mindful-prompts';
import { ColorGame } from '@/components/features/color-game';
import { PatternGame } from '@/components/features/pattern-game';
import { Leaf, BrainCircuit, Palette, Grid3x3 } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Tabs defaultValue="breathing" className="w-full max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-4 bg-card h-14 rounded-lg p-1">
            <TabsTrigger
              value="breathing"
              className="flex items-center gap-2 h-full text-muted-foreground data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-none"
            >
              <Leaf className="w-5 h-5" />
              <span className="hidden sm:inline">Breathing &amp; Sound</span>
            </TabsTrigger>
            <TabsTrigger
              value="prompts"
              className="flex items-center gap-2 h-full text-muted-foreground data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-none"
            >
              <BrainCircuit className="w-5 h-5" />
              <span className="hidden sm:inline">Mindful Prompts</span>
            </TabsTrigger>
            <TabsTrigger
              value="color-game"
              className="flex items-center gap-2 h-full text-muted-foreground data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-none"
            >
              <Palette className="w-5 h-5" />
              <span className="hidden sm:inline">Color Game</span>
            </TabsTrigger>
            <TabsTrigger
              value="pattern-game"
              className="flex items-center gap-2 h-full text-muted-foreground data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-none"
            >
              <Grid3x3 className="w-5 h-5" />
              <span className="hidden sm:inline">Pattern Game</span>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="breathing" className="mt-6">
            <BreathingExercise />
          </TabsContent>
          <TabsContent value="prompts" className="mt-6">
            <MindfulPrompts />
          </TabsContent>
          <TabsContent value="color-game" className="mt-6">
            <ColorGame />
          </TabsContent>
          <TabsContent value="pattern-game" className="mt-6">
            <PatternGame />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
