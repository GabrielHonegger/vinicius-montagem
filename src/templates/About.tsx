import Link from 'next/link';

import { Section } from '../layout/Section';

const FAQSection = () => (
  <div className="mt-20 bg-gray-50 rounded-2xl p-8 lg:p-12">
    <div className="text-center mb-12">
      <h3 className="text-xl lg:text-4xl font-bold text-gray-900 mb-4">
        Perguntas Frequentes sobre Nossos Serviços
      </h3>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        Respostas para as dúvidas mais comuns sobre montagem, instalação, fabricação, marcenaria e reparos
      </p>
    </div>

    <div className="space-y-6 max-w-4xl mx-auto">
      <details className="bg-white rounded-xl border border-gray-200 p-6 group">
        <summary className="font-semibold sm:text-lg text-base text-gray-900 cursor-pointer list-none flex items-center justify-between">
          Quais serviços de montagem de móveis você oferece em Aracaju?
          <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </summary>
        <div className="mt-4 text-gray-700 leading-relaxed">
          <p>Oferecemos serviços completos em Aracaju-SE, incluindo:</p>
          <ul className="mt-3 ml-4 space-y-2">
            <li>• <strong>Montagem de móveis</strong> residenciais planejados e modulados</li>
            <li>• <strong>Desmontagem e remontagem</strong> para mudanças</li>
            <li>• <strong>Conserto e reparos</strong> de móveis danificados</li>
            <li>• <strong>Fabricação de móveis</strong> sob medida</li>
            <li>• <strong>Serviços de marcenaria</strong> personalizados</li>
            <li>• <strong>Instalação de TV</strong> na parede</li>
            <li>• <strong>Instalação de ventilador de teto</strong></li>
            <li>• <strong>Instalação de fechadura elétrica</strong></li>
            <li>• <strong>Instalação de chuveiro elétrico</strong></li>
          </ul>
        </div>
      </details>

      <details className="bg-white rounded-xl border border-gray-200 p-6 group">
        <summary className="font-semibold sm:text-lg text-base text-gray-900 cursor-pointer list-none flex items-center justify-between">
          Você atende toda a região de Aracaju?
          <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </summary>
        <div className="mt-4 text-gray-700 leading-relaxed">
          <p>Sim! Atendo toda a região de Aracaju-SE, incluindo cidades vizinhas. Levo meus serviços especializados de <strong>montagem de móveis</strong> diretamente até você, seja para montagem ou desmontagem/remontagem em toda a área metropolitana.</p>
        </div>
      </details>

      <details className="bg-white rounded-xl border border-gray-200 p-6 group">
        <summary className="font-semibold sm:text-lg text-base text-gray-900 cursor-pointer list-none flex items-center justify-between">
          Como funciona o orçamento para montagem de móveis?
          <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </summary>
        <div className="mt-4 text-gray-700 leading-relaxed">
          <p>O orçamento é totalmente gratuito! Entre em contato comigo pelo WhatsApp, descreva o tipo de móvel que precisa montar e envie fotos se possível. Analisarei e fornecerei um orçamento detalhado sem compromisso para seu serviço de <strong>montagem de móveis</strong>.</p>
        </div>
      </details>

      <details className="bg-white rounded-xl border border-gray-200 p-6 group">
        <summary className="font-semibold sm:text-lg text-base text-gray-900 cursor-pointer list-none flex items-center justify-between">
          Você trabalha com móveis planejados, fabricação e instalações elétricas?
          <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </summary>
        <div className="mt-4 text-gray-700 leading-relaxed">
          <p>Sim! Além de trabalhar com <strong>móveis planejados e modulados</strong>, também ofereço serviços de <strong>fabricação de móveis sob medida</strong>, <strong>marcenaria personalizada</strong>, e <strong>instalações elétricas</strong> como TV na parede, ventiladores de teto, fechaduras elétricas e chuveiros. Tenho experiência completa para atender todas as necessidades do seu ambiente.</p>
        </div>
      </details>

      <details className="bg-white rounded-xl border border-gray-200 p-6 group">
        <summary className="font-semibold sm:text-lg text-base text-gray-900 cursor-pointer list-none flex items-center justify-between">
          Qual é o tempo médio para montagem de móveis?
          <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </summary>
        <div className="mt-4 text-gray-700 leading-relaxed">
          <p>O tempo varia de acordo com o tipo e quantidade de móveis. Montagens simples podem ser concluídas em algumas horas, enquanto projetos maiores podem levar um ou mais dias. Sempre priorizo a qualidade e busco entregar no menor tempo possível sem comprometer o resultado final.</p>
        </div>
      </details>

      <details className="bg-white rounded-xl border border-gray-200 p-6 group">
        <summary className="font-semibold sm:text-lg text-base text-gray-900 cursor-pointer list-none flex items-center justify-between">
          Você faz conserto de móveis danificados?
          <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </summary>
        <div className="mt-4 text-gray-700 leading-relaxed">
          <p>Sim! Realizo <strong>conserto e reparos de móveis</strong> danificados, incluindo substituição de peças, ajustes estruturais, correção de problemas de montagem e manutenção preventiva. Com 25 anos de experiência, consigo resolver diversos tipos de problemas em móveis planejados, modulados e convencionais.</p>
        </div>
      </details>
    </div>
  </div>
);

