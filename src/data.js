
export const members = [
  {
    id: "mem1",
    nombre_completo: "Juan Pérez",
    roles: ["Cantante", "Guitarrista"],
    equipoId: "team1",
    fecha_ingreso: "2023-01-15",
    contacto: { email: "juan.perez@example.com", telefono: "123-456-7890" },
  },
  {
    id: "mem2",
    nombre_completo: "María García",
    roles: ["Baterista"],
    equipoId: "team2",
    fecha_ingreso: "2022-11-01",
    contacto: { email: "maria.garcia@example.com", telefono: "098-765-4321" },
  },
];

export const teams = [
  {
    id: "team1",
    nombre: "Equipo A",
    descripcion: "Equipo principal de alabanza",
    liderId: "mem1",
    miembrosId: ["mem1", "mem3"],
  },
  {
    id: "team2",
    nombre: "Equipo de Jóvenes",
    descripcion: "Equipo de alabanza juvenil",
    liderId: "mem2",
    miembrosId: ["mem2", "mem4"],
  },
];

export const songs = [
  {
    id: "song1",
    titulo: "Gran Gozo",
    artista: "Hillsong",
    genero: "Adoración",
    duracion: "4:30",
    dificultad: "Intermedio",
    tono: "G",
    letra_disponible: true,
    letra: "Gran gozo hay en mi alma hoy\nPorque Cristo me salvó\nSus cadenas rotas ya\nLibertad el alma halló\n\nGran gozo, gran gozo\nHay en mi alma hoy\nGran gozo, gran gozo\nPorque Cristo me salvó",
    acordes: "G - C - D - Em - C - G - D - G",
    notas: "Tempo moderado, enfoque en la melodía principal"
  },
  {
    id: "song2",
    titulo: "Digno es el Cordero",
    artista: "Marco Barrientos",
    genero: "Adoración",
    duracion: "5:15",
    dificultad: "Fácil",
    tono: "C",
    letra_disponible: true,
    letra: "Digno es el Cordero\nQue fue inmolado\nDe recibir el poder\nY las riquezas\n\nLa sabiduría y la fortaleza\nLa honra, la gloria\nY la alabanza",
    acordes: "C - G - Am - F - C - G - C",
    notas: "Canción de adoración lenta, ideal para momentos de reflexión"
  },
  {
    id: "song3",
    titulo: "Reckless Love",
    artista: "Cory Asbury",
    genero: "Contemporáneo",
    duracion: "6:22",
    dificultad: "Difícil",
    tono: "E",
    letra_disponible: true,
    letra: "Before I spoke a word, You were singing over me\nYou have been so, so good to me\nBefore I took a breath, You breathed Your life in me\nYou have been so, so kind to me\n\nOh, the overwhelming, never-ending, reckless love of God\nOh, it chases me down, fights 'til I'm found, leaves the ninety-nine\nI couldn't earn it, and I don't deserve it, still, You give Yourself away\nOh, the overwhelming, never-ending, reckless love of God",
    acordes: "E - A - C#m - B - E - A - B - E",
    notas: "Canción emotiva con build-up dinámico, requiere buen control vocal"
  },
  {
    id: "song4",
    titulo: "Way Maker",
    artista: "Sinach",
    genero: "Gospel",
    duracion: "4:45",
    dificultad: "Intermedio",
    tono: "F",
    letra_disponible: true,
    letra: "You are here, moving in our midst\nI worship You, I worship You\nYou are here, working in this place\nI worship You, I worship You\n\nWay maker, miracle worker, promise keeper\nLight in the darkness, my God, that is who You are",
    acordes: "F - Bb - Dm - C - F - Bb - C - F",
    notas: "Canción popular, fácil de seguir para la congregación"
  },
  {
    id: "song5",
    titulo: "Cuán Grande es Él",
    artista: "Tradicional",
    genero: "Tradicional",
    duracion: "3:50",
    dificultad: "Fácil",
    tono: "G",
    letra_disponible: true,
    letra: "Señor mi Dios, al contemplar los cielos\nEl firmamento y las estrellas mil\nAl oír tu voz en los potentes truenos\nY ver brillar el sol en su cenit\n\nMi corazón entona la canción\nCuán grande es Él, cuán grande es Él\nMi corazón entona la canción\nCuán grande es Él, cuán grande es Él",
    acordes: "G - C - G - D - G - C - D - G",
    notas: "Himno clásico, muy conocido por la congregación"
  }
];

