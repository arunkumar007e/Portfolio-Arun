// src/components/Hero.jsx
import React, { useRef } from 'react';
import { ArrowRight, Github, Download } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ProfileCard from './ProfileCard';
import { portfolioData } from '../data/portfolio_data';
import avatarImg from '../assets/profile.webp';

const Hero = () => {
  const { github } = portfolioData.personalInfo;
  const heroRef = useRef(null);

  useGSAP(() => {
    gsap.from('.gsap-reveal', {
      y: 30,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      delay: 0.15,
      ease: 'power3.out',
    });
  }, { scope: heroRef });

  const scrollToContact = (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100dvh] w-full overflow-hidden flex items-center pt-24 pb-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-6xl relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          {/* Left: identity + CTAs */}
          <div className="text-center lg:text-left">
            <span className="gsap-reveal inline-block text-xs sm:text-sm font-semibold tracking-[0.2em] text-gray-400 mb-5 font-['DM_Sans']">
              JAVA FULL STACK DEVELOPER
            </span>

            <h1 className="gsap-reveal text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] mb-6 font-['Syne'] text-white">
              I build secure full-stack applications.
            </h1>

            <p className="gsap-reveal text-base sm:text-lg text-gray-400 leading-relaxed mb-9 max-w-xl mx-auto lg:mx-0 font-['DM_Sans']">
              Java, Spring Boot, React and SQL — building practical software with secure APIs and reliable backend services.
            </p>

            <div className="gsap-reveal flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="flex items-center justify-center gap-2 w-full sm:w-auto bg-white text-black px-8 py-3 rounded-full font-semibold transition-all hover:bg-gray-200 hover:-translate-y-0.5"
              >
                View Projects <ArrowRight size={18} />
              </a>
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full sm:w-auto glass px-8 py-3 rounded-full font-semibold text-white transition-all hover:border-white/40 hover:bg-white/10 hover:-translate-y-0.5"
              >
                <Github size={18} /> GitHub
              </a>
            </div>
            <a href="/resume.pdf" download="Arunkumar_S_Resume.pdf" className="gsap-reveal inline-flex items-center gap-2 mt-5 text-gray-300 hover:text-white font-medium"><Download size={18} /> Download Resume</a>
          </div>

          {/* Right: identity card */}
          <div className="gsap-reveal flex justify-center lg:justify-end profile-card-scope">
            <div className="w-full max-w-[300px] sm:max-w-[340px]">
              <ProfileCard
                avatarUrl={avatarImg}
                name="Arunkumar S"
                title="Java Developer"
                handle="arunkumar007e"
                status="Open to work"
                contactText="Contact"
                showUserInfo
                enableTilt
                enableMobileTilt={false}
                onContactClick={scrollToContact}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
