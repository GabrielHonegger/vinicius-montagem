import React, { useState } from 'react';

import { Section } from '../layout/Section';

interface GalleryItem {
  src: string;
  alt: string;
  isRecent?: boolean;
}

const allProjects: GalleryItem[] = [
  // Novas fotos (no topo da galeria)
  {
    src: '/novas-imagens/foto-1.jpeg',
    alt: 'Serviço recente de montagem de móveis #1 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-2.jpeg',
    alt: 'Serviço recente de montagem de móveis #2 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-3.jpeg',
    alt: 'Serviço recente de montagem de móveis #3 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-4.jpeg',
    alt: 'Serviço recente de montagem de móveis #4 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-5.jpeg',
    alt: 'Serviço recente de montagem de móveis #5 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-6.jpeg',
    alt: 'Serviço recente de montagem de móveis #6 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-7.jpeg',
    alt: 'Serviço recente de montagem de móveis #7 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-8.jpeg',
    alt: 'Serviço recente de montagem de móveis #8 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-9.jpeg',
    alt: 'Serviço recente de montagem de móveis #9 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-10.jpeg',
    alt: 'Serviço recente de montagem de móveis #10 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-11.jpeg',
    alt: 'Serviço recente de montagem de móveis #11 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-12.jpeg',
    alt: 'Serviço recente de montagem de móveis #12 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-13.jpeg',
    alt: 'Serviço recente de montagem de móveis #13 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-14.jpeg',
    alt: 'Serviço recente de montagem de móveis #14 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-15.jpeg',
    alt: 'Serviço recente de montagem de móveis #15 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-16.jpeg',
    alt: 'Serviço recente de montagem de móveis #16 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-17.jpeg',
    alt: 'Serviço recente de montagem de móveis #17 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-18.jpeg',
    alt: 'Serviço recente de montagem de móveis #18 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-19.jpeg',
    alt: 'Serviço recente de montagem de móveis #19 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-20.jpeg',
    alt: 'Serviço recente de montagem de móveis #20 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-21.jpeg',
    alt: 'Serviço recente de montagem de móveis #21 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-22.jpeg',
    alt: 'Serviço recente de montagem de móveis #22 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-23.jpeg',
    alt: 'Serviço recente de montagem de móveis #23 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-24.jpeg',
    alt: 'Serviço recente de montagem de móveis #24 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-25.jpeg',
    alt: 'Serviço recente de montagem de móveis #25 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-26.jpeg',
    alt: 'Serviço recente de montagem de móveis #26 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-27.jpeg',
    alt: 'Serviço recente de montagem de móveis #27 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-28.jpeg',
    alt: 'Serviço recente de montagem de móveis #28 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-29.jpeg',
    alt: 'Serviço recente de montagem de móveis #29 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-30.jpeg',
    alt: 'Serviço recente de montagem de móveis #30 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },
  {
    src: '/novas-imagens/foto-31.jpeg',
    alt: 'Serviço recente de montagem de móveis #31 em Aracaju - Vinícius Montagem',
    isRecent: true,
  },

  // Fotos anteriores (no final da galeria)
  {
    src: '/project1.jpeg',
    alt: 'Guarda-roupa casal premium - Projeto de montagem de móveis planejados realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project2.jpeg',
    alt: 'Cozinha planejada completa - Montagem de cozinha planejada realizada por Vinícius Montagem',
    isRecent: false,
  },
  {
    src: '/project3.jpeg',
    alt: 'Escritório corporativo - Montagem de móveis corporativos em Aracaju',
    isRecent: false,
  },
  {
    src: '/project5.jpeg',
    alt: 'Sala de estar moderna - Montagem de móveis para sala de estar em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project6.jpeg',
    alt: 'Closet master premium - Montagem de closet planejado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project7.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project9.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project10.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project13.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project14.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project15.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project16.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project17.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project18.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project20.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project21.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project22.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project24.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project26.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project27.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project28.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project29.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project30.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project31.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project40.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project41.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project42.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project43.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project44.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
  {
    src: '/project45.jpeg',
    alt: 'Projeto de montagem de móveis - Serviço realizado em Aracaju-SE',
    isRecent: false,
  },
];

const ProjectsGallery = () => {
  const INITIAL_COUNT = 18;
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_COUNT);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 18, allProjects.length));
  };

  const displayedProjects = allProjects.slice(0, visibleCount);

  return (
    <div id="projetos-gallery" className="relative min-h-screen overflow-hidden bg-white">
      {/* Animated Background - Hero Style */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(gray 1px, transparent 1px), linear-gradient(90deg, gray 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        {/* Gradient Orbs */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-primary-500 rounded-full blur-[120px] opacity-10 animate-pulse" />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-primary-500 rounded-full blur-[100px] opacity-5" />

        {/* Geometric Shapes */}
        <div className="absolute top-1/4 left-10 w-24 h-24 border-4 border-primary-500/20 rounded-lg rotate-12" />
        <div className="absolute bottom-1/3 right-20 w-32 h-32 border-4 border-gray-200 rounded-full" />
        <div className="absolute top-2/3 left-1/4 w-16 h-16 bg-primary-500/10 rounded-lg rotate-45" />
      </div>

      <Section>
        <div className="relative z-40 flex flex-col items-center justify-center min-h-screen pt-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto w-full">
            {/* Header Section - Hero Style */}
            <div className="text-center sm:mb-16 mb-8">
              <div className="mb-6 space-y-2">
                <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.85] tracking-tighter">
                  <span className="block text-gray-900 mb-2">GALERIA DE</span>
                  <span className="block text-primary-500 mt-2">SERVIÇOS</span>
                </h2>
              </div>
              <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg">
                Fotos reais dos nossos serviços mais recentes e projetos concluídos em Aracaju e região.
              </p>
            </div>

            {/* Projects Gallery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
              {displayedProjects.map((project, idx) => (
                <div
                  key={`${project.src}-${idx}`}
                  className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 hover:border-primary-500/50 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="aspect-square relative overflow-hidden bg-gray-100">
                    <img
                      src={project.src}
                      alt={project.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Hover Effects */}
                  <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>
              ))}
            </div>

            {/* Load More Button */}
            {visibleCount < allProjects.length && (
              <div className="text-center mb-16">
                <button
                  type="button"
                  onClick={handleShowMore}
                  className="inline-flex items-center gap-3 bg-gray-900 hover:bg-primary-500 text-white hover:text-gray-950 px-8 py-4 rounded-full font-bold text-base transition-all duration-300 hover:scale-105 shadow-xl cursor-pointer"
                >
                  <span>VER MAIS FOTOS ({allProjects.length - visibleCount} RESTANTES)</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
};

export { ProjectsGallery };
