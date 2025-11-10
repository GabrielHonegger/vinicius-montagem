import { Section } from '../layout/Section';

const ProjectsGallery = () => (
  <div id="projetos-gallery" className="relative min-h-screen overflow-hidden bg-white">
    {/* Animated Background - Hero Style */}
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
      <div className="absolute top-1/4 left-10 w-24 h-24 border-4 border-primary-500/20 rounded-lg rotate-12"></div>
      <div className="absolute bottom-1/3 right-20 w-32 h-32 border-4 border-gray-200 rounded-full"></div>
      <div className="absolute top-2/3 left-1/4 w-16 h-16 bg-primary-500/10 rounded-lg rotate-45"></div>
    </div>

    <Section>
      <div className="relative z-40 flex items-center justify-center min-h-screen pt-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto w-full">

          {/* Header Section - Hero Style */}
          <div className="text-center sm:mb-16 mb-8">

            {/* Main Title - Hero Style Typography */}
            <div className="mb-6 space-y-2">
              <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.85] tracking-tighter">
                <span className="block text-gray-900 mb-2">GALERIA DE</span>
                <span className="block text-gray-900 mt-2">SERVIÇOS</span>
              </h2>
            </div>
          </div>

          {/* Projects Gallery Grid - Hero Style */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mb-16">

            {/* Project 1 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project1.jpeg"
                  alt="Guarda-roupa casal premium - Projeto de montagem de móveis planejados realizado em Aracaju-SE"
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
                  src="/project2.jpeg"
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
                  src="/project3.jpeg"
                  alt="Escritório corporativo - Montagem de móveis corporativos em Aracaju"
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
                  src="/project5.jpeg"
                  alt="Sala de estar moderna - Montagem de móveis para sala de estar em Aracaju-SE"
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
                  src="/project6.jpeg"
                  alt="Closet master premium - Montagem de closet planejado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 7 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project7.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 9 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project9.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 10 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project10.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 13 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project13.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 14 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project14.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 15 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project15.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 16 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project16.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 17 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project17.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 18 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project18.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 20 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project20.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 21 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project21.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 22 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project22.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 24 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project24.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 26 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project26.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 27 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project27.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 28 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project28.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 29 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project29.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 30 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project30.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 31 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project31.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 40 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project40.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 41 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project41.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 42 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project42.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 43 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project43.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 44 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project44.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Hover Effects - Hero Style */}
              <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-primary-500/30 transition-all duration-300 rounded-2xl" />
            </div>

            {/* Project 45 */}
            <div className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                {/* Project Image */}
                <img
                  src="/project45.jpeg"
                  alt="Projeto de montagem de móveis - Serviço realizado em Aracaju-SE"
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
