import { Card } from "@/components/ui/card";
import { BookOpen, Target, TrendingUp, Shield } from "lucide-react";
import craterImage from "@/assets/crater-formation.jpg";
import asteroidFieldImage from "@/assets/asteroid-field.jpg";
import Particles from "@/Backgrounds/Particles/Particles";
import TiltedCard from "./TiltedCard/TiltedCard";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";

const Research = () => {
  return (
    <section id="research" 
    className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-background to-muted/20">
    <div className="absolute inset-0 -z-10 particeles-container">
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
      <div className="relative z-20 max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-primary font-display tracking-wide">
            Investigación & Datos NASA
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            Fundamentos científicos que respaldan nuestro simulador
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <TiltedCard
            imageSrc={craterImage}
            altText="Crater Formation"
            captionText="Simulaciones de formación de cráteres."
            containerHeight="300px"
            containerWidth="300px"
            imageHeight="300px"
            imageWidth="300px"
            rotateAmplitude={12}
            scaleOnHover={1.2}
            showMobileWarning={false}
            showTooltip={true}
            displayOverlayContent={true}
            overlayContent={
              <p className="text-white text-sm px-3 py-2 bg-black/60 rounded-md">
                Simulaciones de formación de cráteres.
              </p>
            }
          />
          <TiltedCard
            imageSrc={asteroidFieldImage}
            altText="Asteroid Field"
            captionText="Campo de asteroides en el espacio."
            containerHeight="300px"
            containerWidth="300px"
            imageHeight="300px"
            imageWidth="300px"
            rotateAmplitude={12}
            scaleOnHover={1.2}
            showMobileWarning={false}
            showTooltip={true}
            displayOverlayContent={true}
            overlayContent={
              <p className="text-white text-sm px-3 py-2 bg-black/60 rounded-md">
                Campo de asteroides en el espacio.
              </p>
            }
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="bg-card border-primary/20 p-8 hover:border-primary/40 transition-all animate-fade-in">
            <Target className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-2xl font-bold mb-4 font-display">Misión DART de la NASA</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              En septiembre de 2022, la NASA ejecutó con éxito la misión <span className="text-primary font-semibold">DART 
              (Double Asteroid Redirection Test)</span>, el primer test de defensa planetaria mediante impacto cinético.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              La nave espacial impactó deliberadamente el asteroide binario Dimorphos, alterando su órbita y validando 
              la técnica de deflexión por transferencia de momento. Este hito histórico demuestra que la humanidad 
              puede prevenir impactos asteroidales con tecnología actual.
            </p>
            <p className="text-sm text-primary/80 italic">
              Fuente: NASA/Johns Hopkins APL
            </p>
          </Card>

          <Card className="bg-card border-secondary/20 p-8 hover:border-secondary/40 transition-all animate-fade-in">
            <Shield className="w-12 h-12 text-secondary mb-4" />
            <h3 className="text-2xl font-bold mb-4 font-display">Ejercicios de Impacto Hipotético</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              La NASA y agencias internacionales realizan regularmente ejercicios tipo <span className="text-secondary font-semibold">
              "tabletop"</span> para entrenar a autoridades gubernamentales en escenarios de impacto asteroidal.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Estos simulacros evalúan la capacidad de respuesta ante amenazas reales: desde la detección temprana 
              hasta estrategias de evacuación masiva, comunicación pública y coordinación internacional.
            </p>
            <p className="text-sm text-secondary/80 italic">
              Fuente: NASA Planetary Defense Coordination Office
            </p>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="bg-card border-primary/20 p-8 hover:border-primary/40 transition-all animate-fade-in">
            <BookOpen className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-2xl font-bold mb-4 font-display">Impactos Históricos</h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-semibold text-primary mb-2">Evento de Tunguska (1908)</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Un objeto celeste explotó sobre Siberia con una energía equivalente a 10-15 megatones de TNT, 
                  arrasando 2,150 km² de bosque. Sin víctimas humanas por la ubicación remota, pero demostró 
                  el poder destructivo de impactos atmosféricos.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-secondary mb-2">Meteorito de Chelyabinsk (2013)</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Un asteroide de ~20 metros entró sobre Rusia, generando una onda expansiva que dañó 7,200 edificios 
                  e hirió a más de 1,500 personas. Este evento moderno subraya la necesidad de sistemas de alerta temprana.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-primary mb-2">Cráter de Chicxulub (66 millones de años)</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  El impacto que extinguió a los dinosaurios. Un asteroide de ~10 km creó un cráter de 180 km y 
                  desencadenó tsunamis, incendios globales e invierno de impacto, eliminando el 75% de especies terrestres.
                </p>
              </div>
            </div>
          </Card>

          <Card className="bg-card border-secondary/20 p-8 hover:border-secondary/40 transition-all animate-fade-in">
            <TrendingUp className="w-12 h-12 text-secondary mb-4" />
            <h3 className="text-2xl font-bold mb-4 font-display">Modelado de Tsunamis por Impacto</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Investigaciones avanzadas utilizan modelos adaptativos de malla para simular tsunamis generados por 
              impactos asteroidales oceánicos. Estos estudios revelan que:
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span>Un asteroide de 200m impactando el océano puede generar olas de hasta 100 metros de altura</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary mr-2">•</span>
                <span>Las ondas se propagan a velocidades de 700-900 km/h en aguas profundas</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span>Costas continentales pueden recibir impacto destructivo en menos de 3-6 horas</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary mr-2">•</span>
                <span>70% de la superficie terrestre es agua, haciendo los impactos oceánicos más probables</span>
              </li>
            </ul>
            <p className="text-sm text-secondary/80 italic mt-4">
              Fuente: Journal of Geophysical Research / arXiv
            </p>
          </Card>
        </div>

        <Card className="bg-card border-secondary/20 p-8 hover:border-secondary/40 transition-all animate-fade-in w-full max-w-4xl mx-auto">
  <ShieldCheck className="w-12 h-12 text-secondary mb-4" />
  <h3 className="text-2xl font-bold mb-4 font-display">
    Estrategias de Mitigación ante Impactos de Meteoritos
  </h3>

  <p className="text-muted-foreground leading-relaxed mb-4 text-lg">
    La comunidad científica ha desarrollado diversas estrategias para reducir los riesgos de
    impactos de meteoritos en la Tierra. Estas incluyen el uso de misiones espaciales, detección
    temprana y desvío controlado de objetos cercanos al planeta.
  </p>

  <ul className="space-y-3 text-muted-foreground text-base">
    <li className="flex items-start">
      <span className="text-primary mr-2">•</span>
      <span>Desarrollo de misiones de desviación como DART o HERA para probar la deflexión de asteroides.</span>
    </li>
    <li className="flex items-start">
      <span className="text-secondary mr-2">•</span>
      <span>Simulaciones de impacto para evaluar efectos regionales y globales.</span>
    </li>
    <li className="flex items-start">
      <span className="text-primary mr-2">•</span>
      <span>Implementación de sistemas de alerta temprana con observatorios y satélites.</span>
    </li>
    <li className="flex items-start">
      <span className="text-secondary mr-2">•</span>
      <span>Desarrollo de protocolos internacionales para la respuesta ante amenazas espaciales.</span>
    </li>
  </ul>

  <div className="flex justify-center mt-6">
    <Button
      asChild
      className="bg-secondary text-white hover:bg-secondary/90 px-6 py-2 rounded-md text-lg font-medium transition-colors"
    >
      <a href="https://youtu.be/T8vZC388Krs?si=QHXO4URpLN-aJpZ_/" target="_blank" rel="noopener noreferrer">
        Mira el vídeo
      </a>
    </Button>x
  </div>

  <p className="text-sm text-secondary/80 italic mt-4 text-center">
    Fuente: NASA Planetary Defense Coordination Office / ESA HERA Mission
  </p>
</Card>



        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 p-8 text-center animate-fade-in">
          <h3 className="text-2xl font-bold mb-4 font-display">Nuestro Compromiso Científico</h3>
          <p className="text-lg text-foreground/90 max-w-4xl mx-auto">
            <span className="text-primary font-semibold">Impact Dynamics</span> sintetiza décadas de investigación 
            de la NASA, USGS, ESA y la comunidad científica internacional en una herramienta accesible y educativa. 
            Nuestro simulador se basa en física real, cálculos astronómicos validados y modelos ambientales precisos 
            para ofrecer simulaciones realistas que sirvan tanto para educación como para planificación de respuesta ante emergencias.
          </p>
        </Card>
      </div>
    </section>
  );
};

export default Research;