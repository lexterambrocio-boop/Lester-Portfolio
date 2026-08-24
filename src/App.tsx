import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { CoreExpertise } from './components/CoreExpertise';
import { FinanceTech } from './components/FinanceTech';
import { StatisticsSection } from './components/StatisticsSection';
import { DesignSection } from './components/DesignSection';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { InteractiveDemos } from './components/InteractiveDemos';
import { TechStack } from './components/TechStack';
import { Process } from './components/Process';
import { WhyMe } from './components/WhyMe';
import { Timeline } from './components/Timeline';
import { Metrics } from './components/Metrics';
import { CTA } from './components/CTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleOpenInquiry = (serviceTitle?: string) => {
    setSelectedService(serviceTitle);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa] font-sans selection:bg-blue-500/30 selection:text-blue-200">
      
      {/* Top Header & Status Bar */}
      <Header onOpenInquiry={handleOpenInquiry} />

      <main>
        {/* Section 2: Hero Section */}
        <Hero onOpenInquiry={handleOpenInquiry} />

        {/* Section 15: Metrics Quick Cards */}
        <Metrics />

        {/* Section 3: About Me */}
        <About />

        {/* Section 4: Core Expertise (Data, Workspace, BI, Web, Automation) */}
        <CoreExpertise />

        {/* Section 5: Finance + Technology */}
        <FinanceTech />

        {/* Section 6: Statistics & Quantitative Analysis */}
        <StatisticsSection />

        {/* Section 7: Design & Digital Creative */}
        <DesignSection />

        {/* Section 8: My Services */}
        <Services onSelectService={handleOpenInquiry} />

        {/* Section 9: Selected Projects */}
        <Projects />

        {/* Interactive Systems Playground */}
        <InteractiveDemos />

        {/* Section 10: Technology Stack */}
        <TechStack />

        {/* Section 11: How I Work (01-05 Process) */}
        <Process />

        {/* Section 12: Why Work With Me */}
        <WhyMe />

        {/* Section 13 & 14: Timeline & Education (BS Math) */}
        <Timeline />

        {/* Section 16: Call To Action */}
        <CTA onOpenInquiry={handleOpenInquiry} />

        {/* Section 17: Contact Section & Form */}
        <Contact initialService={selectedService} />
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
