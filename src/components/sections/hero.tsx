import { Button } from "@/components/ui/button";
import { ThreeCharacter } from "@/components/three-character";
import { MoveRight } from "lucide-react";

export function HeroSection() {
  return (
    <section id="home" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                Redefine The Way Money Works For You
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Fasset lets you seamlessly and securely manage all of your digital and real-world financial assets - from wherever you are, in your currency of choice.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Get Started
                <MoveRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
          <div className="w-full max-w-[400px] mx-auto lg:max-w-[600px] lg:mx-0 flex items-center justify-center">
             <ThreeCharacter />
          </div>
        </div>
      </div>
    </section>
  );
}
