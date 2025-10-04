export type Juego = {
  id: string;
  titulo: string;
  descripcion: string;
  miniatura: string;
  galeria: string[];
  urlJuego: string;
};

export const juegos: Juego[] = [
  {
    id: 'quimo-quiz',
    titulo: 'Quimo Quiz',
    descripcion: 'Una aplicación de trivia moderna, interactiva y de ritmo rápido diseñada para desafiar tus conocimientos en una variedad de categorías.',
    miniatura: '/images/quimoquiz.png',
    galeria: [
      '/images/quimoquiz2.png',
      '/images/quimoquiz3.png',
      '/images/quimoquiz4.png',
    ],
    urlJuego: 'https://studio--studio-5703333971-e616b.us-central1.hosted.app/',
  },
  {
    id: 'el-ahorcado-argento',
    titulo: "El Ahorcado Argento",
    descripcion: 'Un clásico juego del ahorcado, pero con un giro bien nuestro: todas las palabras son del lunfardo y la jerga popular argentina.',
    miniatura: '/images/ahorcado.png',
    galeria: [
      '/images/ahorcado2.png',
      '/images/ahorcado3.png',
      '/images/ahorcado4.png',
    ],
    urlJuego: 'https://studio--studio-7543055655-66514.us-central1.hosted.app/',
  },
  {
    id: 'puzzle-fusion',
    titulo: 'PuzzleFusion',
    descripcion: 'Puedes convertir cualquier imagen en un divertido rompecabezas para resolver directamente en tu navegador. Sube tu foto favorita, elige la dificultad y ¡a jugar!',
    miniatura: '/images/puzzlefusion.png',
    galeria: [
      '/images/puzzlefusion2.png',
      '/images/puzzlefusion3.png',
      '/images/puzzlefusion4.png',
    ],
    urlJuego: 'https://studio--studio-4655653684-934ae.us-central1.hosted.app/',
  },
];
