import Image from "next/image";
import { Button } from "@/components/ui/button";

export function CareersSection() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 sm:px-10 md:gap-16 md:grid-cols-2">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">Careers</div>
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl xl:text-6xl/none">
              Join Our Mission
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
              We're a passionate team of innovators, thinkers, and builders dedicated to revolutionizing finance. If you're excited about creating a more inclusive financial future, we want to hear from you.
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              View Open Positions
            </Button>
          </div>
          <div className="flex items-center justify-center">
            <Image
              src="https://placehold.co/600x400.png"
              width="600"
              height="400"
              alt="Team collaboration"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover card-3d"
              data-ai-hint="team meeting office"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
