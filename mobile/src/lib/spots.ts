export type Spot = {
  id: string
  name: string
  category: string
  distance: string
  rating: number
  image: any
  lat: number
  lng: number
}

export const SPOTS: Spot[] = [
  {
    id: 'jezioro',
    name: 'Jezioro Tarnobrzeskie - Plaża Główna',
    category: 'Natura / Rekreacja',
    distance: '3.2 km',
    rating: 4.8,
    image: require('../../assets/images/vinyl-coffee.png'),
    lat: 50.5361,
    lng: 21.6483,
  },
  {
    id: 'zamek',
    name: 'Zamek Dzikowski / Park Dzikowski',
    category: 'Kultura / Historia',
    distance: '1.5 km',
    rating: 4.7,
    image: require('../../assets/images/night-viewpoint.png'),
    lat: 50.5786,
    lng: 21.6738,
  },
  {
    id: 'rynek',
    name: 'Rynek w Tarnobrzegu',
    category: 'Spotkania / Gastronomia',
    distance: '0.6 km',
    rating: 4.6,
    image: require('../../assets/images/hidden-bars.png'),
    lat: 50.5725,
    lng: 21.6792,
  },
  {
    id: 'machow',
    name: 'Punkt Widokowy - Machów',
    category: 'Widoki',
    distance: '4.1 km',
    rating: 4.9,
    image: require('../../assets/images/late-night-bites.png'),
    lat: 50.5220,
    lng: 21.6350,
  },
]
