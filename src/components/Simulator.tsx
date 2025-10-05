import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Settings, Gauge, MapPin, TrendingUp } from "lucide-react";
import impactImage from "@/assets/impact-simulation.jpg";
import Particles from "@/Backgrounds/Particles/Particles";

const Simulator = () => {
  return (
    <section id="simulator" className="min-h-screen py-20 px-4 relative bg-gradient-to-b from-muted/20 to-background">
      <div className="absolute inset-0 -z-10 particles-container">
        <Particles
          particleColors={['#ffffff', '#ffffff']}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>
      <div className="absolute inset-0 bg-[var(--gradient-glow)] opacity-30 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-primary font-display tracking-wide">
            Simulador de Impacto
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            Desarrollado en GODOT con física realista y cálculos astronómicos avanzados
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
          <div className="animate-fade-in">
            <img 
              src={impactImage} 
              alt="Impact Simulation" 
              className="rounded-lg shadow-[var(--shadow-card)] w-full"
            />
          </div>
          
          <div className="space-y-6 animate-slide-in-right">
            <Card className="bg-card border-primary/20 p-6">
              <Settings className="w-10 h-10 text-primary mb-3" />
              <h3 className="text-xl font-bold mb-2">Parámetros Ajustables</h3>
              <div className="flex flex-wrap gap-2 mt-3">
                <Badge variant="secondary">Diámetro</Badge>
                <Badge variant="secondary">Velocidad</Badge>
                <Badge variant="secondary">Ángulo</Badge>
                <Badge variant="secondary">Ubicación</Badge>
              </div>
            </Card>
            
            <Card className="bg-card border-primary/20 p-6">
              <Gauge className="w-10 h-10 text-secondary mb-3" />
              <h3 className="text-xl font-bold mb-2">Cálculos Precisos</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Energía liberada</li>
                <li>• Tamaño del cráter</li>
                <li>• Ondas sísmicas</li>
                <li>• Tsunami (impacto oceánico)</li>
                <li>• Dispersión de escombros</li>
              </ul>
            </Card>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="bg-card border-primary/20 p-6 text-center animate-fade-in">
            <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Localización Real</h3>
            <p className="text-muted-foreground">
              Simula impactos en cualquier punto del planeta
            </p>
          </Card>
          
          <Card className="bg-card border-secondary/20 p-6 text-center animate-fade-in">
            <TrendingUp className="w-12 h-12 text-secondary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Física Realista</h3>
            <p className="text-muted-foreground">
              Desarrollado en GODOT con cálculos astronómicos avanzados
            </p>
          </Card>
          
          <Card className="bg-card border-primary/20 p-6 text-center animate-fade-in">
            <Settings className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Interfaz Intuitiva</h3>
            <p className="text-muted-foreground">
              Visual, interactiva y educativa para todos los públicos
            </p>
          </Card>
        </div>
        
        <Card className="mt-12 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 p-8 animate-fade-in">
          <div className="flex items-center justify-center gap-4 mb-6">
            <img 
              src="/src/assets/GodotLogo.png" 
              alt="Unity Logo" 
              className="h-12 w-auto"
            />
            <h3 className="text-2xl font-bold text-center font-display">¿Cómo Funciona el Simulador?</h3>
          </div>
          <p className="text-lg leading-relaxed text-foreground/90 mb-6 text-center">
            El simulador se está desarrollando en <span className="text-primary font-semibold">Godot</span>, utilizando su motor gráfico 
            avanzado que permite recrear de manera realista los escenarios de impacto de meteoritos. Godot no solo facilita la física del 
            impacto, sino también la visualización interactiva para que los usuarios comprendan mejor las consecuencias de estos fenómenos.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold text-primary mb-4">Parámetros Configurables</h4>
              <ul className="space-y-3 text-foreground/90">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <div>
                    <span className="font-semibold">Diámetro del asteroide:</span> desde 10 metros hasta varios kilómetros
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <div>
                    <span className="font-semibold">Velocidad de impacto:</span> entre 11 km/s y 72 km/s (velocidad de escape a cósmica)
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <div>
                    <span className="font-semibold">Ángulo de entrada:</span> desde impacto vertical hasta rasante
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <div>
                    <span className="font-semibold">Localización geográfica:</span> cualquier punto del planeta (océano o tierra)
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <div>
                    <span className="font-semibold">Composición:</span> roca, metal o hielo
                  </div>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-secondary mb-4">Cálculos y Resultados</h4>
              <ul className="space-y-3 text-foreground/90">
                <li className="flex items-start">
                  <span className="text-secondary mr-2">•</span>
                  <div>
                    <span className="font-semibold">Energía de impacto:</span> medida en megatones de TNT
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary mr-2">•</span>
                  <div>
                    <span className="font-semibold">Dimensiones del cráter:</span> diámetro, profundidad y volumen excavado
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary mr-2">•</span>
                  <div>
                    <span className="font-semibold">Ondas sísmicas:</span> magnitud equivalente y radio de afectación
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary mr-2">•</span>
                  <div>
                    <span className="font-semibold">Tsunami (impacto oceánico):</span> altura de olas, velocidad de propagación
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary mr-2">•</span>
                  <div>
                    <span className="font-semibold">Dispersión de escombros:</span> eyección de material y alcance
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary mr-2">•</span>
                  <div>
                    <span className="font-semibold">Efectos térmicos:</span> bola de fuego y radiación térmica
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-primary/20">
            <h4 className="text-xl font-semibold mb-4">Utilidad y Aplicaciones</h4>
            <p className="text-lg text-foreground/90 mb-4">
              <span className="text-primary font-semibold">Impact Dynamics</span> no es solo una herramienta de simulación, 
              es una plataforma educativa y de preparación para emergencias que puede:
            </p>
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="bg-card/50 p-4 rounded-lg border border-primary/10">
                <h5 className="font-bold text-primary mb-2">Educar</h5>
                <p className="text-sm text-muted-foreground">Enseñar física de impactos, astronomía y defensa planetaria a estudiantes y público general</p>
              </div>
              <div className="bg-card/50 p-4 rounded-lg border border-secondary/10">
                <h5 className="font-bold text-secondary mb-2">Concientizar</h5>
                <p className="text-sm text-muted-foreground">Demostrar riesgos reales y fomentar apoyo a programas de detección y deflexión de asteroides</p>
              </div>
              <div className="bg-card/50 p-4 rounded-lg border border-primary/10">
                <h5 className="font-bold text-primary mb-2">Preparar</h5>
                <p className="text-sm text-muted-foreground">Ayudar a autoridades a planificar evacuaciones, respuestas de emergencia y estrategias de mitigación</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Simulator;
