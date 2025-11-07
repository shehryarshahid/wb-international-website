'use client'

import { useState } from 'react'
import { FiPlus, FiMinus } from 'react-icons/fi'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'What services does WB International offer?',
      answer: 'We offer a comprehensive range of technology consulting services including Digital Transformation Consulting, Custom Software Development, Cloud Migration & Modernization, AI & Machine Learning Solutions, Data Analytics & BI, and Enterprise Automation. Our solutions are tailored to meet the unique needs of each client.',
    },
    {
      question: 'What is your typical project engagement process?',
      answer: 'Our engagement process begins with a thorough discovery phase where we understand your business objectives and challenges. We then develop a customized strategy, followed by implementation, testing, and deployment. Throughout the project, we maintain transparent communication and provide regular updates. Post-deployment, we offer ongoing support and optimization services.',
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary depending on scope and complexity. A standard software development project typically takes 3-6 months, while cloud migration projects can range from 2-4 months. Enterprise-wide digital transformation initiatives may span 6-12 months or longer. We provide detailed timelines during the initial consultation phase.',
    },
    {
      question: 'Which industries do you specialize in?',
      answer: 'We serve clients across multiple industries including Financial Services, Healthcare, Retail, Manufacturing, and Technology. Our team has deep expertise in understanding industry-specific challenges and regulatory requirements, allowing us to deliver solutions that address your unique business needs.',
    },
    {
      question: 'What technology stack do you work with?',
      answer: 'We work with a wide range of modern technologies including cloud platforms (AWS, Azure, Google Cloud), programming languages (Python, Java, JavaScript, TypeScript), frameworks (React, Node.js, Next.js), databases (PostgreSQL, MongoDB, Redis), and AI/ML tools (TensorFlow, PyTorch). We select the best technology stack based on your specific requirements.',
    },
    {
      question: 'Do you provide ongoing support after project completion?',
      answer: 'Yes, we offer comprehensive post-deployment support and maintenance services. This includes bug fixes, performance optimization, security updates, feature enhancements, and 24/7 technical support. We also provide training to ensure your team can effectively manage and utilize the delivered solutions.',
    },
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="section-padding bg-light">
      <div className="container-custom max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Find answers to common questions about our services and processes
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors duration-200"
                aria-expanded={openIndex === index}
              >
                <span className="text-lg font-semibold text-primary pr-8">
                  {faq.question}
                </span>
                <span className="text-accent flex-shrink-0">
                  {openIndex === index ? (
                    <FiMinus size={24} />
                  ) : (
                    <FiPlus size={24} />
                  )}
                </span>
              </button>
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
