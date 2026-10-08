import { CookieConsent } from '../components/CookieConsent';
import { WhatsAppFloat } from '../components/WhatsAppFloat';
import { Meta } from '../layout/Meta';
import { AboutMontadorMoveis } from './AboutMontadorMoveis';
import { BannerMontadorMoveis } from './BannerMontadorMoveis';
import { FAQMontadorMoveis } from './FAQMontadorMoveis';
import { Footer } from './Footer';
import { HeroMontadorMoveis } from './HeroMontadorMoveis';
import { ProjectsGallery } from './ProjectsGallery';
import { ServicosMontadorMoveis } from './ServicosMontadorMoveis';
import { VideoCarousel } from './VideoCarousel';

const BaseMontadorMoveis = () => (
  <div className="text-gray-700 antialiased">
    <Meta 
      title="Montador de Móveis em Aracaju | Vinícius Montador - 25 Anos de Experiência" 
      description="Montador de móveis profissional em Aracaju-SE. Montador de móveis experiente com 25 anos de prática. Montagem rápida de móveis planejados e modulados para residências e empresas. Orçamento grátis!"
    />
    <HeroMontadorMoveis />
    <div className="section-white">
      <ServicosMontadorMoveis />
    </div>
    <div className="section-white" id="galeria-montador">
      <ProjectsGallery />
    </div>
    <VideoCarousel />
    <div className="section-white">
      <AboutMontadorMoveis />
    </div>
    <div className="section-white">
      <FAQMontadorMoveis />
    </div>
    <div className="section-white">
      <BannerMontadorMoveis />
    </div>
    <Footer />
    <WhatsAppFloat />
    <CookieConsent />
  </div>
);

export { BaseMontadorMoveis };

