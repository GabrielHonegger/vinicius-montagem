import Link from 'next/link';

import { NavbarTwoColumns } from '../navigation/NavbarTwoColumns';
import { Logo } from './Logo';

const Hero = () => {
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
  <div className="relative min-h-screen overflow-hidden bg-gray-900">
    {/* Animated Background */}
    <div className="absolute inset-0">
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
      }}></div>
      
      {/* Gradient Orbs */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-primary-500 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-primary-500 rounded-full blur-[100px] opacity-10"></div>
      
      {/* Geometric Shapes */}
      <div className="absolute top-1/4 left-10 w-24 h-24 border-4 border-primary-500/30 rounded-lg rotate-12"></div>
      <div className="absolute bottom-1/3 right-20 w-32 h-32 border-4 border-white/10 rounded-full"></div>
      <div className="absolute top-2/3 left-1/4 w-16 h-16 bg-primary-500/20 rounded-lg rotate-45"></div>
    </div>

    {/* Navigation */}
    <div className="relative z-50">
      <NavbarTwoColumns logo={<Logo xl />}>
        <li>
          <Link href="#projetos" className="text-gray-900 hover:text-primary-500 font-semibold px-4 py-2 transition-colors duration-300 rounded-lg hover:bg-gray-50">
            Serviços
          </Link>
        </li>
        <li>
          <Link href="#projetos-gallery" className="text-gray-900 hover:text-primary-500 font-semibold px-4 py-2 transition-colors duration-300 rounded-lg hover:bg-gray-50">
            Galeria
          </Link>
        </li>
        <li>
          <Link href="#videos-servicos" className="text-gray-900 hover:text-primary-500 font-semibold px-4 py-2 transition-colors duration-300 rounded-lg hover:bg-gray-50">
            Vídeos
          </Link>
        </li>
        <li>
          <Link href="#sobre" className="text-gray-900 hover:text-primary-500 font-semibold px-4 py-2 transition-colors duration-300 rounded-lg hover:bg-gray-50">
            Sobre
          </Link>
        </li>
        <li>
          <Link href="#faq" className="text-gray-900 hover:text-primary-500 font-semibold px-4 py-2 transition-colors duration-300 rounded-lg hover:bg-gray-50">
            FAQ
          </Link>
        </li>
        <li>
          <Link
            href="https://www.instagram.com/viniciusmoveis._/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 hover:text-primary-500 block sm:hidden px-4 transition-colors duration-300"
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span className='block sm:hidden'>Instagram</span>
            </span>
          </Link>
        </li>
        <li>
          <Link
            href="https://api.whatsapp.com/send?phone=557999270962&text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20montagem%20de%20m%C3%B3veis%20com%20Vin%C3%ADcius%20Montagem!"
            className="bg-primary-500 hover:bg-primary-600 text-gray-900 px-5 py-2.5 rounded-lg font-bold transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/30 navbar-whatsapp"
            onClick={handleWhatsAppClick}
          >
            <span className="flex items-center gap-2 text-base">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M 12.011719 2 C 6.5057187 2 2.0234844 6.478375 2.0214844 11.984375 C 2.0204844 13.744375 2.4814687 15.462563 3.3554688 16.976562 L 2 22 L 7.2324219 20.763672 C 8.6914219 21.559672 10.333859 21.977516 12.005859 21.978516 L 12.009766 21.978516 C 17.514766 21.978516 21.995047 17.499141 21.998047 11.994141 C 22.000047 9.3251406 20.962172 6.8157344 19.076172 4.9277344 C 17.190172 3.0407344 14.683719 2.001 12.011719 2 z M 12.009766 4 C 14.145766 4.001 16.153109 4.8337969 17.662109 6.3417969 C 19.171109 7.8517969 20.000047 9.8581875 19.998047 11.992188 C 19.996047 16.396187 16.413812 19.978516 12.007812 19.978516 C 10.674812 19.977516 9.3544062 19.642812 8.1914062 19.007812 L 7.5175781 18.640625 L 6.7734375 18.816406 L 4.8046875 19.28125 L 5.2851562 17.496094 L 5.5019531 16.695312 L 5.0878906 15.976562 C 4.3898906 14.768562 4.0204844 13.387375 4.0214844 11.984375 C 4.0234844 7.582375 7.6067656 4 12.009766 4 z M 8.4765625 7.375 C 8.3095625 7.375 8.0395469 7.4375 7.8105469 7.6875 C 7.5815469 7.9365 6.9355469 8.5395781 6.9355469 9.7675781 C 6.9355469 10.995578 7.8300781 12.182609 7.9550781 12.349609 C 8.0790781 12.515609 9.68175 15.115234 12.21875 16.115234 C 14.32675 16.946234 14.754891 16.782234 15.212891 16.740234 C 15.670891 16.699234 16.690438 16.137687 16.898438 15.554688 C 17.106437 14.971687 17.106922 14.470187 17.044922 14.367188 C 16.982922 14.263188 16.816406 14.201172 16.566406 14.076172 C 16.317406 13.951172 15.090328 13.348625 14.861328 13.265625 C 14.632328 13.182625 14.464828 13.140625 14.298828 13.390625 C 14.132828 13.640625 13.655766 14.201187 13.509766 14.367188 C 13.363766 14.534188 13.21875 14.556641 12.96875 14.431641 C 12.71875 14.305641 11.914938 14.041406 10.960938 13.191406 C 10.218937 12.530406 9.7182656 11.714844 9.5722656 11.464844 C 9.4272656 11.215844 9.5585938 11.079078 9.6835938 10.955078 C 9.7955938 10.843078 9.9316406 10.663578 10.056641 10.517578 C 10.180641 10.371578 10.223641 10.267562 10.306641 10.101562 C 10.389641 9.9355625 10.347156 9.7890625 10.285156 9.6640625 C 10.223156 9.5390625 9.737625 8.3065 9.515625 7.8125 C 9.328625 7.3975 9.131125 7.3878594 8.953125 7.3808594 C 8.808125 7.3748594 8.6425625 7.375 8.4765625 7.375 z"/>
              </svg>
              WhatsApp
            </span>
          </Link>
        </li>

        <li>
          <Link
            href="https://www.instagram.com/viniciusmoveis._/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 hover:text-primary-500 ml-2 hidden sm:block transition-colors duration-300 navbar-instagram"
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </span>
          </Link>
        </li>
      </NavbarTwoColumns>
    </div>

    {/* Hero Content - Centered Modern Layout */}
    <div className="relative z-40 flex items-center justify-center px-4 sm:px-6 lg:px-8 sm:pt-32 pt-28 pb-8">
      <div className="max-w-5xl mx-auto w-full text-center">
        
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 backdrop-blur-sm border border-primary-500/50 rounded-full mb-6">
          <svg className="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
            <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"/>
          </svg>
          <span className="text-sm font-bold text-white tracking-wide">Aracaju-SE e Região</span>
        </div>

        {/* Main Title - Stacked and Centered */}
        <div className="mb-6 space-y-2">
          
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.85] tracking-tighter">
            <span className="block text-white mb-2">MONTAGEM</span>
            <span className="block text-primary-500 text-5xl sm:text-7xl md:text-8xl lg:text-9xl">&</span>
            <span className="block text-white mt-2">INSTALAÇÃO</span>
          </h1>

          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary-500"></div>
            <span className="text-primary-500 font-black text-sm sm:text-base tracking-widest">PROFISSIONAL</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary-500"></div>
          </div>

          <div className="pt-4">
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-300">
              por <span className="text-primary-500">Vinícius Montagem</span>
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="max-w-2xl mx-auto mb-8">
          <p className="text-sm sm:text-base md:text-lg text-gray-400 leading-relaxed">
            Especialista em <span className="text-white font-bold">montagem, desmontagem, consertos e manutenção</span> com <span className="text-primary-500 font-bold">25 anos de experiência</span>
          </p>
        </div>

        {/* CTA Button */}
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

        {/* Services Grid - Horizontal Compact */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
          {/* Service 1 */}
          <div className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 hover:border-primary-500/50 rounded-xl p-3 sm:p-5 transition-all duration-500 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-primary-500/0 group-hover:from-primary-500/5 group-hover:to-primary-500/10 rounded-xl transition-all duration-500"></div>
            <div className="relative">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-500/10 group-hover:bg-primary-500 rounded-xl flex items-center justify-center mb-2 sm:mb-3 mx-auto transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-primary-500 group-hover:text-gray-900 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </div>
              <h3 className="font-black text-white text-xs sm:text-sm mb-1">Montagem</h3>
              <p className="text-gray-400 text-xs leading-snug">Móveis residenciais e corporativos</p>
            </div>
          </div>

          {/* Service 2 */}
          <div className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 hover:border-primary-500/50 rounded-xl p-3 sm:p-5 transition-all duration-500 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-primary-500/0 group-hover:from-primary-500/5 group-hover:to-primary-500/10 rounded-xl transition-all duration-500"></div>
            <div className="relative">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-500/10 group-hover:bg-primary-500 rounded-xl flex items-center justify-center mb-2 sm:mb-3 mx-auto transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-primary-500 group-hover:text-gray-900 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
              </div>
              <h3 className="font-black text-white text-xs sm:text-sm mb-1">Desmontagem</h3>
              <p className="text-gray-400 text-xs leading-snug">Para mudanças e reformas</p>
            </div>
          </div>

          {/* Service 3 */}
          <div className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 hover:border-primary-500/50 rounded-xl p-3 sm:p-5 transition-all duration-500 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-primary-500/0 group-hover:from-primary-500/5 group-hover:to-primary-500/10 rounded-xl transition-all duration-500"></div>
            <div className="relative">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-500/10 group-hover:bg-primary-500 rounded-xl flex items-center justify-center mb-2 sm:mb-3 mx-auto transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-primary-500 group-hover:text-gray-900 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"/>
                </svg>
              </div>
              <h3 className="font-black text-white text-xs sm:text-sm mb-1">Consertos</h3>
              <p className="text-gray-400 text-xs leading-snug">Reparos profissionais</p>
            </div>
          </div>

          {/* Service 4 */}
          <div className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 hover:border-primary-500/50 rounded-xl p-3 sm:p-5 transition-all duration-500 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-primary-500/0 group-hover:from-primary-500/5 group-hover:to-primary-500/10 rounded-xl transition-all duration-500"></div>
            <div className="relative">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-500/10 group-hover:bg-primary-500 rounded-xl flex items-center justify-center mb-2 sm:mb-3 mx-auto transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-primary-500 group-hover:text-gray-900 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/>
                </svg>
              </div>
              <h3 className="font-black text-white text-xs sm:text-sm mb-1">Manutenção</h3>
              <p className="text-gray-400 text-xs leading-snug">Preventiva e corretiva</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
};

export { Hero };