const About = () => {
  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const url = 'https://api.whatsapp.com/send?phone=557999270962&text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20montagem%20de%20m%C3%B3veis%20com%20Vin%C3%ADcius%20Montagem!';
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion(url);
    } else {
      window.location.href = url;
    }
  };

  return (
  <div id="sobre" className="relative min-h-screen overflow-hidden bg-white">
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
      <div className="relative z-40 flex items-center justify-center min-h-screen pt-16 px-4 sm:px-6 pb-8 lg:px-8">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">


            {/* Left Column - Content - Hero Style */}
            <div className="text-center lg:text-left space-y-8 lg:space-y-10 order-2 lg:order-1">

              {/* Mobile Image - Shows only on mobile - Hero Style */}
              <div className="lg:hidden block mb-8">
                <div className="relative">
                  {/* Simple Photo Card - Hero Style */}
                  <div className="bg-white/80 backdrop-blur-sm border-2 border-gray-200 hover:border-primary-500 rounded-2xl overflow-hidden transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
                    <div className="relative">
                      <img
                        src="/sobre-nos.jpeg"
                        alt="Vinícius Montagem - Especialista em Montagem de Móveis"
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Title - Hero Style Typography */}
              <div className="mb-6 space-y-2">
                <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.85] tracking-tighter">
                  <span className="block text-gray-900 mb-2">SOBRE</span>
                  <span className="block text-gray-900 mt-2">VINÍCIUS</span>
                </h2>
              </div>

              {/* Location Badge */}
              <div className="flex items-center justify-center lg:justify-start">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 backdrop-blur-sm border border-primary-500/50 rounded-full">
                  <svg className="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-sm font-bold text-gray-900 tracking-wide">Aracaju-SE e Região</span>
                </div>
              </div>

              {/* Description */}
              <div className="max-w-2xl space-y-4">
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                  Atuo há <span className="text-gray-900 font-bold">25 anos</span> oferecendo serviços completos de <span className="text-gray-900 font-bold">montagem, instalação, fabricação e marcenaria</span>. Minha maior satisfação é solucionar as necessidades dos meus clientes com agilidade e qualidade.
                </p>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                  Seja na montagem de móveis, fabricação sob medida, instalações elétricas (TV, ventiladores, fechaduras, chuveiros) ou conserto e reparos, minha prioridade é sempre oferecer um <span className="text-gray-900 font-bold">trabalho impecável</span>, de maneira descomplicada.
                </p>
              </div>

              {/* CTA Button - Hero Style */}
              <div className="mb-8">
                <Link 
                  href="https://api.whatsapp.com/send?phone=557999270962&text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20montagem%20de%20m%C3%B3veis%20com%20Vin%C3%ADcius%20Montagem!"
                  onClick={handleWhatsAppClick}
                >
                  <div className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-600 text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-black text-sm sm:text-base md:text-lg shadow-2xl shadow-primary-500/40 hover:shadow-primary-500/60 transition-all duration-300 hover:scale-105 cursor-pointer group">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M 12.011719 2 C 6.5057187 2 2.0234844 6.478375 2.0214844 11.984375 C 2.0204844 13.744375 2.4814687 15.462563 3.3554688 16.976562 L 2 22 L 7.2324219 20.763672 C 8.6914219 21.559672 10.333859 21.977516 12.005859 21.978516 L 12.009766 21.978516 C 17.514766 21.978516 21.995047 17.499141 21.998047 11.994141 C 22.000047 9.3251406 20.962172 6.8157344 19.076172 4.9277344 C 17.190172 3.0407344 14.683719 2.001 12.011719 2 z M 12.009766 4 C 14.145766 4.001 16.153109 4.8337969 17.662109 6.3417969 C 19.171109 7.8517969 20.000047 9.8581875 19.998047 11.992188 C 19.996047 16.396187 16.413812 19.978516 12.007812 19.978516 C 10.674812 19.977516 9.3544062 19.642812 8.1914062 19.007812 L 7.5175781 18.640625 L 6.7734375 18.816406 L 4.8046875 19.28125 L 5.2851562 17.496094 L 5.5019531 16.695312 L 5.0878906 15.976562 C 4.3898906 14.768562 4.0204844 13.387375 4.0214844 11.984375 C 4.0234844 7.582375 7.6067656 4 12.009766 4 z M 8.4765625 7.375 C 8.3095625 7.375 8.0395469 7.4375 7.8105469 7.6875 C 7.5815469 7.9365 6.9355469 8.5395781 6.9355469 9.7675781 C 6.9355469 10.995578 7.8300781 12.182609 7.9550781 12.349609 C 8.0790781 12.515609 9.68175 15.115234 12.21875 16.115234 C 14.32675 16.946234 14.754891 16.782234 15.212891 16.740234 C 15.670891 16.699234 16.690438 16.137687 16.898438 15.554688 C 17.106437 14.971687 17.106922 14.470187 17.044922 14.367188 C 16.982922 14.263188 16.816406 14.201172 16.566406 14.076172 C 16.317406 13.951172 15.090328 13.348625 14.861328 13.265625 C 14.632328 13.182625 14.464828 13.140625 14.298828 13.390625 C 14.132828 13.640625 13.655766 14.201187 13.509766 14.367188 C 13.363766 14.534188 13.21875 14.556641 12.96875 14.431641 C 12.71875 14.305641 11.914938 14.041406 10.960938 13.191406 C 10.218937 12.530406 9.7182656 11.714844 9.5722656 11.464844 C 9.4272656 11.215844 9.5585938 11.079078 9.6835938 10.955078 C 9.7955938 10.843078 9.9316406 10.663578 10.056641 10.517578 C 10.180641 10.371578 10.223641 10.267562 10.306641 10.101562 C 10.389641 9.9355625 10.347156 9.7890625 10.285156 9.6640625 C 10.223156 9.5390625 9.737625 8.3065 9.515625 7.8125 C 9.328625 7.3975 9.131125 7.3878594 8.953125 7.3808594 C 8.808125 7.3748594 8.6425625 7.375 8.4765625 7.375 z"/>
                    </svg>
                    <span>SOLICITAR ORÇAMENTO</span>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </Link>
              </div>
            </div>

            {/* Right Column - Photo - Hero Style */}
            <div className="relative hidden lg:block order-1 lg:order-2">
              <div className="relative">
                {/* Photo Card - Hero Style */}
                <div className="bg-white/80 backdrop-blur-sm border-2 border-gray-200 hover:border-primary-500 rounded-2xl overflow-hidden transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
                  <div className="relative">
                    <img
                      src="/sobre-nos.jpeg"
                      alt="Vinícius - Especialista em montagem de móveis residenciais e corporativos em Aracaju-SE"
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <FAQSection />
    </Section>
  </div>
  );
};

export { About };
