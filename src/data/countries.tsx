export interface Country {
  id: string
  name: string
  region: 'africa' | 'europe' | 'usa'
  emoji: string
  description: string
  location: string
  climate: string
  bestTime: string
  image: string
  hotels: Hotel[]
  attractions: string[]
}

export interface Hotel {
  id: string
  name: string
  rating: number
  price: string
  image: string
  description: string
}

// Local image imports (Vite will handle these)
import placeImg from '../assets/place.jpg'
import aeroportBlaiseDiagne from '../assets/aeroport_blaise_diagne.jpg'
import radissonBlue from '../assets/radisson blue.jpg'
import terrouBi from '../assets/terrou bi.jpg'
import riuBaobabImg from '../assets/Riu baobab.jpg'
import palmBeach from '../assets/Palm beach.jpg'

export const COUNTRIES: Country[] = [
  {
    id: 'dakar',
    name: 'Dakar',
    region: 'africa',
    emoji: '🌍',
    description: 'La capitale du Sénégal, porte d\'entrée de l\'Afrique de l\'Ouest avec ses plages et culture vibrante.',
    location: 'Sénégal, côte ouest africaine - Coordonnées: 14.6928°N, 17.0467°W',
    climate: 'Tropical. Saisons: sèche (nov-avr) 20-28°C, humide (mai-oct) 24-32°C.',
    bestTime: 'Novembre à avril (saison sèche, climat agréable)',
    image: aeroportBlaiseDiagne,
    attractions: [
      'Île de Gorée',
      'Monument de la Renaissance',
      'Marché Kermel',
      'Plage de Ngor',
      'Parc National de Niokolo-Koba',
    ],
    hotels: [
      {
        id: 'h1',
        name: 'Radisson Blu Sea Plaza',
        rating: 5,
        price: '199 780f cfa/nuit',
        image: radissonBlue , 
        description: 'Hôtel 5 étoiles avec vue sur l\'océan, piscine et spa',
      },
      {
        id: 'h2',
        name: 'Terrou-bi',
        rating: 4,
        price: '165.782/nuit',
        image: terrouBi,
        description: 'Resort confortable avec plage privée',
      },
       {
        id: 'h3',
        name: 'Riu Baobab',
        rating: 4,
        price: '145.123/nuit',
        image: riuBaobabImg,
        description: 'Resort confortable avec plage privée',
      },
         {
        id: 'h4',
        name: 'Palm Beach Saly ',
        rating: 5,
        price: '150.123/nuit',
        image: palmBeach,
        description: 'Resort confortable avec plage privée',
      },
    ],
  },
  {
    id: 'marrakech',
    name: 'Marrakech',
    region: 'africa',
    emoji: '🏜️',
    description: 'Ville rouge du Maroc, connue pour ses palais, jardins et medinas colorées.',
    location: 'Maroc, région du Haut Atlas - Coordonnées: 31.6295°N, 8.0088°W',
    climate: 'Désertique chaud. Été 35-40°C, hiver 10-20°C. Peu de pluies.',
    bestTime: 'Octobre à avril (températures modérées)',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=400&fit=crop',
    attractions: ['Jemaa el-Fnaa', 'Palais Bahia', 'Jardin Majorelle', 'Médina'],
    hotels: [
      {
        id: 'h3',
        name: 'La Mamounia',
        rating: 5,
        price: '€200/nuit',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=300&fit=crop',
        description: 'Palais hôtel légendaire avec jardins pittoresques',
      },
      {
        id: 'h4',
        name: 'Riad Dar Anika',
        rating: 4,
        price: '€70/nuit',
        image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=500&h=300&fit=crop',
        description: 'Riad traditionnel authentique en médina',
      },
    ],
  },
  {
    id: 'cape-town',
    name: 'Cape Town',
    region: 'africa',
    emoji: '🏔️',
    description: 'Ville côtière d\'Afrique du Sud avec Table Mountain et plages spectaculaires.',
    location: 'Afrique du Sud, province du Cap-Occidental - Coordonnées: 33.9249°S, 18.4241°E',
    climate: 'Tempéré méditerranéen. Été (déc-fév) 20-26°C, hiver (juin-août) 8-18°C.',
    bestTime: 'Décembre à février (été austral)',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop',
    attractions: ['Table Mountain', 'Robben Island', 'V&A Waterfront', 'Cape Point'],
    hotels: [
      {
        id: 'h5',
        name: 'The Twelve Apostles Hotel',
        rating: 5,
        price: '€180/nuit',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=300&fit=crop',
        description: 'Hôtel luxe avec vue sur Table Mountain',
      },
      {
        id: 'h6',
        name: 'The Backpack',
        rating: 3,
        price: '€30/nuit',
        image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=500&h=300&fit=crop',
        description: 'Auberge de jeunesse économique et sociale',
      },
    ],
  },
  {
    id: 'paris',
    name: 'Paris',
    region: 'europe',
    emoji: '🇫🇷',
    description: 'La ville lumière, capitale de la France avec la Tour Eiffel, musées et culture.',
    location: 'France, région d\'Île-de-France - Coordonnées: 48.8566°N, 2.3522°E',
    climate: 'Tempéré océanique. Printemps/Automne 10-15°C, été 15-25°C, hiver 3-8°C.',
    bestTime: 'Avril-mai et septembre-octobre (climat doux)',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=400&fit=crop',
    attractions: ['Tour Eiffel', 'Cathédrale Notre-Dame', 'Louvre', 'Arc de Triomphe'],
    hotels: [
      {
        id: 'h7',
        name: 'Le Meurice',
        rating: 5,
        price: '€250/nuit',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=300&fit=crop',
        description: 'Palais hôtel de luxe près du Louvre',
      },
      {
        id: 'h8',
        name: 'Hotel des Invalides',
        rating: 3,
        price: '€60/nuit',
        image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=500&h=300&fit=crop',
        description: 'Hôtel 3 étoiles central et abordable',
      },
    ],
  },
  {
    id: 'rome',
    name: 'Rome',
    region: 'europe',
    emoji: '🇮🇹',
    description: 'Capitale historique avec Colosseum, Vatican et histoire romaine millénaire.',
    location: 'Italie, région du Latium - Coordonnées: 41.9028°N, 12.4964°E',
    climate: 'Méditerranéen. Été 25-30°C, hiver 8-15°C. Printemps/automne agréables.',
    bestTime: 'Avril-mai et septembre-octobre',
    image: 'https://images.unsplash.com/photo-1552832949-41ad46698b29?w=800&h=400&fit=crop',
    attractions: ['Colosseum', 'Vatican', 'Forum Romain', 'Fontaine de Trevi'],
    hotels: [
      {
        id: 'h9',
        name: 'Hotel Artemide',
        rating: 5,
        price: '€200/nuit',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=300&fit=crop',
        description: 'Hôtel 5 étoiles de luxe avec vue panoramique',
      },
      {
        id: 'h10',
        name: 'Pensione Barrett',
        rating: 3,
        price: '€55/nuit',
        image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=500&h=300&fit=crop',
        description: 'Petite pension charmante et économique',
      },
    ],
  },
  {
    id: 'london',
    name: 'Londres',
    region: 'europe',
    emoji: '🇬🇧',
    description: 'Capitale britannique avec Big Ben, Buckingham Palace et musées de classe mondiale.',
    location: 'Royaume-Uni, Angleterre - Coordonnées: 51.5074°N, 0.1278°W',
    climate: 'Tempéré océanique. Hiver 2-8°C, été 15-20°C. Pluies fréquentes.',
    bestTime: 'Juin à août (été doux)',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=400&fit=crop',
    attractions: ['Big Ben', 'Tower Bridge', 'Buckingham Palace', 'British Museum'],
    hotels: [
      {
        id: 'h11',
        name: 'Savoy Hotel',
        rating: 5,
        price: '€220/nuit',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=300&fit=crop',
        description: 'Hôtel légendaire sur les bords de la Tamise',
      },
      {
        id: 'h12',
        name: 'Premier Inn',
        rating: 3,
        price: '€75/nuit',
        image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=500&h=300&fit=crop',
        description: 'Hôtel économique fiable et confortable',
      },
    ],
  },
  {
    id: 'new-york',
    name: 'New York',
    region: 'usa',
    emoji: '🗽',
    description: 'La ville qui ne dort jamais, avec Times Square, Broadway et skyline emblématique.',
    location: 'États-Unis, New York - Coordonnées: 40.7128°N, 74.0060°W',
    climate: 'Continental humide. Hiver -3 à 5°C, été 20-27°C. Quatre saisons marquées.',
    bestTime: 'Mai-juin et septembre-octobre (climat agréable)',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=400&fit=crop',
    attractions: ['Times Square', 'Central Park', 'Empire State Building', 'Statue of Liberty'],
    hotels: [
      {
        id: 'h13',
        name: 'Plaza Hotel',
        rating: 5,
        price: '€250/nuit',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=300&fit=crop',
        description: 'Hôtel de luxe emblématique de New York',
      },
      {
        id: 'h14',
        name: 'HI New York Hostel',
        rating: 3,
        price: '€40/nuit',
        image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=500&h=300&fit=crop',
        description: 'Auberge de jeunesse populaire et économique',
      },
    ],
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles',
    region: 'usa',
    emoji: '🌞',
    description: 'Ville de cinéma avec Hollywood, plages et culture pop californienne.',
    location: 'États-Unis, Californie - Coordonnées: 34.0522°N, 118.2437°W',
    climate: 'Méditerranéen. Été 22-28°C, hiver 10-20°C. Peu de pluies.',
    bestTime: 'Toute l\'année (climat tempéré)',
    image: 'https://images.unsplash.com/photo-1491254973519-33ec135bbbe0?w=800&h=400&fit=crop',
    attractions: ['Hollywood Sign', 'Plages de Malibu', 'Griffith Observatory', 'Rodeo Drive'],
    hotels: [
      {
        id: 'h15',
        name: 'Chateau Marmont',
        rating: 5,
        price: '€200/nuit',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=300&fit=crop',
        description: 'Hôtel légendaire du Hollywood',
      },
      {
        id: 'h16',
        name: 'Freehand LA',
        rating: 3,
        price: '€65/nuit',
        image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=500&h=300&fit=crop',
        description: 'Auberge tendance avec rooftop bar',
      },
    ],
  },
  {
    id: 'miami',
    name: 'Miami',
    region: 'usa',
    emoji: '🏖️',
    description: 'Ville balnéaire dynamique avec plages, Art Deco et vie nocturne électrique.',
    location: 'États-Unis, Floride - Coordonnées: 25.7617°N, 80.1918°W',
    climate: 'Tropical humide. Chaud toute l\'année 20-32°C. Saison humide juin-octobre.',
    bestTime: 'Novembre à avril (sec et doux)',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop',
    attractions: ['South Beach', 'Art Deco Historic District', 'Wynwood Walls', 'Vizcaya Museum'],
    hotels: [
      {
        id: 'h17',
        name: 'The Betsy',
        rating: 5,
        price: '€180/nuit',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=300&fit=crop',
        description: 'Hôtel de luxe avec art contemporain',
      },
      {
        id: 'h18',
        name: 'South Beach Hostel',
        rating: 3,
        price: '€45/nuit',
        image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=500&h=300&fit=crop',
        description: 'Auberge sur la plage',
      },
    ],
  },
]

export const getCountryById = (id: string): Country | undefined => {
  return COUNTRIES.find(c => c.id === id)
}

export const getCountriesByRegion = (
  region: 'africa' | 'europe' | 'usa'
): Country[] => {
  return COUNTRIES.filter(c => c.region === region)
}