import Hero from "@/components/Hero";
import Challenge from "@/components/Challenge";
import Research from "@/components/Research";
import Simulator from "@/components/Simulator";
import Team from "@/components/Team";
import Impact from "@/components/Impact";
import Quiz from "@/components/Quiz";
import Fotos from "@/components/Fotos";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="scroll-smooth">
      <Hero />
      <Challenge />
      <Research />
      <Simulator />
      <Team />
      <Impact />
      <Quiz />
      <Fotos />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
