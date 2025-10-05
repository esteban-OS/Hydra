const Footer = () => {
  return (
    <footer className="border-t border-primary/20 py-8 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-4">
          <p className="text-muted-foreground">
            NASA Space Apps Challenge 2025 - Desafío: Locura de Meteoritos
          </p>
        </div>
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">
            Desarrollado por <span className="text-primary font-semibold">Equipo Hydra</span>
          </p>
        </div>
        <div className="border-t border-primary/10 pt-4">
          <p className="text-lg font-light italic text-foreground/80">
            "La preparación es la clave para proteger nuestro futuro"
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
