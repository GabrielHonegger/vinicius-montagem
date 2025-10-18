import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { Section } from '../layout/Section';

const ServicosMontagemMoveis = () => {
  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const url = 'https://api.whatsapp.com/send?phone=557999270962&text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20montagem%20de%20m%C3%B3veis%20com%20Vin%C3%ADcius%20Montagem!';
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion(url);
    } else {
      window.location.href = url;
    }
  };

  // Lista de serviços focados em MONTAGEM DE MÓVEIS
  const services = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
      ),
      title: "Montagem de Móveis Planejados",
      description: "Montagem completa e profissional de móveis planejados para residências e escritórios",
      gradient: "from-orange-500 to-orange-600",
      image: "/servico1.webp"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
        </svg>
      ),
      title: "Montagem de Móveis Modulados",
      description: "Especialização em montagem de móveis modulados de todas as marcas e modelos",
      gradient: "from-purple-500 to-purple-600",
      image: "/servico5.jpg"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
        </svg>
      ),
      title: "Montagem de Móveis Residenciais",
      description: "Montagem de móveis para todos os cômodos da sua casa: quartos, salas, cozinhas",
      gradient: "from-blue-500 to-blue-600",
      image: "/servico2.jpg"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
        </svg>
      ),
      title: "Montagem de Móveis Corporativos",
      description: "Montagem de móveis para escritórios, consultórios e ambientes comerciais",
      gradient: "from-green-500 to-green-600",
      image: "/servico3.jpg"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
        </svg>
      ),
      title: "Desmontagem e Remontagem",
      description: "Serviço especializado de desmontagem e remontagem de móveis para mudanças",
      gradient: "from-red-500 to-pink-500",
      image: "/servico4.jpg"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"/>
        </svg>
      ),
      title: "Conserto e Manutenção de Móveis",
      description: "Conserto profissional de móveis danificados, ajustes e manutenção preventiva",
      gradient: "from-yellow-500 to-yellow-600",
      image: "/servico6.jpg"
    }
  ];

  return (
    <div id="servicos-montagem" className="relative min-h-screen overflow-hidden bg-white">
      {/* Animated Background - Hero Style */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(gray 1px, transparent 1px), linear-gradient(90deg, gray 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}></div>
        
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary-500 rounded-full blur-[120px] opacity-10 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-primary-500 rounded-full blur-[100px] opacity-5"></div>
        
        {/* Geometric Shapes */}
        <div className="absolute top-1/4 right-10 w-24 h-24 border-4 border-primary-500/20 rounded-lg rotate-12"></div>
        <div className="absolute bottom-1/3 left-20 w-32 h-32 border-4 border-gray-200 rounded-full"></div>
        <div className="absolute top-2/3 right-1/4 w-16 h-16 bg-primary-500/10 rounded-lg rotate-45"></div>
      </div>

      <Section>
        <div className="relative z-40 flex items-center justify-center min-h-screen pt-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto w-full">

            {/* Header Section - Hero Style */}
            <div className="text-center sm:mb-16 mb-8">

              {/* Main Title - Hero Style Typography */}
              <div className="mb-6 space-y-2">
                <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.85] tracking-tighter">
                  <span className="block text-gray-900 mb-2">SERVIÇOS DE</span>
                  <span className="block text-gray-900 mt-2">MONTAGEM DE MÓVEIS</span>
                </h2>
              </div>

              <div className="max-w-3xl mx-auto mb-8">
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                  Oferecemos serviços completos de montagem de móveis em Aracaju-SE com <span className="text-gray-900 font-bold">qualidade profissional</span> e <span className="text-gray-900 font-bold">rapidez na execução</span>
                </p>
              </div>
            </div>

            {/* Services Grid - Hero Style */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20 max-w-7xl mx-auto">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="group bg-white/80 backdrop-blur-sm border-2 border-gray-200 hover:border-primary-500 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  {/* Image Section */}
                  <div className="relative h-48 sm:h-56 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                    
                    {/* Icon Container - Positioned over image */}
                    <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
                      <div className="text-white">
                        {React.cloneElement(service.icon, { className: "w-6 h-6" })}
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6">
                    <h3 className="font-black text-gray-900 text-lg mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-snug">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Call to Action Section - Hero Style */}
            <div className="relative">
              <div className="bg-gray-900 rounded-2xl p-8 lg:p-10 text-center">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Montagem de móveis rápida, segura e profissional!
                  </h3>

                  <p className="text-lg text-gray-300 mb-8 max-w-3xl mx-auto">
                    Atendimento em <span className="text-primary-500 font-bold">Aracaju-SE</span> para montagem de móveis residenciais e empresariais. Solicite seu orçamento grátis e tenha seus móveis montados em poucas horas.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link 
                      href="https://api.whatsapp.com/send?phone=557999270962&text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20montagem%20de%20m%C3%B3veis%20com%20Vin%C3%ADcius%20Montagem!"
                      onClick={handleWhatsAppClick}
                    >
                      <div className="bg-primary-500 hover:bg-primary-600 text-gray-900 px-8 py-4 rounded-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                        <span className="flex items-center justify-center gap-3">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M 12.011719 2 C 6.5057187 2 2.0234844 6.478375 2.0214844 11.984375 C 2.0204844 13.744375 2.4814687 15.462563 3.3554688 16.976562 L 2 22 L 7.2324219 20.763672 C 8.6914219 21.559672 10.333859 21.977516 12.005859 21.978516 L 12.009766 21.978516 C 17.514766 21.978516 21.995047 17.499141 21.998047 11.994141 C 22.000047 9.3251406 20.962172 6.8157344 19.076172 4.9277344 C 17.190172 3.0407344 14.683719 2.001 12.011719 2 z M 12.009766 4 C 14.145766 4.001 16.153109 4.8337969 17.662109 6.3417969 C 19.171109 7.8517969 20.000047 9.8581875 19.998047 11.992188 C 19.996047 16.396187 16.413812 19.978516 12.007812 19.978516 C 10.674812 19.977516 9.3544062 19.642812 8.1914062 19.007812 L 7.5175781 18.640625 L 6.7734375 18.816406 L 4.8046875 19.28125 L 5.2851562 17.496094 L 5.5019531 16.695312 L 5.0878906 15.976562 C 4.3898906 14.768562 4.0204844 13.387375 4.0214844 11.984375 C 4.0234844 7.582375 7.6067656 4 12.009766 4 z M 8.4765625 7.375 C 8.3095625 7.375 8.0395469 7.4375 7.8105469 7.6875 C 7.5815469 7.9365 6.9355469 8.5395781 6.9355469 9.7675781 C 6.9355469 10.995578 7.8300781 12.182609 7.9550781 12.349609 C 8.0790781 12.515609 9.68175 15.115234 12.21875 16.115234 C 14.32675 16.946234 14.754891 16.782234 15.212891 16.740234 C 15.670891 16.699234 16.690438 16.137687 16.898438 15.554688 C 17.106437 14.971687 17.106922 14.470187 17.044922 14.367188 C 16.982922 14.263188 16.816406 14.201172 16.566406 14.076172 C 16.317406 13.951172 15.090328 13.348625 14.861328 13.265625 C 14.632328 13.182625 14.464828 13.140625 14.298828 13.390625 C 14.132828 13.640625 13.655766 14.201187 13.509766 14.367188 C 13.363766 14.534188 13.21875 14.556641 12.96875 14.431641 C 12.71875 14.305641 11.914938 14.041406 10.960938 13.191406 C 10.218937 12.530406 9.7182656 11.714844 9.5722656 11.464844 C 9.4272656 11.215844 9.5585938 11.079078 9.6835938 10.955078 C 9.7955938 10.843078 9.9316406 10.663578 10.056641 10.517578 C 10.180641 10.371578 10.223641 10.267562 10.306641 10.101562 C 10.389641 9.9355625 10.347156 9.7890625 10.285156 9.6640625 C 10.223156 9.5390625 9.737625 8.3065 9.515625 7.8125 C 9.328625 7.3975 9.131125 7.3878594 8.953125 7.3808594 C 8.808125 7.3748594 8.6425625 7.375 8.4765625 7.375 z"/>
                          </svg>
                          Orçamento Grátis pelo WhatsApp
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export { ServicosMontagemMoveis };

