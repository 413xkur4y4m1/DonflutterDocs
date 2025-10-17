import Image from 'next/image';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <a className="mr-6 flex items-center space-x-2" href="/">
            <Image src="/DonFlutterLogo.png" alt="DonFlutter Logo" width={24} height={24} className="h-6 w-6" />
            <span className="font-bold sm:inline-block font-headline">
              Donflutter docs
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
