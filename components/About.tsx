import { FiMail, FiLinkedin, FiMapPin } from 'react-icons/fi'

export default function About() {
  const team = [
    {
      name: 'John Anderson',
      title: 'CEO',
      email: 'j.anderson@wbinternational.com',
      linkedin: 'https://linkedin.com',
      initials: 'JA',
      bgColor: 'bg-primary',
    },
    {
      name: 'Sarah Mitchell',
      title: 'Director IT & Infrastructure',
      email: 's.mitchell@wbinternational.com',
      linkedin: 'https://linkedin.com',
      initials: 'SM',
      bgColor: 'bg-secondary',
    },
    {
      name: 'Michael Chen',
      title: 'Head of Software Development',
      email: 'm.chen@wbinternational.com',
      linkedin: 'https://linkedin.com',
      initials: 'MC',
      bgColor: 'bg-accent',
    },
  ]

  const advisoryBoard = [
    {
      name: 'Robert Thompson',
      role: 'Financial Advisor',
      position: 'Senior Partner at Global Finance Group',
      location: 'New York, USA',
      linkedin: 'https://linkedin.com',
      initials: 'RT',
      bgColor: 'bg-primary',
    },
    {
      name: 'Dr. Emily Watson',
      role: 'Technology Advisor',
      position: 'CTO at TechVentures Inc.',
      location: 'San Francisco, USA',
      linkedin: 'https://linkedin.com',
      initials: 'EW',
      bgColor: 'bg-secondary',
    },
    {
      name: 'David Martinez',
      role: 'Management Advisor',
      position: 'CEO at Strategic Consulting Partners',
      location: 'London, UK',
      linkedin: 'https://linkedin.com',
      initials: 'DM',
      bgColor: 'bg-accent',
    },
  ]

  const stats = [
    {
      value: '10+',
      label: 'Years of Technology Leadership',
    },
    {
      value: '50+',
      label: 'Projects Delivered',
    },
    {
      value: 'Global',
      label: 'Client Portfolio',
    },
  ]

  return (
    <section id="about" className="section-padding bg-light">
      <div className="container-custom">
        {/* Mission & Overview */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            About WB International
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
            Wide Band International is a premier technology consulting firm dedicated to empowering 
            organizations through innovative digital solutions. Our mission is to accelerate digital 
            transformation by delivering cutting-edge AI-driven consulting, software engineering, and 
            cloud modernization services that enable businesses to scale and innovate with confidence.
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            With a team of world-class experts and a proven track record of success, we partner with 
            clients across industries to solve complex challenges and unlock new opportunities in the 
            digital economy.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-primary to-secondary text-white p-8 rounded-xl text-center transform hover:scale-105 transition-transform duration-300 shadow-lg"
            >
              <div className="text-5xl font-bold mb-2">{stat.value}</div>
              <div className="text-lg">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-primary text-center mb-12">
            Meet the Team
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`w-32 h-32 rounded-full mx-auto mb-4 ${member.bgColor} flex items-center justify-center`}>
                  <span className="text-white text-3xl font-bold">{member.initials}</span>
                </div>
                <h4 className="text-xl font-bold text-primary text-center mb-1">
                  {member.name}
                </h4>
                <p className="text-gray-600 text-center mb-4">{member.title}</p>
                <div className="flex justify-center space-x-4">
                  <a
                    href={`mailto:${member.email}`}
                    className="text-accent hover:text-secondary transition-colors"
                    aria-label="Email"
                  >
                    <FiMail size={20} />
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:text-secondary transition-colors"
                    aria-label="LinkedIn"
                  >
                    <FiLinkedin size={20} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Advisory Board */}
        <div>
          <h3 className="text-3xl font-bold text-primary text-center mb-12">
            Advisory Board
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {advisoryBoard.map((advisor, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`w-24 h-24 rounded-full mx-auto mb-4 ${advisor.bgColor} flex items-center justify-center`}>
                  <span className="text-white text-2xl font-bold">{advisor.initials}</span>
                </div>
                <h4 className="text-lg font-bold text-primary text-center mb-1">
                  {advisor.name}
                </h4>
                <p className="text-accent font-semibold text-center text-sm mb-2">
                  {advisor.role}
                </p>
                <p className="text-gray-600 text-center text-sm mb-2">
                  {advisor.position}
                </p>
                <div className="flex items-center justify-center text-gray-500 text-sm mb-4">
                  <FiMapPin className="mr-1" size={14} />
                  {advisor.location}
                </div>
                <div className="flex justify-center">
                  <a
                    href={advisor.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:text-secondary transition-colors"
                    aria-label="LinkedIn"
                  >
                    <FiLinkedin size={20} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mt-20 bg-white p-12 rounded-2xl shadow-lg">
          <h3 className="text-3xl font-bold text-primary text-center mb-8">
            Why Choose WB International?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start">
              <div className="bg-accent text-white w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-primary mb-2">Proven Expertise</h4>
                <p className="text-gray-600">Over a decade of delivering excellence in technology consulting and software development across diverse industries.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-accent text-white w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-primary mb-2">Client-Centric Approach</h4>
                <p className="text-gray-600">We prioritize understanding your unique challenges and objectives to deliver tailored solutions that drive real business value.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-accent text-white w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-primary mb-2">Cutting-Edge Technology</h4>
                <p className="text-gray-600">We leverage the latest technologies including AI, cloud, and automation to keep you ahead of the competition.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-accent text-white w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-primary mb-2">End-to-End Support</h4>
                <p className="text-gray-600">From strategy and implementation to ongoing support, we&apos;re with you every step of your digital transformation journey.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
