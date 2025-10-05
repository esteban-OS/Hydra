// fotos.tsx
import CircularGallery from "./CircularGallery/CircularGallery"
import Waves from "@/Backgrounds/Waves/Waves"
import Foto1jpg from "../assets/foto1.jpg"
import Foto2jpg from "../assets/foto2.jpg"
import Foto3jpg from "../assets/foto3.jpg"
import Foto4jpg from "../assets/foto4.jpg"
import Foto5jpg from "../assets/foto5.jpg"
import Foto6jpg from "../assets/foto6.jpg"
import Foto7jpg from "../assets/foto7.jpg"
import Foto8jpg from "../assets/foto8.jpg"
import Foto9jpg from "../assets/foto9.jpg"
import Foto10jpg from "../assets/foto10.jpg"
import Foto11jpg from "../assets/foto11.jpg"
import Foto13jpg from "../assets/foto13.jpg"
import Foto14jpg from "../assets/foto14.jpg"
import Foto15jpg from "../assets/foto15.jpg"
import Foto16jpg from "../assets/foto16.jpg"  
import Foto17jpg from "../assets/foto17.jpg"
import Foto18jpg from "../assets/foto18.jpg"
import Foto19jpg from "../assets/foto19.jpg"
import Foto20jpg from "../assets/foto20.jpg"
import Foto21jpg from "../assets/foto21.jpg"
import Foto22jpg from "../assets/foto22.jpg"
import { text } from "stream/consumers"

const Gallery = () => {
  const items = [
    { image: Foto1jpg, text: "🔥" },
    { image: Foto2jpg, text: "🔥" },
    { image: Foto3jpg, text: "🔥" },
    { image: Foto4jpg, text: "🔥" },
    { image: Foto5jpg, text: "🔥" },
    { image: Foto6jpg, text: "🔥" },
    { image: Foto7jpg, text: "🔥" },
    { image: Foto8jpg, text: "🔥" },
    { image: Foto9jpg, text: "🔥" },
    { image: Foto10jpg, text: "🔥" },
    { image: Foto11jpg, text: "🔥" },
    { image: Foto13jpg, text: "🔥" },
    { image: Foto14jpg, text: "🔥" },
    { image: Foto15jpg, text: "🔥" },
    { image: Foto16jpg, text: "🔥" },
    { image: Foto17jpg, text: "🔥" },
    { image: Foto18jpg, text: "🔥" },
    { image: Foto19jpg, text: "🔥" },
    { image: Foto20jpg, text: "🔥" },
    { image: Foto21jpg, text: "🔥" },
    { image: Foto22jpg, text: "🔥" },
  ];


  return (
    <section
      id="gallery"
      className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-muted/20 to-background"
    >
      <div className="absolute inset-0 -z-10 iridescence-container">
        <Waves
          lineColor="#fff"
          backgroundColor="rgba(255, 255, 255, 0.2)"
          waveSpeedX={0.02}
          waveSpeedY={0.01}
          waveAmpX={40}
          waveAmpY={20}
          friction={0.9}
          tension={0.01}
          maxCursorMove={120}
          xGap={12}
          yGap={36}
        />

      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Título */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-primary font-display tracking-wide">
            Galería de Fotos
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8" />
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
            A lo largo de este proceso, nuestro equipo documentó cada etapa del
            desarrollo para dar solución al{" "}
            <span className="font-semibold text-primary">
              NASA Space Apps Challenge
            </span>
            . Aquí presentamos una selección de imágenes que reflejan el esfuerzo,
            la creatividad y la colaboración que hicieron posible nuestro proyecto.
          </p>
        </div>

  <div style={{ height: "600px", position: "relative" }}>
          <CircularGallery
            bend={3}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollEase={0.02}
            items={items}
          />
        </div>
      </div>
    </section>
  );
};

export default Gallery;