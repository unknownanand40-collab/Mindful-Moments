import { Droplets } from "lucide-react";

export function Header() {
  return (
    <header className="py-6">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center text-center">
          <Droplets className="w-8 h-8 text-primary mr-3" />
          <h1 className="text-4xl font-headline font-bold text-foreground">
            Mindful Moments
          </h1>
        </div>
        <p className="text-center text-muted-foreground mt-2">
          Find your calm, one moment at a time.
        </p>
      </div>
    </header>
  );
}
