import LiquidChrome from "@/Backgrounds/LiquidChrome/LiquidChrome";
import { Card } from "@/components/ui/card";
import { GraduationCap, Globe2, Smartphone, Glasses } from "lucide-react";

const Impact = () => {
  return (
    <section id="impact" className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-muted/20 to-background">
      <div className="absolute inset-0 -z-10">
        <LiquidChrome
            baseColor={[0.1, 0.1, 0.1]}
            speed={1}
            amplitude={0.6}
            interactive={true}
         />
      </div>

      <div className="absolute inset-0 bg-[var(--gradient-glow)] opacity-40 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-primary font-display tracking-wide">
            Impacto del Proyecto
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            Cómo Impact Dynamics transforma la defensa planetaria
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="bg-card border-primary/20 p-8 hover:border-primary/40 transition-all animate-fade-in">
            <GraduationCap className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-2xl font-bold mb-4">Valor Educativo</h3>
            <p className="text-muted-foreground leading-relaxed">
              Impact Dynamics puede servir como recurso educativo global, integrándose en 
              currículos escolares, plataformas de divulgación y centros científicos. 
              Transforma conceptos astronómicos complejos en experiencias visuales comprensibles.
            </p>
          </Card>
          
          <Card className="bg-card border-secondary/20 p-8 hover:border-secondary/40 transition-all animate-fade-in">
            <Globe2 className="w-12 h-12 text-secondary mb-4" />
            <h3 className="text-2xl font-bold mb-4">Alcance Global</h3>
            <p className="text-muted-foreground leading-relaxed">
              Con potencial de implementación global, el simulador puede ayudar a gobiernos 
              y organizaciones a visualizar escenarios de riesgo y planificar estrategias de 
              respuesta ante posibles impactos de asteroides.
            </p>
          </Card>
        </div>
        
        <div className="mb-12 animate-fade-in">
          <h3 className="text-3xl font-bold mb-8 text-center text-secondary">
            Expansión Futura
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-card border-primary/20 p-6 text-center hover:border-primary/40 transition-all">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Globe2 className="w-8 h-8 text-primary" />
              </div>
              <h4 className="font-bold mb-2">Datos en Tiempo Real</h4>
              <p className="text-sm text-muted-foreground">
                Integración con feeds de NASA y observatorios espaciales
              </p>
            </Card>
            
            <Card className="bg-card border-secondary/20 p-6 text-center hover:border-secondary/40 transition-all">
              <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-secondary" />
              </div>
              <h4 className="font-bold mb-2">Versión Móvil</h4>
              <p className="text-sm text-muted-foreground">
                Simulaciones en dispositivos móviles para mayor accesibilidad
              </p>
            </Card>
            
            <Card className="bg-card border-primary/20 p-6 text-center hover:border-primary/40 transition-all">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Glasses className="w-8 h-8 text-primary" />
              </div>
              <h4 className="font-bold mb-2">Realidad Virtual/AR</h4>
              <p className="text-sm text-muted-foreground">
                Experiencias inmersivas en VR y realidad aumentada
              </p>
            </Card>
          </div>
        </div>
        
        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 p-8 animate-fade-in">
          <h3 className="text-2xl font-bold mb-6 text-center font-display">¿Cómo Aporta Impact Dynamics al Reto NASA?</h3>
          <div className="space-y-6">
            <div className="bg-card/50 p-6 rounded-lg border border-primary/20">
              <h4 className="text-xl font-semibold text-primary mb-3">Unificación de Datos</h4>
              <p className="text-foreground/90 leading-relaxed">
                Integramos información fragmentada de NASA, USGS, ESA y otras fuentes en una plataforma coherente y visual. 
                Los datos de órbitas, composición, topografía terrestre y modelos atmosféricos se combinan para generar 
                simulaciones precisas y comprensibles.
              </p>
            </div>
            <div className="bg-card/50 p-6 rounded-lg border border-secondary/20">
              <h4 className="text-xl font-semibold text-secondary mb-3">Visualización Accesible</h4>
              <p className="text-foreground/90 leading-relaxed">
                Transformamos complejos cálculos astronómicos en representaciones visuales interactivas que cualquier persona 
                puede entender. Desde estudiantes hasta tomadores de decisión, todos pueden explorar escenarios de impacto 
                sin necesitar conocimientos técnicos avanzados.
              </p>
            </div>
            <div className="bg-card/50 p-6 rounded-lg border border-primary/20">
              <h4 className="text-xl font-semibold text-primary mb-3">Apoyo a la Toma de Decisiones</h4>
              <p className="text-foreground/90 leading-relaxed">
                Nuestra herramienta permite a autoridades gubernamentales y agencias de emergencia evaluar rápidamente 
                escenarios de impacto, identificar zonas de riesgo crítico, calcular tiempos de evacuación necesarios 
                y desarrollar planes de respuesta basados en simulaciones realistas.
              </p>
            </div>
            <div className="bg-card/50 p-6 rounded-lg border border-secondary/20">
              <h4 className="text-xl font-semibold text-secondary mb-3">Educación y Concientización Global</h4>
              <p className="text-foreground/90 leading-relaxed">
                Al hacer la ciencia de impactos asteroidales tangible y comprensible, fomentamos el interés público en 
                defensa planetaria, astronomía y ciencias espaciales. Esto puede traducirse en mayor apoyo político y 
                financiero para programas de detección y deflexión de asteroides.
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-primary/20">
            <h3 className="text-2xl font-bold mb-4 font-display">Visión a Futuro</h3>
            <p className="text-lg text-foreground/90 mb-6">
              Imaginamos <span className="text-primary font-semibold">Impact Dynamics</span> como una plataforma global 
              integrada en escuelas, museos, agencias espaciales y centros de investigación. Planeamos expandir con:
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-card/30 p-4 rounded-lg">
                <h5 className="font-bold text-primary mb-2">Datos en Tiempo Real</h5>
                <p className="text-sm text-muted-foreground">Integración con sistemas de monitoreo de NEOs (Near-Earth Objects) para alertas automáticas</p>
              </div>
              <div className="bg-card/30 p-4 rounded-lg">
                <h5 className="font-bold text-secondary mb-2">Versiones VR/AR</h5>
                <p className="text-sm text-muted-foreground">Experiencias inmersivas que permitan "presenciar" un impacto de forma virtual</p>
              </div>
              <div className="bg-card/30 p-4 rounded-lg">
                <h5 className="font-bold text-primary mb-2">Colaboración Científica</h5>
                <p className="text-sm text-muted-foreground">Plataforma abierta para que investigadores compartan modelos y validen simulaciones</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Impact;
