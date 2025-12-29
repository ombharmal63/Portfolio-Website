import React from 'react';
import { Experience, Skill } from '../types';

const skills: Skill[] = [
  { name: 'Adobe Creative Suite', type: 'technical' },
  { name: 'Figma', type: 'technical' },
  { name: 'React & TypeScript', type: 'technical' },
  { name: 'Tailwind CSS', type: 'technical' },
  { name: 'UI/UX Design', type: 'technical' },
  { name: 'Motion Graphics', type: 'technical' },
  { name: 'Project Management', type: 'soft' },
  { name: 'Creative Direction', type: 'soft' },
  { name: 'User Research', type: 'soft' },
];

const experience: Experience[] = [
  {
    id: 1,
    role: 'Senior Product Designer',
    company: 'TechFlow Solutions',
    period: '2021 - Present',
    description: 'Leading the design system initiative and overseeing product interface design for enterprise SaaS applications.',
  },
  {
    id: 2,
    role: 'UI/UX Designer',
    company: 'Creative Pulse Agency',
    period: '2018 - 2021',
    description: 'Collaborated with global brands to deliver award-winning web experiences and marketing campaigns.',
  },
  {
    id: 3,
    role: 'Frontend Developer',
    company: 'StartUp Inc.',
    period: '2016 - 2018',
    description: 'Bridged the gap between design and code, implementing responsive user interfaces using modern JS frameworks.',
  },
];

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Split Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[90vh]">
        {/* Image Side */}
        <div className="relative h-[50vh] lg:h-auto overflow-hidden">
          <img 
            src="https://picsum.photos/id/64/800/1200" 
            alt="Portrait of the designer" 
            className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out"
          />
        </div>

        {/* Text Side */}
        <div className="bg-white p-10 md:p-20 flex flex-col justify-center">
          <h5 className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-4">About Me</h5>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1D1D1F] mb-8 leading-tight">
            I believe simplicity is the ultimate sophistication.
          </h2>
          <div className="space-y-6 text-gray-500 font-light leading-relaxed text-lg">
            <p>
              Hi, I'm Alex. A multidisciplinary creative professional with a passion for clean lines and clear communication.
            </p>
            <p>
              Over the past 10 years, I've honed my craft at the intersection of aesthetic design and functional engineering. My work isn't just about making things look good; it's about solving complex problems with elegant, intuitive solutions.
            </p>
            <p>
              When I'm not pushing pixels or writing code, you can find me exploring brutalist architecture, shooting film photography, or brewing the perfect pour-over coffee.
            </p>
          </div>

          {/* Tag Cloud Skills */}
          <div className="mt-12">
            <h3 className="text-xl font-serif mb-6 text-[#1D1D1F]">Skills & Tools</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span 
                  key={skill.name}
                  className="px-4 py-2 bg-stone-100 text-[#1D1D1F] text-sm rounded-full hover:bg-blue-600 hover:text-white transition-colors cursor-default"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Experience Timeline */}
      <div className="bg-[#F5F5F7] py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-serif text-center mb-16 text-[#1D1D1F]">Experience</h2>
          <div className="relative border-l-2 border-gray-200 ml-4 md:ml-0 space-y-12">
            {experience.map((exp) => (
              <div key={exp.id} className="relative pl-8 md:pl-12">
                {/* Dot */}
                <span className="absolute -left-[9px] top-2 h-4 w-4 rounded-full bg-blue-600 border-4 border-[#F5F5F7]"></span>
                
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                  <h3 className="text-xl font-bold text-[#1D1D1F]">{exp.role}</h3>
                  <span className="text-sm text-gray-400 font-medium">{exp.period}</span>
                </div>
                <div className="text-blue-600 font-medium text-sm mb-3">{exp.company}</div>
                <p className="text-gray-500 font-light leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;