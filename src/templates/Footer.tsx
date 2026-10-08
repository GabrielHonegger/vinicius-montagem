import Link from 'next/link';

import { AgencyCredit } from '../components/AgencyCredit';
import { Section } from '../layout/Section';
import { Logo } from './Logo';

const Footer = () => {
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
  <footer className="relative px-2 overflow-hidden bg-white">
    {/* Animated Background - Hero Style */}
    <div className="absolute inset-0">
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(gray 1px, transparent 1px), linear-gradient(90deg, gray 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
      }}></div>
      
      {/* Geometric Shapes */}
      <div className="absolute top-1/4 right-10 w-24 h-24 border-4 border-primary-500/20 rounded-lg rotate-12"></div>
      <div className="absolute bottom-1/3 left-20 w-32 h-32 border-4 border-gray-200 rounded-full"></div>
      <div className="absolute top-2/3 right-1/4 w-16 h-16 bg-primary-500/10 rounded-lg rotate-45"></div>
    </div>

    <div className="relative z-10 text-gray-900">
      <Section>
        <div className="py-2">
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-16 md:mb-20">

            {/* Company Info - Enhanced */}
            <div className="md:col-span-2 lg:col-span-2 space-y-8">
              <div className="flex items-center gap-3">
                <Logo xl />
                <span className="sm:text-2xl text-xl font-bold text-gray-900 font-heading">
                  Vinícius Montagem
                </span>
              </div>

              <div className="space-y-6">
                <p className="text-gray-900 text-lg md:text-xl leading-relaxed max-w-lg">
                  <span className="font-bold text-gray-900">Vinícius Montagem</span> em Aracaju SE.
                  <br /><span className="font-bold text-gray-900">Especializado em montagem, desmontagem, consertos e manutenção de móveis</span> com 25 anos de experiência.
                </p>

                <p className="text-gray-700 text-base md:text-lg leading-relaxed max-w-lg">
                  Atendimento em:
                  <span className="font-bold text-gray-900"> Aracaju e região</span>. Oferecemos serviços completos de montagem e desmontagem de móveis residenciais e comerciais.
                </p>
              </div>

              {/* WhatsApp Button - Hero Style */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="https://api.whatsapp.com/send?phone=557999270962&text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20montagem%20de%20m%C3%B3veis%20com%20Vin%C3%ADcius%20Montagem!"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                >
                  <div className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-600 text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-black text-sm sm:text-base shadow-2xl shadow-primary-500/40 hover:shadow-primary-500/60 transition-all duration-300 hover:scale-105 cursor-pointer group">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M 12.011719 2 C 6.5057187 2 2.0234844 6.478375 2.0214844 11.984375 C 2.0204844 13.744375 2.4814687 15.462563 3.3554688 16.976562 L 2 22 L 7.2324219 20.763672 C 8.6914219 21.559672 10.333859 21.977516 12.005859 21.978516 L 12.009766 21.978516 C 17.514766 21.978516 21.995047 17.499141 21.998047 11.994141 C 22.000047 9.3251406 20.962172 6.8157344 19.076172 4.9277344 C 17.190172 3.0407344 14.683719 2.001 12.011719 2 z M 12.009766 4 C 14.145766 4.001 16.153109 4.8337969 17.662109 6.3417969 C 19.171109 7.8517969 20.000047 9.8581875 19.998047 11.992188 C 19.996047 16.396187 16.413812 19.978516 12.007812 19.978516 C 10.674812 19.977516 9.3544062 19.642812 8.1914062 19.007812 L 7.5175781 18.640625 L 6.7734375 18.816406 L 4.8046875 19.28125 L 5.2851562 17.496094 L 5.5019531 16.695312 L 5.0878906 15.976562 C 4.3898906 14.768562 4.0204844 13.387375 4.0214844 11.984375 C 4.0234844 7.582375 7.6067656 4 12.009766 4 z M 8.4765625 7.375 C 8.3095625 7.375 8.0395469 7.4375 7.8105469 7.6875 C 7.5815469 7.9365 6.9355469 8.5395781 6.9355469 9.7675781 C 6.9355469 10.995578 7.8300781 12.182609 7.9550781 12.349609 C 8.0790781 12.515609 9.68175 15.115234 12.21875 16.115234 C 14.32675 16.946234 14.754891 16.782234 15.212891 16.740234 C 15.670891 16.699234 16.690438 16.137687 16.898438 15.554688 C 17.106437 14.971687 17.106922 14.470187 17.044922 14.367188 C 16.982922 14.263188 16.816406 14.201172 16.566406 14.076172 C 16.317406 13.951172 15.090328 13.348625 14.861328 13.265625 C 14.632328 13.182625 14.464828 13.140625 14.298828 13.390625 C 14.132828 13.640625 13.655766 14.201187 13.509766 14.367188 C 13.363766 14.534188 13.21875 14.556641 12.96875 14.431641 C 12.71875 14.305641 11.914938 14.041406 10.960938 13.191406 C 10.218937 12.530406 9.7182656 11.714844 9.5722656 11.464844 C 9.4272656 11.215844 9.5585938 11.079078 9.6835938 10.955078 C 9.7955938 10.843078 9.9316406 10.663578 10.056641 10.517578 C 10.180641 10.371578 10.223641 10.267562 10.306641 10.101562 C 10.389641 9.9355625 10.347156 9.7890625 10.285156 9.6640625 C 10.223156 9.5390625 9.737625 8.3065 9.515625 7.8125 C 9.328625 7.3975 9.131125 7.3878594 8.953125 7.3808594 C 8.808125 7.3748594 8.6425625 7.375 8.4765625 7.375 z"/>
                    </svg>
                    <span>FALE NO WHATSAPP</span>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </Link>
              </div>
            </div>

            {/* Quick Links - Hero Style */}
            <div className="space-y-6">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                Navegação
              </h3>
              <ul className="space-y-4">
                {[
                  { href: "#projetos", label: "Serviços" },
                  { href: "#projetos-gallery", label: "Galeria" },
                  { href: "#videos-servicos", label: "Vídeos" },
                  { href: "#sobre", label: "Sobre" },
                  { href: "#contato", label: "Contato" }
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group hover:text-primary-500 text-gray-700 transition-all duration-300 flex items-center gap-3 text-base hover:translate-x-2"
                    >
                      <span className="w-2 h-2 rounded-full bg-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info - Hero Style */}
            <div className="space-y-6">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                Informações
              </h3>
              <div className="space-y-6">

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-900 font-bold text-lg">(79) 9927-0962</p>
                    <p className="text-gray-600 text-sm">WhatsApp</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-900 font-bold text-lg">Aracaju e Região</p>
                    <p className="text-gray-600 text-sm">Atendemos toda a região</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                  <div>
                    <Link
                      href="https://www.instagram.com/viniciusmoveis._/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group"
                    >
                      <p className="text-gray-900 font-bold text-lg group-hover:text-primary-500 transition-colors duration-300">Instagram</p>
                      <p className="text-gray-600 text-sm">@viniciusmoveis._</p>
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Bottom Section - Hero Style */}
          <div className="border-t border-gray-200 pt-8 md:pt-12">
            <div className="flex flex-col items-center gap-6">
              <div className="text-center">
                <p className="text-gray-600 text-base md:text-lg">
                  © {new Date().getFullYear()}
                  <span className="font-bold text-gray-900"> Vinícius Montagem</span> — registrado sob o CNPJ 36.889.740/0001-78, em nome de Marcos Vinicius dos Santos
                  <br />Aracaju SE • Todos os direitos reservados
                </p>
              </div>
              
              {/* Legal Links */}
              <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm">
                <Link
                  href="/termos-de-uso"
                  className="text-gray-600 hover:text-primary-500 transition-colors duration-300"
                >
                  Termos de Uso
                </Link>
                <span className="text-gray-300">•</span>
                <Link
                  href="/politica-de-privacidade"
                  className="text-gray-600 hover:text-primary-500 transition-colors duration-300"
                >
                  Política de Privacidade
                </Link>
              </div>

              {/* Agency Credit */}
              <AgencyCredit />
            </div>
          </div>
        </div>
      </Section>
    </div>
  </footer>
  );
};

export { Footer };
