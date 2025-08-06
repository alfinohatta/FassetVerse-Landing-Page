import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const pricingTiers = [
  {
    name: "Starter",
    price: "Free",
    description: "For individuals getting started with asset management.",
    features: ["Unified Wallet", "Basic AI Insights", "Community Support"],
    isFeatured: false,
  },
  {
    name: "Pro",
    price: "$29",
    pricePeriod: "/month",
    description: "For serious investors who need advanced tools.",
    features: ["All Starter Features", "Advanced AI Insights", "Portfolio Rebalancing", "Priority Support"],
    isFeatured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For institutions and businesses with custom needs.",
    features: ["All Pro Features", "Dedicated Account Manager", "API Access", "Custom Integrations"],
    isFeatured: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Transparent Pricing</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Choose the plan that's right for you. No hidden fees, ever.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-sm items-start gap-8 sm:max-w-4xl sm:grid-cols-2 lg:max-w-5xl lg:grid-cols-3 mt-12">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={`card-3d bg-card/50 backdrop-blur-sm ${tier.isFeatured ? "shadow-2xl border-2 border-primary" : "shadow-lg"}`}>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-headline">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
                <div>
                  <span className="text-4xl font-bold">{tier.price}</span>
                  {tier.pricePeriod && <span className="text-muted-foreground">{tier.pricePeriod}</span>}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-muted-foreground">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                 <Button className={`w-full ${tier.isFeatured ? 'bg-accent hover:bg-accent/90 text-accent-foreground' : ''}`}>
                  {tier.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
