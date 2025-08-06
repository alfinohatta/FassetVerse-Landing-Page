import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Eye, Heart } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">About FassetVerse</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We believe in democratizing access to global assets, and that everyone, everywhere should be able to use their hard-earned money to buy high-quality, globally-traded assets to build and preserve their wealth.
            </p>
          </div>
        </div>
        <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3 mt-12">
          <Card className="shadow-lg card-3d bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center gap-4">
              <Target className="w-8 h-8 text-primary" />
              <CardTitle className="font-headline">Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">To empower individuals by providing a secure, seamless platform for managing both digital and real-world assets, breaking down traditional financial barriers.</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg card-3d bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center gap-4">
              <Eye className="w-8 h-8 text-primary" />
              <CardTitle className="font-headline">Our Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">To create a globally inclusive financial ecosystem where asset ownership is accessible to all, fostering economic growth and stability for communities worldwide.</p>
            </CardContent>
          </Card>
           <Card className="shadow-lg card-3d bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center gap-4">
              <Heart className="w-8 h-8 text-primary" />
              <CardTitle className="font-headline">Our Values</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">We are driven by innovation, integrity, and inclusivity. We prioritize user security and strive to deliver excellence in every aspect of our service.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
