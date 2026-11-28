export interface FAQItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FAQItem[] = [
  {
    question: 'How can I book a consultation?',
    answer:
      'You can submit an appointment enquiry using our Book Appointment page. In this portfolio demonstration, the form simulates a smooth booking request flow without transmitting real patient data.'
  },
  {
    question: 'What should I expect during my first visit?',
    answer:
      'A first visit at a clinic like Aurelle is designed to be calm and unhurried—beginning with a conversation about your goals, a review of your current routine, and a clear discussion of general care options.'
  },
  {
    question: 'How can I explore the available treatments?',
    answer:
      'Visit our Treatments page or select any category from the Treatments menu to read neutral, informational overviews of what each consultation area covers.'
  },
  {
    question: 'Can I contact the clinic before booking?',
    answer:
      'Yes. You can use the Contact Us page or the floating contact button to preview how patients can reach out with general scheduling or location questions prior to booking.'
  },
  {
    question: 'How can I reschedule an appointment?',
    answer:
      'In a live clinic deployment, patients can call or message the reception desk using the clinic’s contact details to adjust their preferred date or time slot.'
  }
];
