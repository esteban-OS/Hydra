import { ChevronDown } from "lucide-react";
import Particles from "@/Backgrounds/Particles/Particles";
import CardNav from "./CardNav/CardNav";
import Hydrapng from "../assets/Hydra.png";

const Hero = () => {
  // Función para scroll suave
  const scrollTo = (id: string) => {
    const section = document.getElementById(id.toLowerCase());
    section?.scrollIntoView({ behavior: "smooth" });
  };

  const items = [
    {
      label: "Challenge",
      bgColor: "#0D0716",
      textColor: "#fff",
      links: [{ label: "Challenge", ariaLabel: "Go to Challenge", href: "#challenge" }]
    },
    {
      label: "Research",
      bgColor: "#170D27",
      textColor: "#fff",
      links: [{ label: "Research", ariaLabel: "Go to Research", href: "#research" }]
    },
    {
      label: "Simulator",
      bgColor: "#271E37",
      textColor: "#fff",
      links: [{ label: "Simulator", ariaLabel: "Go to Simulator", href: "#simulator" }]
    },
    {
      label: "Team",
      bgColor: "#0D0716",
      textColor: "#fff",
      links: [{ label: "Team", ariaLabel: "Go to Team", href: "#team" }]
    },
    {
      label: "Impact",
      bgColor: "#170D27",
      textColor: "#fff",
      links: [{ label: "Impact", ariaLabel: "Go to Impact", href: "#impact" }]
    },
    {
      label: "Quiz",
      bgColor: "#271E37",
      textColor: "#fff",
      links: [{ label: "Quiz", ariaLabel: "Go to Quiz", href: "#quiz" }]
    },
    {
      label: "Fotos",
      bgColor: "#0D0716",
      textColor: "#fff",
      links: [{ label: "Fotos", ariaLabel: "Go to Fotos", href: "#fotos" }]
    },
    {
      label: "Contact",
      bgColor: "#170D27",
      textColor: "#fff",
      links: [{ label: "Contact", ariaLabel: "Go to Contact", href: "#contact" }]
    },
    {
      label: "Footer",
      bgColor: "#271E37",
      textColor: "#fff",
      links: [{ label: "Footer", ariaLabel: "Go to Footer", href: "#footer" }]
    }
  ];

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-muted/20 to-background">
      {/* Fondo con partículas */}
      <div className="absolute inset-0 -z-10">
        <div style={{ width: "100%", height: "600px", position: "relative" }}>
          <Particles
            particleColors={["#ffffff", "#ffffff"]}
            particleCount={200}
            particleSpread={10}
            speed={0.1}
            particleBaseSize={100}
            moveParticlesOnHover={true}
            alphaParticles={false}
            disableRotation={false}
          />
        </div>
      </div>

      {/* Menú principal con CardNav */}
      <div className="absolute top-0 left-0 w-full z-30 flex justify-between items-center px-6">
        <CardNav
          logo={Hydrapng}
          logoAlt="Hydra Logo"
          items={items}
          baseColor="#fff"
          menuColor="#000"
          buttonBgColor="#111"
          buttonTextColor="#fff"
          ease="power3.out"
          onCTA={() => scrollTo("challenge")} // Botón Get Started funcional
        />
      </div>

      {/* Logos a la derecha */}
      <div className="absolute top-6 right-6 flex gap-4 z-20">
        <a
          href="https://www.spaceappschallenge.org/2025/find-a-team/hydra6"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/src/assets/Hydra.png"
            alt="Hydra"
            className="h-20 w-20 rounded-full object-cover border-2 border-white shadow-md bg-white"
          />
        </a>
        <a href="https://www.nasa.gov" target="_blank" rel="noopener noreferrer">
          <img
            src="/src/assets/LogoNASA.png"
            alt="NASA"
            className="h-20 w-20 rounded-full object-cover border-2 border-white shadow-md bg-white"
          />
        </a>
        <a
          href="https://www.spaceappschallenge.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/src/assets/NasaSPAClogo.webp"
            alt="NASA Space Apps"
            className="h-20 w-20 rounded-full object-cover border-2 border-white shadow-md bg-white"
          />
        </a>
      </div>

      {/* Contenido del Hero */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-32 animate-fade-in">
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-glow-pulse md:text-8xl font-display tracking-wider">
          IMPACT DYNAMICS
        </h1>

        <p className="text-xl md:text-3xl mb-4 text-muted-foreground font-light">
          ¿Cómo crees que sería el impacto de un METEORITO en nuestro planeta?
        </p>

        <p className="text-lg md:text-xl mb-12 text-foreground/80">
          Explora cómo un asteroide puede cambiarlo todo
        </p>
      </div>

      {/* Flecha abajo para scroll */}
      <button
        onClick={() => scrollTo("challenge")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="w-8 h-8 text-primary" />
      </button>
    </section>
  );
};

export default Hero;
