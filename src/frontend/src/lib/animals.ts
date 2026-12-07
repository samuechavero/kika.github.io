export type AnimalCategory = "perro" | "gato";
export type AnimalAge = "cachorro" | "adulto";

export interface Animal {
  id: string;
  name: string;
  category: AnimalCategory;
  age: AnimalAge;
  ageLabel: string;
  size: string;
  status: string;
  bio: string;
  photo: string;
  photoAlt: string;
}

export const ANIMALS: Animal[] = [
  {
    id: "pochi",
    name: "Pochi",
    category: "perro",
    age: "cachorro",
    ageLabel: "2 meses",
    size: "Chico",
    status: "En adopción",
    bio: "¡Súper juguetón y mimoso! Busca una familia con paciencia y mucho amor.",
    photo: "./assets/generated/pochi.dim_800x600.jpg",
    photoAlt: "Cachorro de pelo corto color arena mirando a cámara",
  },
  {
    id: "negra",
    name: "Negra",
    category: "perro",
    age: "adulto",
    ageLabel: "3 años",
    size: "Mediana",
    status: "En adopción",
    bio: "Tranquila y guardiana. Ideal para un hogar con patio y rutinas tranquilas.",
    photo: "./assets/generated/negra.dim_800x600.jpg",
    photoAlt: "Perra negra de tamaño mediano con la lengua afuera",
  },
  {
    id: "michi",
    name: "Michi",
    category: "gato",
    age: "cachorro",
    ageLabel: "4 meses",
    size: "Chico",
    status: "En adopción",
    bio: "Curioso y ronroneador. Ya usa el arenero y se lleva bien con otros gatos.",
    photo: "./assets/generated/michi.dim_800x600.jpg",
    photoAlt: "Gatito atigrado naranja sentado sobre una manta",
  },
  {
    id: "luna",
    name: "Luna",
    category: "gato",
    age: "adulto",
    ageLabel: "2 años",
    size: "Chica",
    status: "En adopción",
    bio: "Dulce y compañera. Le encantan los rincones soleados y las caricias suaves.",
    photo: "./assets/generated/luna.dim_800x600.jpg",
    photoAlt: "Gata gris de ojos verdes recostada mirando a cámara",
  },
  {
    id: "toby",
    name: "Toby",
    category: "perro",
    age: "cachorro",
    ageLabel: "5 meses",
    size: "Mediano (en crecimiento)",
    status: "En adopción",
    bio: "Pura energía y ternura. Aprende rápido y adora jugar a la pelota.",
    photo: "./assets/generated/toby.dim_800x600.jpg",
    photoAlt: "Cachorro marrón claro con orejas caídas sobre el pasto",
  },
  {
    id: "salem",
    name: "Salem",
    category: "gato",
    age: "adulto",
    ageLabel: "1 año",
    size: "Mediano",
    status: "En adopción",
    bio: "Elegante y tranquilo. Un compañero sereno para departamentos.",
    photo: "./assets/generated/salem.dim_800x600.jpg",
    photoAlt: "Gato negro de ojos amarillos mirando de frente",
  },
];

export type FilterKey = "todos" | "perros" | "gatos" | "cachorros";

export const FILTERS: { key: FilterKey; label: string; emoji: string }[] = [
  { key: "todos", label: "Todos", emoji: "🐾" },
  { key: "perros", label: "Perros", emoji: "🐶" },
  { key: "gatos", label: "Gatos", emoji: "🐱" },
  { key: "cachorros", label: "Cachorros", emoji: "🐕" },
];

export function filterAnimals(animals: Animal[], filter: FilterKey): Animal[] {
  switch (filter) {
    case "perros":
      return animals.filter((a) => a.category === "perro");
    case "gatos":
      return animals.filter((a) => a.category === "gato");
    case "cachorros":
      return animals.filter((a) => a.age === "cachorro");
    default:
      return animals;
  }
}
