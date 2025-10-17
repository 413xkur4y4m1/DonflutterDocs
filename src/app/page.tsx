import { Header } from '@/components/layout/header';
import { Hero } from '@/components/landing/hero';
import { ProjectDocs } from '@/components/landing/project-docs';
import { Footer } from '@/components/layout/footer';
import { Section } from '@/components/shared/section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        
        <div className="bg-secondary/5">
          <Section title="Documentación del Proyecto y Distribución de Tareas" subtitle="Una descripción general de la arquitectura, los patrones y las responsabilidades del equipo.">
            <ProjectDocs />
          </Section>
        </div>

      </main>
      <Footer />
    </div>
  );
}
