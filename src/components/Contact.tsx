import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Instagram, Facebook } from "lucide-react";
import Orb from "@/Backgrounds/Orb/Orb";
import tiktoklogopng from '../assets/tiktoklogo.png';

const Contact = () => {
  return (
    <section id="contact" className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="absolute inset-0 -z-10">
         <Orb
            hoverIntensity={0.5}
            rotateOnHover={true}
            hue={0}
            forceHoverState={false}
          />
       </div>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-primary font-display tracking-wide">
            Contacto & Redes
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8" />
          <p className="text-xl text-muted-foreground">
            ¿Tienes preguntas o quieres colaborar?
          </p>
        </div>
        
        <Card className="bg-card border-primary/20 p-8 mb-8 animate-fade-in">
          <div className="text-center mb-8">
            <Mail className="w-16 h-16 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Escríbenos</h3>
            <a 
              href="mailto:hydra.spaceapps7@gmail.com"
              className="text-primary hover:text-primary/80 text-lg transition-colors"
            >
              hydra.spaceapps7@gmail.com
            </a>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {/* Instagram */}
            <Button variant="outline" size="lg" className="border-primary/20 hover:border-primary/40" asChild>
              <a href="https://www.instagram.com/hack.hydra?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer">
                <Instagram className="mr-2" />
                Instagram
              </a>
            </Button>

            {/* Facebook */}
            <Button variant="outline" size="lg" className="border-primary/20 hover:border-primary/40" asChild>
              <a href="https://www.facebook.com/profile.php?id=61581377054857&locale=es_LA" target="_blank" rel="noopener noreferrer">
                <Facebook className="mr-2" />
                Facebook
              </a>
            </Button>

             {/* TikTok */}
            <Button variant="outline" size="lg" className="border-primary/20 hover:border-primary/40" asChild>
              <a href="https://www.tiktok.com/@team.hydra29" target="_blank" rel="noopener noreferrer" className="flex items-center">
                <img src={tiktoklogopng} alt="TikTok" className="w-5 h-5 mr-2" /> {/* <--- Aquí usas el SVG */}
                TikTok
              </a>
            </Button>
          </div>
        </Card>

        <div className="text-center animate-fade-in">
          <Button variant="hero" size="xl">
            Ver Prototipo
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
