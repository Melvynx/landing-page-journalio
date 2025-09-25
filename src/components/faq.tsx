import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: 'How does Lia protect my privacy?',
    answer: 'Your journal entries are encrypted and stored securely. Only you can access your data, and you can export or delete everything at any time. We never share personal content with third parties.',
  },
  {
    question: 'How often should I use journallio.mi?',
    answer: 'Daily use works best, but there\'s no pressure. Some users journal every few days, others weekly. Lia adapts to your pattern and asks relevant questions based on your timeline.',
  },
  {
    question: 'Can I edit the notes Lia creates?',
    answer: 'Absolutely! Lia creates a draft that you can edit, expand, or completely rewrite before saving. Think of it as a smart starting point, not a final product.',
  },
  {
    question: 'What kind of questions does Lia ask?',
    answer: 'Lia asks contextual follow-ups based on your entry and recent patterns. Questions might explore emotions, relationships, goals, or help you process experiences more deeply.',
  },
  {
    question: 'Is this a therapy or medical service?',
    answer: 'No, journallio.mi is a journaling tool, not therapy or medical care. While many users find reflection helpful, we don\'t provide diagnoses or treatment. For mental health support, please consult qualified professionals.',
  },
  {
    question: 'What if I want to stop using the service?',
    answer: 'You can export all your data and delete your account at any time. During early access, there\'s no subscription to cancel—just stop using it whenever you want.',
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl mb-4">
            Frequently asked questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about journallio.mi
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}