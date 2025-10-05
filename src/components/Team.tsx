import { Card } from "@/components/ui/card";
import Iridescence from "@/Backgrounds/Iridescence/Iridescence";
import ElectricBorder from "@/Animations/ElectricBorder/ElectricBorder";
import React from "react";

const Team = () => {
  const teamMembers = [
    {
      name: "Esteban Palacios",
      role: "Líder del equipo",
      description:
        "Coordina y dirige el proyecto, asegurando que cada fase avance con claridad y cohesión. Su visión estratégica y capacidad de liderazgo son esenciales para mantener al equipo unido y enfocado en los objetivos.",
      image: "/src/assets/Esteban.jpeg",
    },
    {
      name: "Carlos Sotelo",
      role: "Programador",
      description:
        "Responsable del desarrollo técnico del simulador en Unity. Con su habilidad para transformar ideas en soluciones digitales, Carlos fue pieza clave en la construcción del corazón del proyecto.",
      image: "/src/assets/Carlos.jpeg",
    },
    {
      name: "Diego Hermida",
      role: "Ilustrador",
      description:
        "Su creatividad gráfica aporta ilustraciones y elementos visuales que enriquecen la narrativa del proyecto, convirtiendo la ciencia en un lenguaje accesible y atractivo.",
      image: "/src/assets/Hermida.jpeg",
    },
    {
      name: "Paula Tavera",
      role: "Comunicadora",
      description:
        "Es la encargada de transmitir la esencia del proyecto de forma clara y efectiva. Organiza la información, gestiona la comunicación del equipo y asegura que el mensaje llegue a cada público.",
      image: "/src/assets/Paula.jpeg",
    },
    {
      name: "Vanessa Bautista",
      role: "Investigadora",
      description:
        "Su análisis profundo y búsqueda constante de fuentes confiables garantizan la base científica del proyecto. Gracias a su trabajo, cada decisión está sustentada en datos sólidos.",
      image: "/src/assets/Vanessa.jpeg",
    },
    {
      name: "Victoria Linares",
      role: "Diseñadora",
      description:
        "Da forma a la identidad visual de Impact Dynamics. Desde la estética de la página hasta la experiencia del usuario, Victoria convierte la ciencia en una experiencia visual cautivadora.",
      image: "/src/assets/Victoria.jpg",
    },
  ];

  return (
    <section
      id="team"
      className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-muted/20 to-background"
    >
      {/* Fondo animado */}
      <div className="absolute inset-0 -z-10 iridescence-container">
        <Iridescence
          color={[1, 1, 1]}
          mouseReact={false}
          amplitude={0.1}
          speed={1.0}
        />
      </div>

      {/* Contenedor principal */}
      <div className="max-w-6xl mx-auto">
        {/* Título */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-primary font-display tracking-wide">
            Equipo Hydra
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Un equipo multidisciplinario comprometido con la defensa planetaria
          </p>
        </div>

        {/* Cards del equipo */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <ElectricBorder
              key={index}
              color="#7df9ff"
              speed={1}
              chaos={0.5}
              thickness={2}
              style={{ borderRadius: 16 }}
            >
              <Card className="bg-card border-primary/20 p-6 hover:border-primary/40 transition-all hover:shadow-[var(--shadow-card)] hover:-translate-y-2 animate-fade-in">
                <div className="flex flex-col items-center text-center">
                  {/* Foto */}
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-primary/30"
                  />
                  <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                  <p className="text-primary text-sm mb-3 font-semibold">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {member.description}
                  </p>
                </div>
              </Card>
            </ElectricBorder>
          ))}
        </div>

        {/* Mensaje final */}
        <Card className="mt-16 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 p-8 text-center animate-fade-in">
          <h3 className="text-2xl font-bold mb-4">
            Juntos por un Futuro Más Seguro
          </h3>
          <p className="text-lg text-foreground/90">
            Combinando programación, investigación, diseño, creatividad y
            comunicación, el equipo Hydra trabaja para hacer la ciencia espacial
            accesible a todos.
          </p>
        </Card>
      </div>
    </section>    
  );
};

export default Team;
