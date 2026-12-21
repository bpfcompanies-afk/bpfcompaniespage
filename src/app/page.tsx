import StoryHero from "../components/home/StoryHero";
import Paths from "../components/home/Paths";
import ContactSection from "../components/home/ContactSection";

// Pasos siguientes (fase 4): Servicios, "Lo que no podemos mostrarte", Proceso.
export default function Home() {
  return (
    <main>
      <StoryHero />
      <Paths />
      <ContactSection />
    </main>
  );
}
