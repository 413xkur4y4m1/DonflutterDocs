import { Header } from '@/components/layout/header';
import { Hero } from '@/components/landing/hero';
import { ColorPaletteDisplay } from '@/components/landing/color-palette-display';
import { ProjectDocs } from '@/components/landing/project-docs';
import { Footer } from '@/components/layout/footer';
import { Section } from '@/components/shared/section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        
        <div className="bg-secondary/20">
          <Section title="Color Palette" subtitle="A vibrant and modern color scheme for Bibliotech.">
            <ColorPaletteDisplay />
          </Section>
        </div>
        
        <Section title="Project Documentation" subtitle="An overview of the project's architecture and team responsibilities.">
          <ProjectDocs />
        </Section>

      </main>
      <Footer />
    </div>
  );
}
