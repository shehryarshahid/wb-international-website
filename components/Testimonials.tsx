import { FiStar } from 'react-icons/fi'

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Jennifer Williams',
      role: 'CTO, FinTech Solutions Inc.',
      company: 'FinTech Solutions Inc.',
      text: 'WB International transformed our entire infrastructure. Their cloud migration strategy was flawless, and we saw a 40% reduction in operational costs within the first quarter. The team\'s expertise in AI and automation has been invaluable to our growth.',
      rating: 5,
    },
    {
      name: 'Mark Stevens',
      role: 'VP of Operations, Global Retail Corp',
      company: 'Global Retail Corp',
      text: 'Working with WB International has been a game-changer for our business. They delivered a custom enterprise automation solution that streamlined our workflows and increased productivity by 60%. Their professionalism and technical excellence are unmatched.',
      rating: 5,
    },
    {
      name: 'Lisa Chen',
      role: 'CEO, Healthcare Innovations',
      company: 'Healthcare Innovations',
      text: 'The team at WB International exceeded our expectations. They built a sophisticated data analytics platform that has revolutionized how we make decisions. Their consultants truly understood our industry challenges and delivered a solution that drives real value.',
      rating: 5,
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Client Testimonials
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear what our clients say about their experience working with WB International
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-light p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="w-5 h-5 text-accent fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic leading-relaxed">
                &quot;{testimonial.text}&quot;
              </p>
              <div className="border-t pt-4">
                <p className="font-bold text-primary">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