export const setlists = [
  {
    id: "setlist1",
    nombre: "Servicio Dominical - Agosto",
    descripcion: "Setlist para el servicio dominical regular con enfoque en adoración y alabanza",
    ocasion: "Servicio Regular",
    cancionesId: ["song1", "song2", "song5"],
    fecha_creacion: "2024-08-15",
    notas: "Comenzar con alabanza energética, transición a adoración íntima, cerrar con himno tradicional"
  },
  {
    id: "setlist2",
    nombre: "Concierto Navideño 2024",
    descripcion: "Repertorio especial para el concierto de Navidad con villancicos y música contemporánea",
    ocasion: "Navidad",
    cancionesId: ["song3", "song4"],
    fecha_creacion: "2024-11-01",
    notas: "Incluir momentos instrumentales entre canciones. Preparar arreglos especiales para coro"
  },
  {
    id: "setlist3",
    nombre: "Retiro de Jóvenes - Septiembre",
    descripcion: "Música dinámica y contemporánea para el retiro espiritual de jóvenes",
    ocasion: "Evento Especial",
    cancionesId: ["song3", "song4", "song1"],
    fecha_creacion: "2024-08-20",
    notas: "Enfoque en música contemporánea. Permitir tiempo para adoración espontánea"
  }
];

export const rehearsals = [
  {
    id: "rehearsal1",
    fecha: "2024-08-25",
    hora: "18:00",
    lugar: "Salón Principal",
    equipoId: "team1",
    cancionesId: ["song1", "song2"],
    duracion_estimada: "2 horas",
    notas: "Ensayo general para el servicio dominical. Enfoque en las transiciones entre canciones."
  },
  {
    id: "rehearsal2",
    fecha: "2024-08-22",
    hora: "19:30",
    lugar: "Auditorio",
    equipoId: "team2",
    cancionesId: ["song3", "song4"],
    duracion_estimada: "90 minutos",
    notas: "Ensayo del equipo de jóvenes. Practicar armonías vocales."
  },
  {
    id: "rehearsal3",
    fecha: "2024-08-28",
    hora: "17:00",
    lugar: "Salón de Música",
    equipoId: "team1",
    cancionesId: ["song5"],
    duracion_estimada: "1 hora",
    notas: "Ensayo técnico para ajustar sonido y luces."
  }
];

export const events = [
  {
    id: "event1",
    nombre: "Servicio Dominical",
    descripcion: "Servicio regular de adoración dominical",
    fecha: "2024-08-25",
    hora: "10:00",
    lugar: "Santuario Principal",
    tipo: "Servicio Regular",
    equiposId: ["team1"],
    setlistId: "setlist1",
    asistencia_esperada: "300 personas",
    notas: "Servicio especial con bautismos. Preparar música suave para el momento del bautismo."
  },
  {
    id: "event2",
    nombre: "Concierto de Navidad",
    descripcion: "Concierto especial navideño con villancicos y música contemporánea",
    fecha: "2024-12-24",
    hora: "19:00",
    lugar: "Auditorio Central",
    tipo: "Concierto",
    equiposId: ["team1", "team2"],
    setlistId: "setlist2",
    asistencia_esperada: "500 personas",
    notas: "Evento especial con invitados. Coordinar con el equipo de sonido para micrófonos adicionales."
  },
  {
    id: "event3",
    nombre: "Retiro de Jóvenes",
    descripcion: "Retiro espiritual para jóvenes con música y enseñanza",
    fecha: "2024-09-15",
    hora: "09:00",
    lugar: "Centro de Retiros El Refugio",
    tipo: "Retiro",
    equiposId: ["team2"],
    setlistId: "",
    asistencia_esperada: "80 jóvenes",
    notas: "Llevar equipo de sonido portátil. Música más contemporánea y dinámica."
  }
];