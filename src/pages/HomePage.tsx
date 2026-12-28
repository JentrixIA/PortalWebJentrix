import { Seo } from "../components/ui/Seo";
import { Hero } from "../components/sections/Hero";
import { About } from "../components/sections/About";
import { Solutions } from "../components/sections/Solutions";
import { Services } from "../components/sections/Services";
import { WhatsAppAi } from "../components/sections/WhatsAppAi";
import { Process } from "../components/sections/Process";
import { WhyUs } from "../components/sections/WhyUs";
import { Faq } from "../components/sections/Faq";
import { Contact } from "../components/sections/Contact";

export function HomePage() {
  return (
    <>
      <Seo
        title="Software, Cloud e IA para tu negocio"
        description="Software empresarial, infraestructura Cloud (AWS), monitoreo e inteligencia artificial para pequeñas y medianas empresas."
      />
      <Hero />
      <About />
      <Solutions />
      <Services />
      <WhatsAppAi />
      <Process />
      <WhyUs />
      <Faq />
      <Contact />
    </>
  );
}
