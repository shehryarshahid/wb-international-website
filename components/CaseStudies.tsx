export default function CaseStudies() {
  const caseStudies = [
    {
      title: 'Global Bank Digital Transformation',
      summary: 'Led a comprehensive digital transformation initiative for a leading financial institution, modernizing legacy systems and implementing AI-powered fraud detection.',
      metrics: [
        '70% reduction in processing time',
        '99.9% fraud detection accuracy',
        '$2M annual cost savings',
      ],
    },
    {
      title: 'E-Commerce Platform Modernization',
      summary: 'Migrated a high-traffic retail platform to cloud infrastructure with microservices architecture, improving scalability and performance.',
      metrics: [
        '5x increase in traffic capacity',
        '40% reduction in infrastructure costs',
        '99.99% uptime achieved',
      ],
    },
    {
      title: 'Healthcare Analytics Solution',
      summary: 'Developed an advanced data analytics platform for a healthcare network, enabling predictive patient care and operational optimization.',
      metrics: [
        '30% improvement in patient outcomes',
        '50% faster decision-making',
        'Real-time insights across 20+ facilities',
      ],
    },
  ]

  return (
    <section id="case-studies" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real results from our client partnerships demonstrating the impact of our solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-light to-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <h3 className="text-2xl font-bold text-primary mb-4">
                {study.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {study.summary}
              </p>
              <div className="space-y-3 mb-6">
                {study.metrics.map((metric, idx) => (
                  <div key={idx} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-700 font-medium">{metric}</span>
                  </div>
                ))}
              </div>
              <button className="text-accent hover:text-secondary font-semibold transition-colors duration-200 flex items-center">
                Read Full Case Study
                <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
