import React, { useState } from 'react';
import { Project } from '../types';
import { ArrowUpRight } from 'lucide-react';

const projects: Project[] = [
  { id: 1, title: 'Nordic Interior', category: 'Web Design', imageUrl: 'https://picsum.photos/id/1/800/1000' },
  { id: 2, title: 'Apex Branding', category: 'Branding', imageUrl: 'https://picsum.photos/id/11/800/600' },
  { id: 3, title: 'Eco Life App', category: 'Mobile App', imageUrl: 'https://picsum.photos/id/13/800/800' },
  { id: 4, title: 'Urban Photography', category: 'Photography', imageUrl: 'https://picsum.photos/id/40/800/1200' },
  { id: 5, title: 'Kinetic Type', category: 'Branding', imageUrl: 'https://picsum.photos/id/55/800/600' },
  { id: 6, title: 'Zenith Finance', category: 'Web Design', imageUrl: 'https://picsum.photos/id/60/800/1000' },
  { id: 7, title: 'Abstract Art', category: 'Photography', imageUrl: 'https://picsum.photos/id/76/800/800' },
  { id: 8, title: 'Flow Dashboard', category: 'Web Design', imageUrl: 'https://picsum.photos/id/88/800/900' },
  { id: 9, title: 'Minimal Watch', category: 'Product', imageUrl: 'https://picsum.photos/id/96/800/1100' },
];

const categories = ['All', 'Web Design', 'Branding', 'Photography', 'Mobile App'];

const PortfolioPage: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="mb-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#1D1D1F]">Selected Work</h2>
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-sm tracking-wide transition-all duration-300 relative pb-1 ${
                filter === cat 
                  ? 'text-blue-600 font-semibold after:w-full after:bg-blue-600' 
                  : 'text-gray-500 hover:text-[#1D1D1F] after:w-0 after:bg-[#1D1D1F]'
              } after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:transition-all after:duration-300`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
        {filteredProjects.map((project) => (
          <div 
            key={project.id} 
            className="group relative break-inside-avoid overflow-hidden cursor-pointer bg-gray-200"
          >
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
              <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 w-full flex justify-between items-end text-white">
                <div>
                  <p className="text-sm font-medium tracking-wider uppercase mb-1 text-gray-200">{project.category}</p>
                  <h3 className="text-2xl font-serif">{project.title}</h3>
                </div>
                <div className="p-2 bg-white/20 backdrop-blur-sm rounded-full">
                  <ArrowUpRight size={20} className="text-white" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProjects.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          No projects found in this category.
        </div>
      )}
    </div>
  );
};

export default PortfolioPage;