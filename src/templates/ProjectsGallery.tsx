import { Section } from '../layout/Section';

const ProjectsGallery = () => (
  <div id="projetos-gallery" className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-gray-50 to-primary-50">
    {/* Dynamic Background Elements */}
    <div className="absolute inset-0">
      {/* Large Diagonal Accent */}
      <div className="absolute -top-40 -right-40 w-[800px] h-[800px] bg-primary-500/10 rounded-full blur-3xl"></div>
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-gray-900/5 rounded-full blur-3xl -translate-x-1/3"></div>

      {/* Diagonal Lines Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `repeating-linear-gradient(45deg, #FA702F 0px, #FA702F 2px, transparent 2px, transparent 60px)`,
      }}></div>
    </div>

    <Section>
      <div className="relative z-40 flex items-center justify-center min-h-screen pt-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto w-full">

          {/* Header Section - Hero Style */}
          <div className="text-center mb-16">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full mb-8">
              <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-bold text-gray-900">Galeria de Projetos</span>
            </div>

            {/* Main Title - Same typography as Hero */}
            <div className="space-y-6 mb-12">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight">
                <span className="block text-gray-900 mb-4">
                  PROJETOS
                </span>
                <span className="block bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">
                  REALIZADOS
                </span>
              </h2>

              <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
                Conheça alguns dos <span className="font-bold text-gray-900">projetos realizados</span> por
                <span className="font-bold text-primary-600"> Vinícius Montagem</span> e veja a
                <span className="font-bold text-gray-900"> qualidade excepcional</span> do trabalho entregue
              </p>
            </div>
          </div>

          {/* Projects Gallery Grid - Hero Style */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mb-16">

            {/* Project 1 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project1.jpg"
                  alt="Guarda-roupa casal premium - Projeto de montagem de móveis planejados realizado em Ribeirão Preto-SP"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 2 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project2.jpg"
                  alt="Cozinha planejada completa - Montagem de cozinha planejada realizada por Vinícius Montagem"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 3 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project3.jpg"
                  alt="Escritório corporativo - Montagem de móveis corporativos em Ribeirão Preto"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 4 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project4.jpg"
                  alt="Dormitório infantil - Montagem de móveis infantis realizada em Ribeirão Preto-SP"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 5 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project5.jpg"
                  alt="Sala de estar moderna - Montagem de móveis para sala de estar em Ribeirão Preto-SP"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 6 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project6.png"
                  alt="Closet master premium - Montagem de closet planejado em Ribeirão Preto-SP"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

          </div>
        </div>
      </div>
    </Section>
  </div>
);

export { ProjectsGallery };
