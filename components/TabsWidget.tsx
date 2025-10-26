        'use client'

import { useState, useRef, useEffect } from 'react'

type TabType = 'about' | 'experiences' | 'recommended'

const GridIcon = () => (
  <div className="mt-1 text-text-gray flex-shrink-0">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="opacity-70">
      <path d="M0 0h4v4H0V0zm0 6h4v4H0V6zm6 0h4v4H6V6zm6 0h4v4h-4V6zM0 12h4v4H0v-4zm6 0h4v4H6v-4z" />
    </svg>
  </div>
)

export default function TabsWidget() {
  const [activeTab, setActiveTab] = useState<TabType>('about')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const tabContent = {
    about: (
      <div className="space-y-4 pr-4">
        <div className="flex items-start gap-3">
          <GridIcon />
          <div className="flex-1 text-text-gray text-sm leading-relaxed">
            <p className="mb-3">
              Hello! I'm Dave, your sales rep here from Salesforce. I've been
              working at this awesome company for 3 years now.
            </p>
            <p>
              I was born and raised in Albany, NY & have been living in Santa
              Carla for the past 10 years my wife Tiffany and my 4 year old twin
              daughters- Emma and Ella. Both of them are just starting school, so
              my calendar is usually blocked between 9-10 AM. This is a...
            </p>
          </div>
        </div>
      </div>
    ),
    experiences: (
      <div className="space-y-4 pr-4">
        <div className="flex items-start gap-3">
          <GridIcon />
          <div className="flex-1 text-text-gray text-sm leading-relaxed">
            <p className="mb-3">
              Over the past 3 years at Salesforce, I've worked with over 200
              clients across various industries. My expertise includes CRM
              implementation, cloud solutions, and digital transformation.
            </p>
            <p>
              Prior to Salesforce, I spent 5 years at Oracle as a Solutions
              Architect, where I helped enterprises migrate to cloud
              infrastructure. I've always been passionate about technology and
              helping businesses grow through innovative solutions.
            </p>
          </div>
        </div>
      </div>
    ),
    recommended: (
      <div className="space-y-4 pr-4">
        <div className="flex items-start gap-3">
          <GridIcon />
          <div className="flex-1 text-text-gray text-sm leading-relaxed">
            <p className="mb-3">
              Based on your business profile and recent activity, I recommend
              checking out our Enterprise Cloud Suite. It's perfect for scaling
              businesses like yours.
            </p>
            <p>
              I also suggest exploring our new AI-powered analytics dashboard.
              It integrates seamlessly with your existing infrastructure and
              provides real-time insights to help you make data-driven
              decisions.
            </p>
          </div>
        </div>
      </div>
    ),
  }

  const getSliderStyle = () => {
    const activeIndex = activeTab === 'about' ? 0 : activeTab === 'experiences' ? 1 : 2
    const tabButton = tabRefs.current[activeIndex]
    
    if (tabButton) {
      return {
        width: `${tabButton.offsetWidth}px`,
        transform: `translateX(${tabButton.offsetLeft}px)`,
      }
    }
    return { width: '0px', transform: 'translateX(0px)' }
  }

  return (
    <div className="bg-dark-card rounded-lg shadow-soft p-6">
      {/* Header with Question Mark Icon */}
      <div className="flex items-center gap-3 mb-6">
        <button className="w-8 h-8 rounded-full bg-dark-accent shadow-soft flex items-center justify-center text-text-gray hover:text-text-light hover:shadow-neumorphic transition-all flex-shrink-0">
          <span className="text-sm font-semibold">?</span>
        </button>
        {/* Black rounded box containing tabs */}
        <div className="flex-1 bg-black rounded-lg p-2">
          <div className="flex gap-2 relative">
            {/* Sliding Background */}
            <div
              className="absolute top-0 left-0 h-full bg-dark-hover rounded-custom transition-all duration-300 ease-in-out"
              style={getSliderStyle()}
            />
            
            {/* Tab Buttons */}
            <button
              ref={(el) => { tabRefs.current[0] = el }}
              onClick={() => setActiveTab('about')}
              className="relative px-4 py-2 rounded-custom font-medium text-sm transition-colors duration-300 z-10"
              style={{
                color: activeTab === 'about' ? '#FFFFFF' : '#A0A0A0',
              }}
            >
              About Me
            </button>
            <button
              ref={(el) => { tabRefs.current[1] = el }}
              onClick={() => setActiveTab('experiences')}
              className="relative px-4 py-2 rounded-custom font-medium text-sm transition-colors duration-300 z-10"
              style={{
                color: activeTab === 'experiences' ? '#FFFFFF' : '#A0A0A0',
              }}
            >
              Experiences
            </button>
            <button
              ref={(el) => { tabRefs.current[2] = el }}
              onClick={() => setActiveTab('recommended')}
              className="relative px-4 py-2 rounded-custom font-medium text-sm transition-colors duration-300 z-10"
              style={{
                color: activeTab === 'recommended' ? '#FFFFFF' : '#A0A0A0',
              }}
            >
              Recommended
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-h-64 overflow-y-auto">{tabContent[activeTab]}</div>
    </div>
  )
}
