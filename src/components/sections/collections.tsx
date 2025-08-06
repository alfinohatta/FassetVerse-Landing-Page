import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const collections = [
  {
    title: "Digital Currencies",
    description: "Explore the fast-paced world of cryptocurrencies. From Bitcoin to emerging altcoins.",
    image: "https://placehold.co/600x400.png",
    hint: "digital currency",
  },
  {
    title: "Global Equities",
    description: "Invest in leading companies from around the globe. Diversify with stocks from various industries.",
    image: "https://placehold.co/600x400.png",
    hint: "stock market",
  },
  {
    title: "Real Estate Tokens",
    description: "Own a fraction of high-value properties worldwide. A modern way to invest in real estate.",
    image: "https://placehold.co/600x400.png",
    hint: "modern architecture",
  },
  {
    title: "Precious Metals",
    description: "Secure your wealth with timeless assets like gold and silver. A hedge against market volatility.",
    image: "https://placehold.co/600x400.png",
    hint: "gold bars",
  },
];

export function CollectionsSection() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Curated Asset Collections</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Discover collections of assets tailored to different investment strategies and interests.
            </p>
          </div>
        </div>
        <div className="mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-12">
          {collections.map((collection) => (
            <Card key={collection.title} className="overflow-hidden shadow-lg card-3d bg-card/50 backdrop-blur-sm">
              <CardHeader className="p-0">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover"
                  data-ai-hint={collection.hint}
                />
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="font-headline mb-2">{collection.title}</CardTitle>
                <p className="text-muted-foreground text-sm">{collection.description}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button variant="outline" className="w-full">Explore</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
