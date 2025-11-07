'use client'

import { useState } from 'react'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <section 
      id="home" 
      className="min-h-[600px] py-12 md:py-16 px-4 md:px-8 lg:px-16 flex items-center relative overflow-hidden bg-gradient-to-br from-blue-100 via-blue-50 to-cyan-100"
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background Layer - Wave Effect */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Wave 1 - Light Purple - Moving left to right */}
        <div 
          className="absolute rounded-full"
          style={{
            width: '900px',
            height: '450px',
            background: 'radial-gradient(ellipse at center, rgba(167, 139, 250, 0.35) 0%, rgba(167, 139, 250, 0.12) 50%, transparent 70%)',
            filter: 'blur(60px)',
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.01}px)`,
            top: '10%',
            left: '-15%',
            transition: 'transform 0.8s ease-out',
            animation: 'wave1 4s ease-in-out infinite',
          }}
        />
        
        {/* Wave 2 - Orange - Moving right to left */}
        <div 
          className="absolute rounded-full"
          style={{
            width: '850px',
            height: '420px',
            background: 'radial-gradient(ellipse at center, rgba(255, 140, 0, 0.38) 0%, rgba(255, 140, 0, 0.14) 50%, transparent 70%)',
            filter: 'blur(60px)',
            transform: `translate(${mousePosition.x * -0.015}px, ${mousePosition.y * 0.015}px)`,
            top: '30%',
            right: '-10%',
            transition: 'transform 0.8s ease-out',
            animation: 'wave2 3.5s ease-in-out infinite',
          }}
        />
        
        {/* Wave 3 - Green - Moving in circular pattern */}
        <div 
          className="absolute rounded-full"
          style={{
            width: '800px',
            height: '400px',
            background: 'radial-gradient(ellipse at center, rgba(34, 197, 94, 0.32) 0%, rgba(34, 197, 94, 0.12) 50%, transparent 70%)',
            filter: 'blur(60px)',
            transform: `translate(${mousePosition.x * 0.018}px, ${mousePosition.y * 0.012}px)`,
            bottom: '5%',
            left: '15%',
            transition: 'transform 0.8s ease-out',
            animation: 'wave3 5s ease-in-out infinite',
          }}
        />
        
        {/* Wave 4 - Light Cyan accent - Vertical wave */}
        <div 
          className="absolute rounded-full"
          style={{
            width: '700px',
            height: '350px',
            background: 'radial-gradient(ellipse at center, rgba(0, 174, 239, 0.3) 0%, rgba(0, 174, 239, 0.1) 50%, transparent 70%)',
            filter: 'blur(55px)',
            transform: `translate(${mousePosition.x * -0.02}px, ${mousePosition.y * 0.02}px)`,
            top: '60%',
            left: '40%',
            transition: 'transform 0.8s ease-out',
            animation: 'wave4 16s ease-in-out infinite',
          }}
        />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Text Content */}
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl font-bold text-primary leading-tight">
              Accelerating Digital Transformation with{' '}
              <span className="text-accent">Intelligent Technology Solutions</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              WB Tech delivers AI-driven consulting, software engineering, and cloud modernization 
              that empower organizations to scale and innovate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a 
                href="#services"
                className="bg-accent hover:bg-secondary text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg text-center"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Visual/Graphic */}
          <div className="relative">
            <div className="relative z-10 bg-gradient-to-br from-primary via-secondary to-accent rounded-2xl p-12 shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <div className="space-y-6 text-white">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M13 7H7v6h6V7z" />
                      <path fillRule="evenodd" d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2zM5 5h10v10H5V5z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-2xl">AI-Powered</div>
                    <div className="text-white/80">Innovation</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3 12v3c0 1.657 3.134 3 7 3s7-1.343 7-3v-3c0 1.657-3.134 3-7 3s-7-1.343-7-3z" />
                      <path d="M3 7v3c0 1.657 3.134 3 7 3s7-1.343 7-3V7c0 1.657-3.134 3-7 3S3 8.657 3 7z" />
                      <path d="M17 5c0 1.657-3.134 3-7 3S3 6.657 3 5s3.134-3 7-3 7 1.343 7 3z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-2xl">Cloud Native</div>
                    <div className="text-white/80">Architecture</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-2xl">Rapid Deployment</div>
                    <div className="text-white/80">DevOps Excellence</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-accent/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
