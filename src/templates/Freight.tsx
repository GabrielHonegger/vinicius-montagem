import Link from 'next/link';

import { Section } from '../layout/Section';

const Freight = () => {
  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const url = 'https://api.whatsapp.com/send?phone=557998518735&text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20montagem%20de%20m%C3%B3veis%20com%20Vin%C3%ADcius%20Montagem!';
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion(url);
    } else {
      window.location.href = url;
    }
  };

  return (
  <Section id="vazamentos">
    <div className="relative overflow-hidden bg-white pt-20 pb-0 px-4">
      <div className="relative z-10">
        {/* Header */}
        <div className="text-center sm:mb-12 mb-8">
        {/* Badge */}
        <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-6 border shadow-lg bg-primary-500 text-white border-primary-500">
          <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
          Serviços de Vazamentos
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-7xl font-black text-gray-900 mb-4 sm:mb-6 leading-tight">
          <span className="block text-primary-500">
            VAZAMENTOS
          </span>
          <span className="block text-gray-800 text-lg sm:text-xl md:text-3xl font-bold mt-1 sm:mt-2">
            DETECTADOS E REPARADOS
          </span>
        </h2>

          <p className="text-sm sm:text-base md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Detecção precisa e reparo eficiente de vazamentos com técnicas profissionais
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 gap-8 sm:gap-16 items-center mb-12 sm:mb-20">
          {/* Content */}
          <div className="space-y-8 text-center">
        <h3 className="text-xl sm:text-2xl md:text-4xl font-black text-gray-900 mb-4 sm:mb-8">
          <span className="block text-primary-500">
            DETECÇÃO
          </span>
          <span className="block text-gray-800 text-lg sm:text-xl font-bold mt-1 sm:mt-2">
            COM TÉCNICAS PROFISSIONAIS
          </span>
        </h3>

            <p className="text-sm sm:text-lg text-gray-600 leading-relaxed mb-6 sm:mb-8">
              Oferecemos serviço completo de detecção e reparo de vazamentos, desde a localização precisa até o reparo definitivo. 
              Nosso compromisso é garantir que seus vazamentos sejam detectados e reparados com total eficiência e no prazo combinado.
            </p>

            {/* Features List */}
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 min-w-10 sm:min-w-12 min-h-10 sm:min-h-12 rounded-full flex items-center justify-center shadow-lg" bg-primary-500>
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm sm:text-xl font-bold text-gray-900 mb-1 sm:mb-2">Detecção Precisa</h4>
                  <p className="text-xs sm:text-base text-gray-600">Localizamos vazamentos com técnicas profissionais</p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 min-w-10 sm:min-w-12 min-h-10 sm:min-h-12 rounded-full flex items-center justify-center shadow-lg" bg-secondary-800>
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm sm:text-xl font-bold text-gray-900 mb-1 sm:mb-2">Atendimento Rápido</h4>
                  <p className="text-xs sm:text-base text-gray-600">Resposta rápida para emergências hidráulicas</p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 min-w-10 sm:min-w-12 min-h-10 sm:min-h-12 rounded-full flex items-center justify-center shadow-lg" bg-primary-500>
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm sm:text-xl font-bold text-gray-900 mb-1 sm:mb-2">Cobertura Regional</h4>
                  <p className="text-xs sm:text-base text-gray-600">Atendemos Aracaju e região com qualidade</p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 min-w-10 sm:min-w-12 min-h-10 sm:min-h-12 rounded-full flex items-center justify-center shadow-lg" bg-secondary-800>
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm sm:text-xl font-bold text-gray-900 mb-1 sm:mb-2">Preço Justo</h4>
                  <p className="text-xs sm:text-base text-gray-600">Valores competitivos e transparentes</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-8 sm:mt-12">
              <Link 
                href="https://api.whatsapp.com/send?phone=557998518735&text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20montagem%20de%20m%C3%B3veis%20com%20Vin%C3%ADcius%20Montagem!"
                onClick={handleWhatsAppClick}
              >
                <div className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white" bg-secondary-800>
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" fill="white" viewBox="0 0 24 24">
                    <path d="M 12.011719 2 C 6.5057187 2 2.0234844 6.478375 2.0214844 11.984375 C 2.0204844 13.744375 2.4814687 15.462563 3.3554688 16.976562 L 2 22 L 7.2324219 20.763672 C 8.6914219 21.559672 10.333859 21.977516 12.005859 21.978516 L 12.009766 21.978516 C 17.514766 21.978516 21.995047 17.499141 21.998047 11.994141 C 22.000047 9.3251406 20.962172 6.8157344 19.076172 4.9277344 C 17.190172 3.0407344 14.683719 2.001 12.011719 2 z M 12.009766 4 C 14.145766 4.001 16.153109 4.8337969 17.662109 6.3417969 C 19.171109 7.8517969 20.000047 9.8581875 19.998047 11.992188 C 19.996047 16.396187 16.413812 19.978516 12.007812 19.978516 C 10.674812 19.977516 9.3544062 19.642812 8.1914062 19.007812 L 7.5175781 18.640625 L 6.7734375 18.816406 L 4.8046875 19.28125 L 5.2851562 17.496094 L 5.5019531 16.695312 L 5.0878906 15.976562 C 4.3898906 14.768562 4.0204844 13.387375 4.0214844 11.984375 C 4.0234844 7.582375 7.6067656 4 12.009766 4 z M 8.4765625 7.375 C 8.3095625 7.375 8.0395469 7.4375 7.8105469 7.6875 C 7.5815469 7.9365 6.9355469 8.5395781 6.9355469 9.7675781 C 6.9355469 10.995578 7.8300781 12.182609 7.9550781 12.349609 C 8.0790781 12.515609 9.68175 15.115234 12.21875 16.115234 C 14.32675 16.946234 14.754891 16.782234 15.212891 16.740234 C 15.670891 16.699234 16.690438 16.137687 16.898438 15.554688 C 17.106437 14.971687 17.106922 14.470187 17.044922 14.367188 C 16.982922 14.263188 16.816406 14.201172 16.566406 14.076172 C 16.317406 13.951172 15.090328 13.348625 14.861328 13.265625 C 14.632328 13.182625 14.464828 13.140625 14.298828 13.390625 C 14.132828 13.640625 13.655766 14.201187 13.509766 14.367188 C 13.363766 14.534188 13.21875 14.556641 12.96875 14.431641 C 12.71875 14.305641 11.914938 14.041406 10.960938 13.191406 C 10.218937 12.530406 9.7182656 11.714844 9.5722656 11.464844 C 9.4272656 11.215844 9.5585938 11.079078 9.6835938 10.955078 C 9.7955938 10.843078 9.9316406 10.663578 10.056641 10.517578 C 10.180641 10.371578 10.223641 10.267562 10.306641 10.101562 C 10.389641 9.9355625 10.347156 9.7890625 10.285156 9.6640625 C 10.223156 9.5390625 9.737625 8.3065 9.515625 7.8125 C 9.328625 7.3975 9.131125 7.3878594 8.953125 7.3808594 C 8.808125 7.3748594 8.6425625 7.375 8.4765625 7.375 z"/>
                  </svg>
                  Solicitar Orçamento
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Section>
  );
};

export { Freight };
