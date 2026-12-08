import React from 'react';
import GlassCard from './GlassCard';

export default function About() {
    return (
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 w-full flex justify-center">
            <div className="container mx-auto max-w-5xl">
                <GlassCard className="about-card p-8 md:p-12 lg:p-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 font-['Syne'] text-gradient text-center">About Me</h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-[var(--color-pure-white)] to-[var(--color-silver-gray)] mx-auto rounded-full box-glow mb-10" />

                    <div className="text-gray-300 font-['DM_Sans'] text-lg leading-relaxed space-y-6 max-w-3xl mx-auto text-center md:text-left">
                        <p>I am a B.E. Computer Science and Design student at Erode Sengunthar Engineering College (2023–2027). I develop full-stack applications using Java, Spring Boot, React and PostgreSQL, with a focus on secure REST APIs and maintainable code.</p><p>I enjoy solving programming problems, building practical applications and learning Docker, CI/CD and computer vision. I am seeking an entry-level software development opportunity.</p>
                    </div>
                </GlassCard>
            </div>
        </section>
    );
}
