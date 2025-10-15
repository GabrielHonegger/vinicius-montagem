import { Section } from '../layout/Section';

const Tools = () => (
  <div id="ferramentas" className="relative min-h-screen overflow-hidden">
    {/* Modern Dark Background - Same as Hero */}
    <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      {/* Animated Geometric Shapes */}
      <div className="absolute inset-0">
        {/* Large angular shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 transform rotate-12 translate-x-24 -translate-y-24"></div>
        <div className="absolute top-20 left-0 w-80 h-80 bg-gradient-to-br from-purple-400/8 to-pink-500/8 transform -rotate-6 -translate-x-16"></div>
        <div className="absolute bottom-0 right-20 w-72 h-72 bg-gradient-to-br from-emerald-400/10 to-teal-500/10 transform rotate-45 translate-y-16"></div>

        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-purple-400 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-emerald-400 rounded-full animate-pulse delay-2000"></div>

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid-tools" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-tools)" />
          </svg>
        </div>
      </div>
    </div>

    <Section>
      <div className="relative z-40 flex items-center justify-center min-h-screen pt-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto w-full">

          {/* Modern Header Section */}
          <div className="text-center mb-16">
            {/* Modern Status Badge */}
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 text-cyan-300 backdrop-blur-sm mb-8">
              <div className="w-3 h-3 bg-cyan-400 rounded-full mr-3 animate-pulse"></div>
              <span className="font-bold text-sm">Equipamentos Profissionais</span>
            </div>

            {/* Modern Main Title */}
            <div className="space-y-6 mb-12">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight">
                <span className="block text-white mb-4">
                  FERRAMENTAS DE
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
                  TRABALHO PROFISSIONAL
                </span>
              </h2>

              <div className="inline-flex items-center px-6 py-2 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full">
                <span className="text-white font-bold text-sm">Precisão, Segurança e Acabamento Superior</span>
              </div>

              <p className="text-xl lg:text-2xl text-white leading-relaxed max-w-4xl mx-auto">
                Equipamentos de <span className="text-cyan-400 font-semibold">última geração</span> garantem manutenção
                <span className="text-purple-400 font-semibold"> rápida, precisa</span> e com
                <span className="text-emerald-400 font-semibold"> acabamento profissional</span> impecável
              </p>
            </div>
          </div>

          {/* Modern Tools Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-10 mb-16">
            {[
              {
                label: 'Parafusadeira',
                iconBg: 'from-emerald-500 to-green-500',
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7l-3 3-3-3 3-3 3 3z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v10"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17h6"/>
                  </svg>
                )
              },
              {
                label: 'Martelo',
                iconBg: 'from-orange-500 to-orange-600',
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <rect x="8" y="2" width="8" height="4" rx="1"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v16"/>
                  </svg>
                )
              },
              {
                label: 'Serra Tico-Tico',
                iconBg: 'from-purple-500 to-indigo-500',
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 2m0 0l-2-2m2 2v8m4-8v8m4-8v8M4 6h16l-2 8H6l-2-8z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2v2m0 0v2"/>
                  </svg>
                )
              },
              {
                label: 'Nível a Laser',
                iconBg: 'from-cyan-500 to-blue-500',
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2v20M2 12h20"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 8l8 8M16 8l-8 8"/>
                  </svg>
                )
              },
              {
                label: 'Serra Circular',
                iconBg: 'from-pink-500 to-rose-500',
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <circle cx="12" cy="12" r="10" strokeWidth={2}/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12"/>
                  </svg>
                )
              }
            ].map((tool) => (
              <div key={tool.label} className="group relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-xl transform hover:-translate-y-3 transition-all duration-500 hover:shadow-2xl overflow-hidden text-center">

                {/* Tool Icon */}
                <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${tool.iconBg} flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300 group-hover:shadow-xl`}>
                  <div className="text-white transform group-hover:rotate-6 transition-transform duration-300">
                    {tool.icon}
                  </div>
                </div>

                {/* Tool Name */}
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">
                  {tool.label}
                </h3>

                {/* Modern Hover Effects */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 to-blue-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
                <div className="pointer-events-none absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-cyan-400/30 transition-all duration-300" />

                {/* Floating Accent Elements */}
                <div className="absolute -top-3 -right-3 w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full opacity-0 group-hover:opacity-60 transition-opacity duration-300 animate-pulse"></div>
              </div>
            ))}
          </div>

          {/* Modern Additional Info Section */}
          <div className="relative">
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-3xl px-8 py-10 lg:p-16 text-center shadow-2xl border border-cyan-400/20 relative overflow-hidden">

              {/* Modern Background Elements */}
              <div className="absolute inset-0">
                <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-gradient-to-r from-purple-400/10 to-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-r from-emerald-400/10 to-teal-500/10 rounded-full blur-2xl animate-pulse delay-2000"></div>
              </div>

              <div className="relative z-10">
                <h3 className="text-xl sm:text-4xl lg:text-5xl font-black text-white mb-6 lg:mb-8">
                  <span className="block mb-2">TECNOLOGIA DE PONTA</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
                    PARA RESULTADOS PERFEITOS
                  </span>
                </h3>

                <p className="text-lg lg:text-xl text-white mb-8 max-w-4xl mx-auto">
                  Cada ferramenta é <span className="text-cyan-400 font-semibold">cuidadosamente selecionada</span> para garantir
                  <span className="text-purple-400 font-semibold"> máxima eficiência</span> e
                  <span className="text-emerald-400 font-semibold"> qualidade superior</span> em todos os serviços de manutenção
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Precisão</h4>
                    <p className="text-gray-100 text-sm">Medidas exatas e alinhamento perfeito</p>
                  </div>

                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                      </svg>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Segurança</h4>
                    <p className="text-gray-100 text-sm">Equipamentos certificados e seguros</p>
                  </div>

                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a4 4 0 004-4V5z"/>
                      </svg>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Qualidade</h4>
                    <p className="text-gray-100 text-sm">Acabamento profissional em todos os trabalhos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  </div>
);

export { Tools };



