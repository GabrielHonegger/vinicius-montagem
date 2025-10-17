import { Section } from '../layout/Section';

const FAQ = () => {
  return (
    <div id="faq" className="relative min-h-screen overflow-hidden bg-white">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(gray 1px, transparent 1px), linear-gradient(90deg, gray 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}></div>
        
        {/* Gradient Orbs */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-primary-500 rounded-full blur-[120px] opacity-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-primary-500 rounded-full blur-[100px] opacity-5"></div>
        
        {/* Geometric Shapes */}
        <div className="absolute top-1/4 left-10 w-24 h-24 border-4 border-primary-500/20 rounded-lg -rotate-12"></div>
        <div className="absolute bottom-1/3 right-20 w-32 h-32 border-4 border-gray-200 rounded-full"></div>
        <div className="absolute top-2/3 left-1/4 w-16 h-16 bg-primary-500/10 rounded-lg -rotate-45"></div>
      </div>

      <Section>
        <div className="relative z-40 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.85] tracking-tighter mb-6">
                <span className="block text-gray-900 mb-2">PERGUNTAS</span>
                <span className="block text-gray-900 mt-2">FREQUENTES</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Respostas para as dúvidas mais comuns sobre montagem, instalação, fabricação, marcenaria e reparos
              </p>
            </div>

            {/* FAQ Items */}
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
        </div>
      </Section>
    </div>
  );
};

export { FAQ };

