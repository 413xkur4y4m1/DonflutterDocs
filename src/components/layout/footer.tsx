export function Footer() {
  return (
    <footer className="py-6 md:px-8 md:py-0 border-t bg-card">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
        <p className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
          Construido por un equipo de desarrolladores apasionados. &copy; {new Date().getFullYear()} Donflutter docs. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
