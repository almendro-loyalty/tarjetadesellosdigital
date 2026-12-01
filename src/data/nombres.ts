// Plantillas propias. {k} = palabra del dueño (nombre, apodo, barrio). {w} = palabra con artículo. {W} = palabra sin artículo.
export type Estilo = { key: string; label: string; words: string[]; t: string[] };

export const BARBERIA: Estilo[] = [
  { key: 'clasica', label: 'Clásica', words: ['La Navaja', 'La Tijera', 'La Brocha', 'El Peine', 'El Sillón', 'La Espuma', 'El Bigote', 'La Patilla', 'El Filo'],
    t: ['Barbería {w}', '{w} de {k}', 'Barbería {k}', '{k} Barbería', 'Casa {k}', 'Barbería {w} de Siempre', '{w} Barbería', 'Casa {W}', '{W} & Toalla Caliente'] },
  { key: 'urbana', label: 'Urbana', words: ['Fade', 'Degradado', 'Línea', 'Taper', 'Filo', 'Corte'],
    t: ['{W} Studio', '{k} Cuts', '{W} House', 'Estudio {W}', '{k} Barber Studio', '{W} & Navaja', '{W} Club', 'Taller {W}', '{k} {W}'] },
  { key: 'elegante', label: 'Elegante', words: ['Caballero', 'Señorial', 'Distinguido', 'Reserva', 'Gentil'],
    t: ['Salón {W}', '{k} Caballeros', 'Casa {W}', 'Barbería {W}', '{W} by {k}', '{k} Club de Caballeros', 'Atelier {k}'] },
  { key: 'barrio', label: 'De barrio', words: ['la Esquina', 'la Cuadra', 'el Barrio', 'la Plaza', 'el Mercado', 'la Colonia'],
    t: ['Donde {k}', 'El Sillón de {k}', 'La Barbería de {w}', 'Barbería de {w}', 'Cortes de {w}', 'Con {k}', 'El Corte de {w}'] },
  { key: 'humor', label: 'Con humor', words: ['Pelo', 'Mechón', 'Rulo', 'Copete', 'Flequillo'],
    t: ['Al {W}', 'Adiós {W}', '{W} Fuera', 'El {W} de {k}', 'Ni un {W} de Más', '{k} y su Navaja', 'Corte y Quedó'] },
];

export const UNAS: Estilo[] = [
  { key: 'elegante', label: 'Elegante', words: ['Esmalte', 'Perla', 'Gloss', 'Satín', 'Seda', 'Marfil'],
    t: ['{W} Nail Studio', 'Salón {W}', 'Casa {W}', '{k} Nails', 'Atelier {k}', '{W} by {k}', 'Estudio {W}', '{W} & Brillo'] },
  { key: 'divertido', label: 'Divertido', words: ['Chispa', 'Pintita', 'Purpurina', 'Brillantina', 'Escarcha'],
    t: ['Uñas con {W}', '{W} Nails', 'Pura {W}', 'La {W} de {k}', '{k} y sus Uñas', 'Uña por Uña'] },
  { key: 'natural', label: 'Natural', words: ['Pétalo', 'Coral', 'Arena', 'Nácar', 'Almendra', 'Rocío'],
    t: ['{W} Nails', 'Manos de {W}', 'Uñas {W}', 'Estudio {W}', '{k} Natural', 'Spa {W}', '{W} y Esmalte'] },
  { key: 'moderno', label: 'Moderno', words: ['Gel', 'Acrílico', 'Lima', 'Cromo', 'Neón', 'Mate'],
    t: ['{W} Lab', '{k} Nail Bar', 'Nail Bar {W}', '{W} Studio', 'Uñas {W}', '{k} {W}', 'Mesa {W}'] },
  { key: 'barrio', label: 'De barrio', words: ['la Esquina', 'la Cuadra', 'el Barrio', 'la Plaza', 'la Colonia'],
    t: ['Las Uñas de {k}', 'Uñas de {w}', 'La Mesa de {k}', 'Donde {k}', 'El Salón de {w}', 'Manos de {w}'] },
];
