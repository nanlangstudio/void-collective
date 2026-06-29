import Nav from '@/components/Nav';
import HeroCarousel from '@/components/HeroCarousel';
import WhoWeAre from '@/components/WhoWeAre';
import Exhibitions from '@/components/Exhibitions';
import Artists from '@/components/Artists';
import MediaSection from '@/components/MediaSection';
import Community from '@/components/Community';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        <HeroCarousel />
        <WhoWeAre />
        <Exhibitions />
        <Artists />
        <MediaSection />
        <Community />
      </main>
      <Footer />
    </>
  );
}
