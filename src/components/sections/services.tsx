import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet, ShieldCheck, Globe } from 'lucide-react';

const services = [
  {
    icon: <Wallet className="w-8 h-8 text-primary mb-4" />,
    title: "Unified Asset Wallet",
    description: "Manage your cryptocurrencies, stocks, and real estate all in one place. A single, secure wallet for a diversified portfolio.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary mb-4" />,
    title: "Bank-Grade Security",
    description: "Your assets are protected with multi-layer security protocols, including cold storage and biometric access, ensuring peace of mind.",
  },
  {
    icon: <Globe className="w-8 h-8 text-primary mb-4" />,
    title: "Global Market Access",
    description: "Invest in assets from around the world without geographical restrictions. Access new opportunities for growth in emerging markets.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Financial Services for the Future</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore our suite of tools designed to help you navigate the complexities of modern finance with ease and confidence.
            </p>
          </div>
        </div>
        <div className="mx-auto grid items-stretch gap-8 mt-12 mb-16 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="flex">
              <Card className="flex flex-col justify-between shadow-lg card-3d bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  {service.icon}
                  <CardTitle className="font-headline">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
