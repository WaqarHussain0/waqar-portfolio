import Contact from '@/components/feature/home/Contact';
import Education from '@/components/feature/home/Education';
import Experience from '@/components/feature/home/Experience';
import Hero from '@/components/feature/home/Hero';
import ProofStrip from '@/components/feature/home/ProofStrip';
import SelectedWork from '@/components/feature/home/SelectedWork';
import SideProject from '@/components/feature/home/SideProject';
import Stack from '@/components/feature/home/Stack';

const Page = () => (
  <>
    <Hero />
    <ProofStrip />
    <SelectedWork />
    <Experience />
    <Education />
    <Stack />
    <SideProject />
    <Contact />
  </>
);

export default Page;
