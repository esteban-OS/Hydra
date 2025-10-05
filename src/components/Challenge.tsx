import { Card } from "@/components/ui/card";
import { AlertTriangle, Globe, Database } from "lucide-react";
import LightRays from "@/Backgrounds/LightRays/LightRays";

const Challenge = () => {
  return (
    <section id="challenge" className="min-h-screen py-20 px-4 relative bg-gradient-to-b from-muted/20 to-background">
      <div className="absolute inset -0 -z -10 light-rays-container">
       <LightRays
    raysOrigin="top-center"
    raysColor="#00ffff"
    raysSpeed={1.5}
    lightSpread={0.8}
    rayLength={1.2}
    followMouse={true}
    mouseInfluence={0.1}
    noiseAmount={0.1}
    distortion={0.05}
    className="custom-rays"
  />
</div>
      <div className="absolute inset-0 bg-[var(--gradient-glow)] opacity-50 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-primary font-display tracking-wide">
            El Reto & Contexto
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            NASA Space Apps 2025: Locura de Meteoritos
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="bg-card border-primary/20 p-6 hover:border-primary/40 transition-colors animate-fade-in">
            <AlertTriangle className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">El Asteroide</h3>
            <p className="text-muted-foreground">
              Impactor-2025: un asteroide recién identificado que podría chocar con la Tierra
            </p>
          </Card>
          
          <Card className="bg-card border-primary/20 p-6 hover:border-primary/40 transition-colors animate-fade-in">
            <Database className="w-12 h-12 text-secondary mb-4" />
            <h3 className="text-xl font-bold mb-2">Datos Aislados</h3>
            <p className="text-muted-foreground">
              NASA y USGS tienen datos sobre órbitas y riesgos, pero están fragmentados
            </p>
          </Card>
          
          <Card className="bg-card border-primary/20 p-6 hover:border-primary/40 transition-colors animate-fade-in">
            <Globe className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Nuestra Solución</h3>
            <p className="text-muted-foreground">
              Una herramienta unificada para visualizar y simular consecuencias reales
            </p>
          </Card>
        </div>
        
        <Card className="bg-card/50 backdrop-blur border-primary/20 p-8 animate-fade-in">
          <h3 className="text-2xl font-bold mb-6 text-primary font-display">¿Qué es el desafío "Locura de Meteoritos"?</h3>
          <p className="text-lg leading-relaxed text-foreground/90 mb-4">
            El <span className="text-primary font-semibold">NASA Space Apps Challenge 2025</span> es la hackathon espacial más grande del mundo, 
            donde equipos de todo el planeta colaboran para resolver desafíos reales propuestos por la NASA y otras agencias espaciales.
          </p>
          <p className="text-lg leading-relaxed text-foreground/90 mb-4">
            En el desafío <span className="text-primary font-semibold">"Locura de Meteoritos"</span>, se plantea un escenario crítico: 
            un asteroide recién identificado, <span className="text-secondary font-semibold">Impactor-2025</span>, podría chocar con la Tierra. 
            Aunque NASA, USGS y otras organizaciones disponen de datos valiosos sobre órbitas, topografía y riesgos ambientales, 
            estos están fragmentados y aislados en diferentes sistemas.
          </p>
          <p className="text-lg leading-relaxed text-foreground/90 mb-4">
            El reto "Locura de Meteoritos" busca acercar a las comunidades al estudio de los meteoritos y su relación con la Tierra. 
            Estos cuerpos no solo narran la historia del sistema solar, también representan riesgos potenciales. La NASA, a través del 
            <span className="text-secondary font-semibold"> Near-Earth Object (NEO) Program</span>, monitorea constantemente los asteroides 
            y cometas cercanos a nuestro planeta, analizando su trayectoria, tamaño y composición. Eventos como el de 
            <span className="text-primary font-semibold">Cheliábinsk en 2013</span> demostraron cómo incluso un meteorito 
            relativamente pequeño puede causar daños significativos. Este reto nos inspira a transformar datos científicos en experiencias 
            educativas e interactivas que refuercen la conciencia colectiva sobre estos fenómenos cósmicos.
          </p>
          <p className="text-lg leading-relaxed text-foreground/90 mb-4">
            <span className="text-primary font-semibold">El problema central:</span> No existe una herramienta unificada que permita 
            al público general, científicos y tomadores de decisión visualizar y comprender las consecuencias reales de un impacto asteroidal. 
            Sin esta capacidad de simulación accesible, es difícil:
          </p>
          <ul className="list-disc list-inside text-lg text-foreground/90 mb-4 ml-4 space-y-2">
            <li>Educar a la población sobre riesgos reales de impactos</li>
            <li>Planificar estrategias de evacuación y mitigación</li>
            <li>Tomar decisiones informadas sobre defensa planetaria</li>
            <li>Fomentar la ciencia ciudadana y el interés en astronomía</li>
          </ul>
          <p className="text-lg leading-relaxed text-foreground/90">
            Con <span className="text-secondary font-semibold">Impact Dynamics</span>, buscamos llenar ese vacío crítico: 
            crear una plataforma interactiva que modele impactos asteroidales, visualice sus efectos devastadores y apoye 
            decisiones informadas que podrían <span className="font-bold">salvar millones de vidas</span>.
          </p>
        </Card>
      </div>
    </section>
  );
};

export default Challenge;
