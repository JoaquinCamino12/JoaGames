import { GameCard } from '@/components/game-card';
import { juegos } from '@/lib/data/juegos';
import { Github } from 'lucide-react';

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-4 sm:py-6 bg-background relative flex flex-col min-h-screen">
      <a
        href="https://github.com/JoaquinCamino12/JoaGames"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Ver el código fuente en GitHub"
      >
        <Github className="h-7 w-7" />
      </a>
      <header className="text-center mb-8">
        <h1 className="font-headline text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text pb-2">
          JoaGames Hub
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mt-2 max-w-2xl mx-auto">
          Tu portal a un universo de juegos.
        </p>
      </header>
      <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 justify-center items-center">
        {juegos.map((juego) => (
          <GameCard key={juego.id} juego={juego} />
        ))}
      </div>
      <footer className="text-center mt-8 text-muted-foreground">
        <p>
          Creado por{' '}
          <a
            href="http://joaquincamino.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground font-medium hover:text-primary transition-colors"
          >
            Joaquin Camino
          </a>
        </p>
      </footer>
    </main>
  );
}
