import Link from 'next/link';
import React, { useRef, useState } from 'react';

import { Section } from '../layout/Section';

interface VideoItem {
  id: string;
  src: string;
  poster: string;
  title: string;
  subtitle: string;
}

const videosData: VideoItem[] = [
  {
    id: '1',
    src: '/videos/video-1.mp4',
    poster: '/videos/poster-1.jpg',
    title: 'Montagem de Guarda-Roupa e Modulados',
    subtitle: 'Precisão e alinhamento impecável em cada detalhe',
  },
  {
    id: '2',
    src: '/videos/video-2.mp4',
    poster: '/videos/poster-2.jpg',
    title: 'Montagem de Rack',
    subtitle: 'Fixação segura, alinhamento perfeito e excelente acabamento',
  },
  {
    id: '3',
    src: '/videos/video-3.mp4',
    poster: '/videos/poster-3.jpg',
    title: 'Montagem de Móveis de Cozinha',
    subtitle: 'Bancada inferior e armário superior instalados com precisão',
  },
  {
    id: '4',
    src: '/videos/video-4.mp4',
    poster: '/videos/poster-4.jpg',
    title: 'Montagem de Guarda-Roupa',
    subtitle: 'Estrutura reforçada, portas alinhadas e pronto para uso',
  },
];

