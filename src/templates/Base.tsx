import { CookieConsent } from '../components/CookieConsent';
import { WhatsAppFloat } from '../components/WhatsAppFloat';
import { Meta } from '../layout/Meta';
import { AppConfig } from '../utils/AppConfig';
import { About } from './About';
import { Banner } from './Banner';
import { FAQ } from './FAQ';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { Projects } from './Projects';
import { ProjectsGallery } from './ProjectsGallery';
import { VideoCarousel } from './VideoCarousel';

const Base = () => (
  <div className="text-gray-700 antialiased">
    <Meta title={AppConfig.title} description={AppConfig.description} />
    <Hero />
    <div className="section-white">
      <Projects />
    </div>
    <div className="section-white">
      <ProjectsGallery />
    </div>
    <VideoCarousel />
    <div className="section-white">
      <About />
    </div>
    <div className="section-white">
      <FAQ />
    </div>
    <div className="section-white">
      <Banner />
    </div>
    <Footer />
    <WhatsAppFloat />
    <CookieConsent />
  </div>
);

export { Base };
