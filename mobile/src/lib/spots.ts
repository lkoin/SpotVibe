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
    id: 'vinyl',
    name: 'Secret Vinyl & Coffee Lab',
    category: 'Cafe · Vinyl',
    distance: '2.1 km',
    rating: 4.9,
    image: require('../../assets/images/vinyl-coffee.png'),
    lat: 52.2319,
    lng: 21.0067,
  },
  {
    id: 'viewpoint',
    name: 'Rooftop Night Viewpoint',
    category: 'View · Rooftop',
    distance: '3.4 km',
    rating: 4.8,
    image: require('../../assets/images/night-viewpoint.png'),
    lat: 52.2405,
    lng: 21.0155,
  },
  {
    id: 'bar',
    name: 'The Hidden Speakeasy',
    category: 'Cocktail Bar',
    distance: '1.2 km',
    rating: 4.7,
    image: require('../../assets/images/hidden-bars.png'),
    lat: 52.2265,
    lng: 20.9975,
  },
  {
    id: 'bites',
    name: 'Late Night Bites',
    category: 'Street Food',
    distance: '0.8 km',
    rating: 4.6,
    image: require('../../assets/images/late-night-bites.png'),
    lat: 52.2358,
    lng: 20.9992,
  },
]
