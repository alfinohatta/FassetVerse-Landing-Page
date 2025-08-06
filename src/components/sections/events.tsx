import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, MapPin } from "lucide-react";

const events = [
  {
    title: "The Future of Digital Assets",
    date: "October 28, 2024",
    location: "Online Webinar",
    description: "Join industry experts as we discuss the evolving landscape of digital currencies and tokenized assets.",
  },
  {
    title: "Investment Strategies Workshop",
    date: "November 15, 2024",
    location: "New York, NY",
    description: "A hands-on workshop for building a resilient, diversified portfolio in today's market.",
  },
  {
    title: "Global Finance Summit 2024",
    date: "December 5-7, 2024",
    location: "Singapore",
    description: "FassetVerse is a proud sponsor of the premier event for financial innovation and networking.",
  },
];

export function EventsSection() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Upcoming Events</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Connect with us at these upcoming events. Learn, network, and stay ahead of the curve.
            </p>
          </div>
        </div>
        <div className="mx-auto grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-12">
          {events.map((event) => (
            <Card key={event.title} className="flex flex-col justify-between shadow-lg card-3d bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-headline">{event.title}</CardTitle>
                <div className="flex flex-col gap-2 text-sm text-muted-foreground pt-2">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{event.location}</span>
                    </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{event.description}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">Register Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
