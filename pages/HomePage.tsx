import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ViewState } from '../types';

interface HomePageProps {
  onNavigate: (view: ViewState) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="h-screen w-full flex flex-col justify-center px-6 md:px-12 lg:px-24 max-w-7xl mx-auto pt-20">
        <div className="space-y-8 animate-fade-in-up">
          <span className="text-blue-600 font-medium tracking-widest text-sm uppercase">Creative Professional</span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] text-[#1D1D1F] max-w-4xl">
            Designing digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1D1D1F] to-gray-500">
              experiences
            </span> that matter.
          </h1>

          <p className="text-xl text-gray-500 max-w-lg font-light leading-relaxed">
            I craft minimalist interfaces and visual stories that connect brands with people. Less noise, more focus.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={() => onNavigate('PORTFOLIO')}
              className="px-8 py-4 bg-[#1D1D1F] text-white text-sm font-semibold tracking-wide hover:bg-blue-600 transition-colors duration-300 flex items-center justify-center gap-2 group"
            >
              View Work
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('CONTACT')}
              className="px-8 py-4 border border-[#1D1D1F] text-[#1D1D1F] text-sm font-semibold tracking-wide hover:bg-[#1D1D1F] hover:text-white transition-all duration-300"
            >
              Contact Me
            </button>
          </div>
        </div>
      </section>

      {/* Intro Snippet */}
      <section className="py-32 bg-white w-full">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-serif italic text-gray-800 mb-8">
            "Design is not just what it looks like and feels like. Design is how it works."
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            With over a decade of experience in visual design and frontend development, I specialize in creating intuitive, accessible, and beautiful digital products. My approach is rooted in clarity, functionality, and emotional resonance.
          </p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;