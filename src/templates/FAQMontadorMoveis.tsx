import Link from 'next/link';
import { useState } from 'react';

import { Section } from '../layout/Section';

const FAQMontadorMoveis = () => {
  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const url = 'https://api.whatsapp.com/send?phone=557998518735&text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20com%20o%20montador%20de%20m%C3%B3veis%20Vin%C3%ADcius!';
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion(url);
    } else {
      window.location.href = url;
    }
  };

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "Quanto custa contratar um montador de móveis?",
      answer: "O valor varia de acordo com o tipo, tamanho e complexidade dos móveis. Como montador de móveis em Aracaju, ofereço orçamentos gratuitos e personalizados. Entre em contato pelo WhatsApp."
    },
    {
      question: "Quanto tempo demora para o montador montar os móveis?",
      answer: "O tempo de montagem depende do tipo e quantidade de móveis. Geralmente, um guarda-roupa planejado leva de 4 a 8 horas. Trabalho com agilidade sem comprometer a qualidade."
    },
    {
      question: "O montador de móveis trabalha com quais marcas?",
      answer: "Trabalho com todas as marcas: Madesa, Móveis Bechara, Politorno, Itatiaia, Kappesberg, Casas Bahia, Magazine Luiza, e móveis planejados de qualquer fabricante."
    },
    {
      question: "O serviço do montador de móveis tem garantia?",
      answer: "Sim! Ofereço garantia no serviço de montagem. Se houver qualquer problema relacionado ao trabalho realizado, retorno para ajustar sem custo adicional."
    },
    {
      question: "O montador de móveis atende em apartamentos e casas?",
      answer: "Sim, como montador de móveis em Aracaju-SE, atendo residências (casas e apartamentos), escritórios, consultórios e empresas na região metropolitana."
    },
    {
      question: "Preciso fornecer as ferramentas para o montador?",
      answer: "Não! Levo todas as ferramentas profissionais necessárias para realizar a montagem dos seus móveis com qualidade e segurança."
    },
    {
      question: "O montador faz desmontagem e remontagem?",
      answer: "Sim! Ofereço serviço de desmontagem e remontagem para mudanças, com cuidado para preservar as peças e garantir nova montagem perfeita."
    },
    {
      question: "Como funciona o orçamento com o montador?",
      answer: "É muito simples! Entre em contato pelo WhatsApp, envie fotos ou informações dos móveis que precisa montar, e retorno rapidamente com um orçamento gratuito."
    },
    {
      question: "O montador monta móveis comprados pela internet?",
      answer: "Sim! Monto móveis comprados em qualquer loja, seja física ou online (Amazon, Mercado Livre, Shopee, etc.). Basta ter as peças e o manual de montagem."
    },
    {
      question: "O montador atende em finais de semana?",
      answer: "Atendo de segunda a sábado, das 8h às 20h. Entre em contato para agendar o melhor horário para você."
    }
  ];

  return (
    <div id="faq-montador" className="relative min-h-screen overflow-hidden bg-white">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(gray 1px, transparent 1px), linear-gradient(90deg, gray 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}></div>
        
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-primary-500 rounded-full blur-[120px] opacity-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-primary-500 rounded-full blur-[100px] opacity-5"></div>
        
        <div className="absolute top-1/4 left-10 w-24 h-24 border-4 border-primary-500/20 rounded-lg rotate-12"></div>
        <div className="absolute bottom-1/3 right-20 w-32 h-32 border-4 border-gray-200 rounded-full"></div>
        <div className="absolute top-2/3 left-1/4 w-16 h-16 bg-primary-500/10 rounded-lg rotate-45"></div>
      </div>

      <Section>
        <div className="relative z-40 flex items-center justify-center min-h-screen pt-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto w-full">

            {/* Header */}
            <div className="text-center mb-12">
              <div className="mb-6 space-y-2">
                <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.85] tracking-tighter">
                  <span className="block text-gray-900 mb-2">PERGUNTAS</span>
                  <span className="block text-gray-900 mt-2">FREQUENTES</span>
                </h2>
              </div>

              <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
                Tire suas dúvidas sobre montador de móveis. Se não encontrar sua resposta, <Link href="https://api.whatsapp.com/send?phone=557999270962" className="text-primary-500 font-bold hover:underline">fale comigo pelo WhatsApp</Link>!
              </p>
            </div>

            {/* FAQ Items */}
            <div className="space-y-4 mb-12">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className="bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary-500"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full text-left p-6 flex justify-between items-center gap-4 transition-colors duration-300"
                  >
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg pr-4">
                      {faq.question}
                    </h3>
                    <svg
                      className={`w-6 h-6 text-primary-500 flex-shrink-0 transition-transform duration-300 ${
                        openIndex === index ? 'transform rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openIndex === index ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    <div className="px-6 pb-6">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center">
              <p className="text-gray-600 mb-6 text-lg">
                Ainda tem dúvidas sobre montador de móveis?
              </p>
              <Link 
                href="https://api.whatsapp.com/send?phone=557998518735&text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20com%20o%20montador%20de%20m%C3%B3veis%20Vin%C3%ADcius!"
                onClick={handleWhatsAppClick}
              >
                <div className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-600 text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-black text-sm sm:text-base md:text-lg shadow-2xl shadow-primary-500/40 hover:shadow-primary-500/60 transition-all duration-300 hover:scale-105 cursor-pointer group">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M 12.011719 2 C 6.5057187 2 2.0234844 6.478375 2.0214844 11.984375 C 2.0204844 13.744375 2.4814687 15.462563 3.3554688 16.976562 L 2 22 L 7.2324219 20.763672 C 8.6914219 21.559672 10.333859 21.977516 12.005859 21.978516 L 12.009766 21.978516 C 17.514766 21.978516 21.995047 17.499141 21.998047 11.994141 C 22.000047 9.3251406 20.962172 6.8157344 19.076172 4.9277344 C 17.190172 3.0407344 14.683719 2.001 12.011719 2 z M 12.009766 4 C 14.145766 4.001 16.153109 4.8337969 17.662109 6.3417969 C 19.171109 7.8517969 20.000047 9.8581875 19.998047 11.992188 C 19.996047 16.396187 16.413812 19.978516 12.007812 19.978516 C 10.674812 19.977516 9.3544062 19.642812 8.1914062 19.007812 L 7.5175781 18.640625 L 6.7734375 18.816406 L 4.8046875 19.28125 L 5.2851562 17.496094 L 5.5019531 16.695312 L 5.0878906 15.976562 C 4.3898906 14.768562 4.0204844 13.387375 4.0214844 11.984375 C 4.0234844 7.582375 7.6067656 4 12.009766 4 z M 8.4765625 7.375 C 8.3095625 7.375 8.0395469 7.4375 7.8105469 7.6875 C 7.5815469 7.9365 6.9355469 8.5395781 6.9355469 9.7675781 C 6.9355469 10.995578 7.8300781 12.182609 7.9550781 12.349609 C 8.0790781 12.515609 9.68175 15.115234 12.21875 16.115234 C 14.32675 16.946234 14.754891 16.782234 15.212891 16.740234 C 15.670891 16.699234 16.690438 16.137687 16.898438 15.554688 C 17.106437 14.971687 17.106922 14.470187 17.044922 14.367188 C 16.982922 14.263188 16.816406 14.201172 16.566406 14.076172 C 16.317406 13.951172 15.090328 13.348625 14.861328 13.265625 C 14.632328 13.182625 14.464828 13.140625 14.298828 13.390625 C 14.132828 13.640625 13.655766 14.201187 13.509766 14.367188 C 13.363766 14.534188 13.21875 14.556641 12.96875 14.431641 C 12.71875 14.305641 11.914938 14.041406 10.960938 13.191406 C 10.218937 12.530406 9.7182656 11.714844 9.5722656 11.464844 C 9.4272656 11.215844 9.5585938 11.079078 9.6835938 10.955078 C 9.7955938 10.843078 9.9316406 10.663578 10.056641 10.517578 C 10.180641 10.371578 10.223641 10.267562 10.306641 10.101562 C 10.389641 9.9355625 10.347156 9.7890625 10.285156 9.6640625 C 10.223156 9.5390625 9.737625 8.3065 9.515625 7.8125 C 9.328625 7.3975 9.131125 7.3878594 8.953125 7.3808594 C 8.808125 7.3748594 8.6425625 7.375 8.4765625 7.375 z"/>
                  </svg>
                  <span>FALE COMIGO PELO WHATSAPP</span>
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export { FAQMontadorMoveis };

