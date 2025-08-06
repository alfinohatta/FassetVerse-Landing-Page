import Image from "next/image";

const partners = [
  { name: "Tech Innovators", logo: "https://placehold.co/150x60.png", hint: "tech logo" },
  { name: "Global Finance", logo: "https://placehold.co/150x60.png", hint: "finance logo" },
  { name: "Secure Ledger", logo: "https://placehold.co/150x60.png", hint: "security logo" },
  { name: "Quantum Analytics", logo: "https://placehold.co/150x60.png", hint: "data logo" },
  { name: "Venture Capital", logo: "https://placehold.co/150x60.png", hint: "venture capital" },
  { name: "Eco Blockchain", logo: "https://placehold.co/150x60.png", hint: "nature logo" },
];

export function PartnersSection() {
  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Our Trusted Partners</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We collaborate with industry leaders to bring you the best and most secure financial solutions.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((partner) => (
            <div key={partner.name} className="grayscale hover:grayscale-0 transition-all">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={150}
                height={60}
                className="object-contain"
                data-ai-hint={partner.hint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
