import React from 'react';
import { GigFAQ } from '../types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface GigFAQsProps {
  faqs: GigFAQ[];
}

const GigFAQs: React.FC<GigFAQsProps> = ({ faqs }) => {
  if (faqs.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No FAQs available for this gig.
      </div>
    );
  }

  return (
    <Accordion type="single" collapsible className="w-full">
      {faqs.map((faq, index) => (
        <AccordionItem key={faq.id} value={faq.id}>
          <AccordionTrigger className="text-left hover:no-underline">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default GigFAQs;
