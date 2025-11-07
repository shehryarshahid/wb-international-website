import { FiCpu, FiCode, FiCloud, FiZap, FiBarChart2, FiSettings } from 'react-icons/fi'

export default function Services() {
  const services = [
    {
      icon: <FiCpu className="w-12 h-12" />,
      title: 'Digital Transformation Consulting',
      description: 'Strategic guidance to modernize your business processes and technology infrastructure for the digital age.',
    },
    {
      icon: <FiCode className="w-12 h-12" />,
      title: 'Custom Software Development',
      description: 'Tailored software solutions built with cutting-edge technologies to meet your unique business requirements.',
    },
    {
      icon: <FiCloud className="w-12 h-12" />,
      title: 'Cloud Migration & Modernization',
      description: 'Seamless transition to cloud infrastructure with optimized performance, scalability, and cost efficiency.',
    },
    {
      icon: <FiZap className="w-12 h-12" />,
      title: 'AI & Machine Learning Solutions',
      description: 'Intelligent automation and predictive analytics to drive data-driven decision making.',
    },
    {
      icon: <FiBarChart2 className="w-12 h-12" />,
      title: 'Data Analytics & BI',
      description: 'Transform raw data into actionable insights with advanced analytics and business intelligence platforms.',
    },
    {
      icon: <FiSettings className="w-12 h-12" />,
      title: 'Enterprise Automation',
      description: 'Streamline operations and reduce costs through intelligent process automation and workflow optimization.',
    },
  ]

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive technology solutions designed to accelerate your digital transformation journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-light p-8 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="text-accent mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
