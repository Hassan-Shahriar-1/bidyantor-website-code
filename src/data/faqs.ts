export interface FaqItem {
  id: string
  questionKey: string
  answerKey: string
}

export const FAQ_ITEMS: FaqItem[] = [
  { id: 'q1', questionKey: 'faq.items.q1.question', answerKey: 'faq.items.q1.answer' },
  { id: 'q2', questionKey: 'faq.items.q2.question', answerKey: 'faq.items.q2.answer' },
  { id: 'q3', questionKey: 'faq.items.q3.question', answerKey: 'faq.items.q3.answer' },
  { id: 'q4', questionKey: 'faq.items.q4.question', answerKey: 'faq.items.q4.answer' },
  { id: 'q5', questionKey: 'faq.items.q5.question', answerKey: 'faq.items.q5.answer' },
]
