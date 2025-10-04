"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import type { Juego } from '@/lib/data/juegos';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';

// Función para obtener la URL completa de la imagen
const getImageUrl = (path: string) => {
  // Si es una URL completa, la devolvemos tal cual
  if (path.startsWith('http')) return path;
  
  // Si es una ruta relativa, asumimos que está en la carpeta public
  // y añadimos el prefijo / para asegurar que sea una ruta absoluta
  return path.startsWith('/') ? path : `/${path}`;
};

export function GameCard({ juego }: { juego: Juego }) {
  const [isHovered, setIsHovered] = useState(false);
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => setCurrent(api.selectedScrollSnap() + 1));
    
    return () => {
      api.off("select", () => {});
    };
  }, [api]);

  // Verificación de imágenes
  console.log('Miniatura:', getImageUrl(juego.miniatura));
  juego.galeria.forEach((img, i) => {
    console.log(`Galería ${i + 1}:`, getImageUrl(img));
  });

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group"
    >
      <Card className="h-full flex flex-col bg-card overflow-hidden transition-all duration-300 ease-in-out border-2 border-transparent group-hover:border-primary group-hover:shadow-2xl group-hover:shadow-primary/20 group-hover:-translate-y-2">
        <CardContent className="p-0 aspect-video relative overflow-hidden" style={{ minHeight: '200px' }}>
          {/* Miniatura (se muestra cuando no hay hover) */}
          <div
            className={cn(
              'absolute inset-0 transition-opacity duration-300',
              isHovered ? 'opacity-0' : 'opacity-100',
              'w-full h-full'
            )}
            style={{ position: 'relative', height: '100%' }}
          >
            <a
              href={juego.urlJuego}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full w-full"
            >
              <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                <Image
                  src={getImageUrl(juego.miniatura)}
                  alt={`${juego.titulo} thumbnail`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority
                />
              </div>
            </a>
          </div>

          {/* Carrusel (se muestra al hacer hover) */}
          <div
            className={cn(
              'absolute inset-0 transition-opacity duration-300',
              isHovered ? 'opacity-100' : 'opacity-0',
              'w-full h-full'
            )}
          >
            <Carousel
              setApi={setApi}
              className="w-full h-full"
              opts={{ loop: true }}
            >
              <CarouselContent className="h-full">
                {juego.galeria.map((img, index) => (
                  <CarouselItem key={index} className="h-full p-0">
                    <div style={{ 
                      position: 'relative', 
                      width: '100%', 
                      height: '100%',
                      minHeight: '200px' 
                    }}>
                      <Image
                        src={getImageUrl(img)}
                        alt={`${juego.titulo} screenshot ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-2" />
              <CarouselNext className="right-2" />
            </Carousel>
          </div>
        </CardContent>

        <CardHeader className="flex-1">
          <CardTitle className="text-lg md:text-xl">{juego.titulo}</CardTitle>
          <CardDescription className="line-clamp-3">
            {juego.descripcion}
          </CardDescription>
        </CardHeader>

        <CardFooter className="justify-between">
          <div className="flex space-x-1">
            {juego.galeria.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                  i + 1 === current ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
          <a href={juego.urlJuego} target="_blank" rel="noopener noreferrer">
            <Button size="sm" variant="outline" className="ml-auto">
              Jugar ahora
            </Button>
          </a>
        </CardFooter>
      </Card>
    </div>
  );
}
