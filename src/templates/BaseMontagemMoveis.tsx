import { CookieConsent } from '../components/CookieConsent';
import { WhatsAppFloat } from '../components/WhatsAppFloat';
import { Meta } from '../layout/Meta';
import { AboutMontagemMoveis } from './AboutMontagemMoveis';
import { BannerMontagemMoveis } from './BannerMontagemMoveis';
import { FAQMontagemMoveis } from './FAQMontagemMoveis';
import { Footer } from './Footer';
import { HeroMontagemMoveis } from './HeroMontagemMoveis';
import { ProjectsGallery } from './ProjectsGallery';
import { ServicosMontagemMoveis } from './ServicosMontagemMoveis';

const BaseMontagemMoveis = () => (
  <div className="text-gray-700 antialiased">
    <Meta 
      title="Montagem de Móveis em Aracaju | Vinícius Montagem - 25 Anos de Experiência" 
      description="Serviço profissional de montagem de móveis em Aracaju-SE. Montador experiente com 25 anos de prática. Montagem rápida de móveis planejados e modulados para residências e empresas. Orçamento grátis!"
    />
    <HeroMontagemMoveis />
    <div className="section-white">
      <ServicosMontagemMoveis />
    </div>
    <div className="section-white" id="galeria-montagem">
      <ProjectsGallery />
    </div>
    <div className="section-white">
      <AboutMontagemMoveis />
    </div>
    <div className="section-white">
      <FAQMontagemMoveis />
    </div>
    <div className="section-white">
      <BannerMontagemMoveis />
    </div>
    <Footer />
    <WhatsAppFloat />
    <CookieConsent />
  </div>
);

export { BaseMontagemMoveis };

