import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How long does it take?',
      answer: 'Basic Clean: 1-2 hours. Full Detail: 3-4 hours. Premium Protection: 5-6 hours. Exact time depends on your vehicle size and condition.',
    },
    {
      question: 'Do you need water or power?',
      answer: 'No! We bring our own water tank and power source. All we need is access to your vehicle.',
    },
    {
      question: 'Is this safe for my paint?',
      answer: 'Absolutely. We use only professional-grade products and techniques specifically designed to protect your paint, not damage it.',
    },
    {
      question: 'What if my car is really dirty?',
      answer: 'We love a challenge! Extremely dirty vehicles may require additional time or a premium package, but we can handle it.',
    },
    {
      question: 'What is your weather policy?',
      answer: "We monitor weather closely. For outdoor services, we may reschedule if conditions aren't ideal. Your convenience and quality results are our priority.",
    },
    {
      question: 'Do you offer ceramic coating?',
      answer: 'Yes! Our Premium Protection package includes professional ceramic coating application with a 6-month guarantee.',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#121212]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-[#e04a4a] to-[#900d0d] bg-clip-text text-transparent">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="text-lg font-semibold text-white pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-6 h-6 text-[#e04a4a] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5">
                  <p className="text-white/70 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
