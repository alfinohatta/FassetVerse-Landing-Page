import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Star } from "lucide-react";


const testimonials = [
  {
    name: "Sarah L.",
    role: "Digital Nomad",
    avatar: "https://placehold.co/100x100.png",
    hint: "woman portrait",
    testimonial: "FassetVerse has revolutionized how I manage my investments on the go. The unified wallet is a game-changer for my nomadic lifestyle. It's secure, intuitive, and truly global.",
  },
  {
    name: "Michael B.",
    role: "Small Business Owner",
    avatar: "https://placehold.co/100x100.png",
    hint: "man portrait",
    testimonial: "As a business owner, security is my top priority. FassetVerse's bank-grade security gives me the confidence to manage my company's digital assets without worry.",
  },
  {
    name: "Priya K.",
    role: "First-time Investor",
    avatar: "https://placehold.co/100x100.png",
    hint: "woman smiling",
    testimonial: "The AI recommendation tool was incredibly helpful. It demystified investing for me and provided a clear, actionable plan that aligned with my financial goals.",
  },
   {
    name: "David C.",
    role: "Experienced Trader",
    avatar: "https://placehold.co/100x100.png",
    hint: "man glasses",
    testimonial: "I've used many platforms, but FassetVerse's access to global markets and low fees is unmatched. The platform is powerful yet surprisingly easy to navigate.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Loved by Investors Worldwide</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Hear what our users have to say about their experience with FassetVerse.
            </p>
          </div>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((item, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-4">
                  <Card className="h-full flex flex-col justify-between card-3d bg-card/50 backdrop-blur-sm">
                    <CardContent className="p-6 space-y-4">
                       <div className="flex text-yellow-400">
                        <Star className="fill-current" />
                        <Star className="fill-current" />
                        <Star className="fill-current" />
                        <Star className="fill-current" />
                        <Star className="fill-current" />
                      </div>
                      <p className="text-muted-foreground">"{item.testimonial}"</p>
                      <div className="flex items-center gap-4 pt-4">
                        <Avatar>
                          <AvatarImage src={item.avatar} alt={item.name} data-ai-hint={item.hint} />
                          <AvatarFallback>{item.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-muted-foreground">{item.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
