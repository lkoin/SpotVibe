export interface Spot {
  id: string;
  name: string;
  category: string;
  description: string;
  rating: number;
  reviewsCount: number;
  imageUrl: string;
  isSecret: boolean;
  lat?: number;
  lng?: number;
  distance?: string;
}

export const MOCK_SPOTS: Spot[] = [
  {
    id: '1',
    name: 'Jezioro Tarnobrzeskie - Punkt widokowy',
    category: 'Natura & Chill',
    description: 'Niesamowity widok na zachód słońca przy kładce. Idealne miejsce na wieczorny spacer.',
    rating: 4.9,
    reviewsCount: 128,
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&sig=1',
    isSecret: true,
  },
  {
    id: '2',
    name: 'Ukryta Palarnia Kawy',
    category: 'Kawiarnie',
    description: 'Najlepsza speciality w mieście schowana w cichej uliczce. Spróbuj ich Tonic Espresso!',
    rating: 4.8,
    reviewsCount: 84,
    imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&sig=2',
    isSecret: false,
  },
  {
    id: '3',
    name: 'Industrialny Rooftop Bar',
    category: 'Nocne Życie',
    description: 'Klimatyczny taras na dachu dawnej fabryki. Unikalne drinki i muzyka na żywo.',
    rating: 4.7,
    reviewsCount: 210,
    imageUrl: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&sig=3',
    isSecret: true,
  },
  {
    id: '4',
    name: 'Dolina Ciszy',
    category: 'Natura & Chill',
    description: 'Ukryta polana w środku lasu z małym strumykiem. Zero zasięgu, 100% spokoju.',
    rating: 4.9,
    reviewsCount: 45,
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&sig=4',
    isSecret: true,
  }
];
