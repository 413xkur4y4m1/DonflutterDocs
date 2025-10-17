import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background">
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:px-8 lg:py-40">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0 lg:pt-8">
          <h1 className="mt-10 text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">
            Bibliotech
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            A demonstration of a modern, front-end application built with Next.js and Tailwind CSS, showcasing a vibrant color palette and structured project documentation.
          </p>
        </div>
        {heroImage && (
          <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32">
            <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
              <div className="-m-2 rounded-xl bg-secondary/20 p-2 ring-1 ring-inset ring-primary/10 lg:-m-4 lg:rounded-2xl lg:p-4">
                <Image
                  src={heroImage.imageUrl}
                  data-ai-hint={heroImage.imageHint}
                  alt={heroImage.description}
                  width={1200}
                  height={800}
                  className="w-[76rem] rounded-md shadow-2xl ring-1 ring-foreground/10"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
