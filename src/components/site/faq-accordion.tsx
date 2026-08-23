import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Faq } from "@/data/services";

export function FaqAccordion({ items, title }: { items: Faq[]; title?: string }) {
  if (!items.length) return null;
  return (
    <div>
      {title && <h2 className="text-2xl font-bold text-navy sm:text-3xl">{title}</h2>}
      <Accordion type="single" collapsible className="mt-6 w-full">
        {items.map((item, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border-border">
            <AccordionTrigger className="text-left text-base font-semibold text-navy hover:no-underline">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
