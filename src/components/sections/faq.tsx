import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is FassetVerse secure?",
    answer: "Yes, security is our top priority. We use multi-layered security measures, including cold storage for digital assets, encryption, and regular security audits to ensure your funds and data are safe.",
  },
  {
    question: "What kind of assets can I manage?",
    answer: "FassetVerse supports a wide range of assets, including major cryptocurrencies, global stocks, and tokenized real-world assets like real estate and precious metals. We are continuously expanding our offerings.",
  },
  {
    question: "Are there any hidden fees?",
    answer: "No, we believe in transparent pricing. All transaction and subscription fees are clearly stated in our pricing section. There are no hidden charges.",
  },
  {
    question: "Can I access FassetVerse on my mobile device?",
    answer: "Absolutely. FassetVerse is designed to be fully responsive and accessible from any device, including desktops, tablets, and smartphones, so you can manage your assets from anywhere.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Frequently Asked Questions</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Have questions? We've got answers. Here are some of the most common questions we get.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-medium text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