const VideoCarousel = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const handlePlayToggle = (id: string) => {
    const videoElement = document.getElementById(`video-el-${id}`) as HTMLVideoElement | null;
    if (!videoElement) return;

    if (videoElement.paused) {
      // Pause all other videos
      videosData.forEach((v) => {
        if (v.id !== id) {
          const other = document.getElementById(`video-el-${v.id}`) as HTMLVideoElement | null;
          if (other) other.pause();
        }
      });
      videoElement.play();
      setPlayingVideoId(id);
    } else {
      videoElement.pause();
      setPlayingVideoId((prev) => (prev === id ? null : prev));
    }
  };

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const url = 'https://api.whatsapp.com/send?phone=557999270962&text=Ol%C3%A1!%20Vi%20os%20v%C3%ADdeos%20no%20site%20e%20gostaria%20de%20um%20or%C3%A7amento%20para%20montagem%20de%20m%C3%B3veis%20com%20Vin%C3%ADcius%20Montagem!';
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion(url);
    } else {
      window.location.href = url;
    }
  };

  return (
    <div id="videos-servicos" className="relative overflow-hidden bg-gray-900 py-20 text-white">
      {/* Background Glow & Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-primary-500/15 rounded-full blur-[120px]" />
      </div>

      <Section>
        <div className="relative z-10 px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-500/10 border border-primary-500/30 rounded-full mb-4">
                <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                <span className="text-xs sm:text-sm font-bold text-primary-400 tracking-wider uppercase">
                  Trabalho na Prática
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
                VÍDEOS DOS <span className="text-primary-500">NOSSOS SERVIÇOS</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl">
                Confira em vídeos reais o cuidado, o alinhamento e o padrão de excelência de cada montagem realizada em Aracaju e região.
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="hidden sm:flex items-center gap-3">
              <button
                type="button"
                onClick={() => scroll('left')}
                aria-label="Vídeo anterior"
                className="w-12 h-12 rounded-full border border-gray-700 bg-gray-800/80 hover:bg-primary-500 hover:text-gray-950 hover:border-primary-500 transition-all duration-300 flex items-center justify-center text-white cursor-pointer shadow-lg active:scale-95"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => scroll('right')}
                aria-label="Próximo vídeo"
                className="w-12 h-12 rounded-full border border-gray-700 bg-gray-800/80 hover:bg-primary-500 hover:text-gray-950 hover:border-primary-500 transition-all duration-300 flex items-center justify-center text-white cursor-pointer shadow-lg active:scale-95"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Carousel Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-6 pt-2 scroll-smooth no-scrollbar snap-x snap-mandatory"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {videosData.map((item, index) => {
              const isPlaying = playingVideoId === item.id;
              return (
                <div
                  key={item.id}
                  className="snap-center flex-shrink-0 w-[280px] sm:w-[320px] group relative bg-gray-800/90 border border-gray-700/80 hover:border-primary-500/60 rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 hover:-translate-y-2"
                >
                  {/* Vertical Video Aspect Ratio 9:16 */}
                  <div className="relative aspect-[9/16] w-full bg-black overflow-hidden">
                    <video
                      id={`video-el-${item.id}`}
                      src={`${item.src}#t=0.001`}
                      poster={item.poster}
                      preload="metadata"
                      playsInline
                      controls
                      onPlay={() => setPlayingVideoId(item.id)}
                      onPause={() => setPlayingVideoId((prev) => (prev === item.id ? null : prev))}
                      className="w-full h-full object-cover"
                    />

                    {/* Custom Overlay Play Button (when paused) */}
                    {!isPlaying && (
                      <div
                        onClick={() => handlePlayToggle(item.id)}
                        className="absolute inset-0 bg-black/30 hover:bg-black/20 backdrop-blur-[1px] flex items-center justify-center cursor-pointer transition-all duration-300"
                      >
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary-500 text-gray-950 flex items-center justify-center shadow-2xl shadow-primary-500/50 transform group-hover:scale-110 transition-transform">
                          <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    )}

                    {/* Badge top-left */}
                    <div className="absolute top-4 left-4 pointer-events-none">
                      <span className="px-3 py-1 bg-black/70 backdrop-blur-md border border-white/10 rounded-full text-xs font-bold text-primary-400">
                        Vídeo #{index + 1}
                      </span>
                    </div>
                  </div>

                  {/* Card Description */}
                  <div className="p-5 bg-gradient-to-t from-gray-900 via-gray-900 to-gray-850">
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-primary-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-gray-400 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile swipe helper */}
          <div className="flex sm:hidden justify-center items-center gap-2 mt-4 text-xs text-gray-400">
            <span>← Deslize para ver todos os vídeos →</span>
          </div>

          {/* Call to action inside video section */}
          <div className="mt-12 text-center">
            <Link
              href="https://api.whatsapp.com/send?phone=557999270962&text=Ol%C3%A1!%20Vi%20os%20v%C3%ADdeos%20no%20site%20e%20gostaria%20de%20um%20or%C3%A7amento%20para%20montagem%20de%20m%C3%B3veis%20com%20Vin%C3%ADcius%20Montagem!"
              onClick={handleWhatsAppClick}
            >
              <div className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-600 text-gray-950 px-8 py-4 rounded-full font-black text-sm sm:text-base md:text-lg shadow-2xl shadow-primary-500/40 hover:shadow-primary-500/60 transition-all duration-300 hover:scale-105 cursor-pointer">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M 12.011719 2 C 6.5057187 2 2.0234844 6.478375 2.0214844 11.984375 C 2.0204844 13.744375 2.4814687 15.462563 3.3554688 16.976562 L 2 22 L 7.2324219 20.763672 C 8.6914219 21.559672 10.333859 21.977516 12.005859 21.978516 L 12.009766 21.978516 C 17.514766 21.978516 21.995047 17.499141 21.998047 11.994141 C 22.000047 9.3251406 20.962172 6.8157344 19.076172 4.9277344 C 17.190172 3.0407344 14.683719 2.001 12.011719 2 z M 12.009766 4 C 14.145766 4.001 16.153109 4.8337969 17.662109 6.3417969 C 19.171109 7.8517969 20.000047 9.8581875 19.998047 11.992188 C 19.996047 16.396187 16.413812 19.978516 12.007812 19.978516 C 10.674812 19.977516 9.3544062 19.642812 8.1914062 19.007812 L 7.5175781 18.640625 L 6.7734375 18.816406 L 4.8046875 19.28125 L 5.2851562 17.496094 L 5.5019531 16.695312 L 5.0878906 15.976562 C 4.3898906 14.768562 4.0204844 13.387375 4.0214844 11.984375 C 4.0234844 7.582375 7.6067656 4 12.009766 4 z M 8.4765625 7.375 C 8.3095625 7.375 8.0395469 7.4375 7.8105469 7.6875 C 7.5815469 7.9365 6.9355469 8.5395781 6.9355469 9.7675781 C 6.9355469 10.995578 7.8300781 12.182609 7.9550781 12.349609 C 8.0790781 12.515609 9.68175 15.115234 12.21875 16.115234 C 14.32675 16.946234 14.754891 16.782234 15.212891 16.740234 C 15.670891 16.699234 16.690438 16.137687 16.898438 15.554688 C 17.106437 14.971687 17.106922 14.470187 17.044922 14.367188 C 16.982922 14.263188 16.816406 14.201172 16.566406 14.076172 C 16.317406 13.951172 15.090328 13.348625 14.861328 13.265625 C 14.632328 13.182625 14.464828 13.140625 14.298828 13.390625 C 14.132828 13.640625 13.655766 14.201187 13.509766 14.367188 C 13.363766 14.534188 13.21875 14.556641 12.96875 14.431641 C 12.71875 14.305641 11.914938 14.041406 10.960938 13.191406 C 10.218937 12.530406 9.7182656 11.714844 9.5722656 11.464844 C 9.4272656 11.215844 9.5585938 11.079078 9.6835938 10.955078 C 9.7955938 10.843078 9.9316406 10.663578 10.056641 10.517578 C 10.180641 10.371578 10.223641 10.267562 10.306641 10.101562 C 10.389641 9.9355625 10.347156 9.7890625 10.285156 9.6640625 C 10.223156 9.5390625 9.737625 8.3065 9.515625 7.8125 C 9.328625 7.3975 9.131125 7.3878594 8.953125 7.3808594 C 8.808125 7.3748594 8.6425625 7.375 8.4765625 7.375 z"/>
                </svg>
                <span>QUERO UM ORÇAMENTO PELO WHATSAPP</span>
              </div>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
};

export { VideoCarousel };
