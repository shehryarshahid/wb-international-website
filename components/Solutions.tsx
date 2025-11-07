import { FiDollarSign, FiZap, FiTarget, FiTrendingUp } from 'react-icons/fi'

export default function Solutions() {
  const solutions = [
    {
      icon: <FiDollarSign className="w-10 h-10" />,
      title: 'Financial Services Technology',
      benefits: [
        'Secure payment processing systems',
        'Risk management platforms',
        'Regulatory compliance automation',
        'Real-time fraud detection',
      ],
    },
    {
      icon: <FiZap className="w-10 h-10" />,
      title: 'Workflow Automation',
      benefits: [
        'Process optimization and digitization',
        'Intelligent document management',
        'Automated approval workflows',
        'Integration with existing systems',
      ],
    },
    {
      icon: <FiTarget className="w-10 h-10" />,
      title: 'AI-Powered Decision Systems',
      benefits: [
        'Predictive analytics and forecasting',
        'Machine learning model development',
        'Natural language processing',
        'Computer vision applications',
      ],
    },
    {
      icon: <FiTrendingUp className="w-10 h-10" />,
      title: 'DevOps & Cloud Enablement',
      benefits: [
        'CI/CD pipeline implementation',
        'Infrastructure as code',
        'Container orchestration',
        'Monitoring and observability',
      ],
    },
  ]

  return (
    <section id="solutions" className="section-padding bg-gradient-to-br from-primary to-secondary text-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Industry Solutions
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Specialized solutions tailored to your industry needs and business challenges
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/20"
            >
              <div className="flex items-center mb-6">
                <div className="bg-accent p-4 rounded-lg mr-4">
                  {solution.icon}
                </div>
                <h3 className="text-2xl font-bold">
                  {solution.title}
                </h3>
              </div>
              <ul className="space-y-3">
                {solution.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start">
                    <svg
                      className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-white/90">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
