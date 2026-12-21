import StoryHero from "../components/home/StoryHero";
import Paths from "../components/home/Paths";
import ServicesList from "../components/home/ServicesList";
import Redacted from "../components/home/Redacted";
import Process from "../components/Process";
import ContactSection from "../components/home/ContactSection";

export default function Home() {
  return (
    <main>
      <StoryHero />
      <Paths />
      <ServicesList />
      <Redacted />
      <Process />
      <ContactSection />
    </main>
  );
}
