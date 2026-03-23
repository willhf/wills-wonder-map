export type Collection =
  | 'historic-florida'

export type CollectionDefinition = {
  id: Collection
  title: string
  description: string
  region: string
  bounds: {
    minLat: number
    maxLat: number
    minLng: number
    maxLng: number
  }
}

export const collections: CollectionDefinition[] = [
  {
    id: 'historic-florida',
    title: 'Historic Florida',
    description:
      'Legacy landmarks, gardens, forts, and coastal icons spread across Florida.',
    region: 'Florida Peninsula + Keys',
    bounds: {
      minLat: 24.3,
      maxLat: 30.9,
      minLng: -87.7,
      maxLng: -79.8,
    },
  },
]

export type Wonder = {
  id: string
  name: string
  lat: number
  lng: number

  // classification
  collections: Collection[]

  // metadata
  summary: string
  location?: string
  year?: number

  // optional enrichment
  image?: string
  links?: {
    tripAdvisor?: string
    googleMaps?: string
    wikipedia?: string
  }
}

export const wonders: Wonder[] = [
  {
    id: 'ringling-ca-dzan',
    name: "The Ringling and Ca' d'Zan",
    lat: 27.3818,
    lng: -82.5593,
    collections: ['historic-florida'],
    summary:
      "A bayfront Sarasota estate pairing the Ringlings' art museum campus with their lavish Venetian-inspired mansion.",
    location: 'Sarasota, FL',
    year: 1926,
    links: {
      tripAdvisor:
        'https://www.tripadvisor.com/Attraction_Review-g34618-d117349-Reviews-The_Ringling-Sarasota_Florida.html',
      googleMaps:
        'https://www.google.com/maps/search/?api=1&query=The%20Ringling%20Sarasota%20FL',
      wikipedia: 'https://en.wikipedia.org/wiki/Ringling_Museum_of_Art',
    },
  },
  {
    id: 'plant-museum',
    name: 'Henry B. Plant Museum',
    lat: 27.9464,
    lng: -82.4641,
    collections: ['historic-florida'],
    summary:
      'The former Tampa Bay Hotel, now home to the Henry B. Plant Museum and one of Florida’s most theatrical Gilded Age landmarks.',
    location: 'Tampa, FL',
    year: 1891,
    links: {
      tripAdvisor:
        'https://www.tripadvisor.com/Attraction_Review-g34678-d109450-Reviews-Henry_B_Plant_Museum-Tampa_Florida.html',
      googleMaps:
        'https://www.google.com/maps/search/?api=1&query=Henry%20B.%20Plant%20Museum%20Tampa%20FL',
      wikipedia: 'https://en.wikipedia.org/wiki/Henry_B._Plant_Museum',
    },
  },
  {
    id: 'morse-museum',
    name: 'Charles Hosmer Morse Museum',
    lat: 28.6009,
    lng: -81.3514,
    collections: ['historic-florida'],
    summary:
      'A Winter Park museum celebrated for its extraordinary Tiffany collection and refined early American decorative arts.',
    location: 'Winter Park, FL',
    year: 1942,
    links: {
      tripAdvisor:
        'https://www.tripadvisor.com/Attraction_Review-g34747-d253192-Reviews-The_Charles_Hosmer_Morse_Museum_Of_American_Art-Winter_Park_Florida.html',
      googleMaps:
        'https://www.google.com/maps/search/?api=1&query=Charles%20Hosmer%20Morse%20Museum%20Winter%20Park%20FL',
      wikipedia:
        'https://en.wikipedia.org/wiki/Charles_Hosmer_Morse_Museum_of_American_Art',
    },
  },
  {
    id: 'bok-tower',
    name: 'Bok Tower Gardens',
    lat: 27.9377,
    lng: -81.5778,
    collections: ['historic-florida'],
    summary:
      'A 1929 singing tower rising above serene gardens on one of the highest points in peninsular Florida.',
    location: 'Lake Wales, FL',
    year: 1929,
    links: {
      tripAdvisor:
        'https://www.tripadvisor.com/Attraction_Review-g34371-d109640-Reviews-Bok_Tower_Gardens-Lake_Wales_Florida.html',
      googleMaps:
        'https://www.google.com/maps/search/?api=1&query=Bok%20Tower%20Gardens%20Lake%20Wales%20FL',
      wikipedia: 'https://en.wikipedia.org/wiki/Bok_Tower_Gardens',
    },
  },
  {
    id: 'st-augustine-hotels',
    name: 'Ponce de Leon and Lightner',
    lat: 29.8909,
    lng: -81.3138,
    collections: ['historic-florida'],
    summary:
      'Two Henry Flagler-era St. Augustine showpieces that still define the city’s grand Gilded Age streetscape.',
    location: 'St. Augustine, FL',
    year: 1888,
    links: {
      tripAdvisor:
        'https://www.tripadvisor.com/Attraction_Review-g34599-d561304-Reviews-Historic_Tours_of_Flagler_College-St_Augustine_Florida.html',
      googleMaps:
        'https://www.google.com/maps/search/?api=1&query=Lightner%20Museum%20St.%20Augustine%20FL',
      wikipedia: 'https://en.wikipedia.org/wiki/Ponce_de_Leon_Hotel',
    },
  },
  {
    id: 'vizcaya',
    name: 'Vizcaya Museum and Gardens',
    lat: 25.7449,
    lng: -80.2105,
    collections: ['historic-florida'],
    summary:
      'An early-20th-century waterfront estate known for its European-inspired gardens and architecture.',
    location: 'Miami, FL',
    year: 1916,
    links: {
      tripAdvisor:
        'https://www.tripadvisor.com/Attraction_Review-g34438-d130345-Reviews-Vizcaya_Museum_and_Gardens-Miami_Florida.html',
      googleMaps:
        'https://www.google.com/maps/search/?api=1&query=Vizcaya%20Museum%20and%20Gardens%20Miami%20FL',
      wikipedia: 'https://en.wikipedia.org/wiki/Vizcaya_Museum_and_Gardens',
    },
  },
  {
    id: 'edison-ford',
    name: 'Edison and Ford Winter Estates',
    lat: 26.6401,
    lng: -81.8726,
    collections: ['historic-florida'],
    summary:
      'Riverside estates preserving the winter homes, labs, and gardens of Thomas Edison and Henry Ford.',
    location: 'Fort Myers, FL',
    year: 1885,
    links: {
      tripAdvisor:
        'https://www.tripadvisor.com/Attraction_Review-g34230-d145417-Reviews-Edison_and_Ford_Winter_Estates-Fort_Myers_Florida.html',
      googleMaps:
        'https://www.google.com/maps/search/?api=1&query=Edison%20and%20Ford%20Winter%20Estates%20Fort%20Myers%20FL',
      wikipedia: 'https://en.wikipedia.org/wiki/Edison_and_Ford_Winter_Estates',
    },
  },
  {
    id: 'stetson-mansion',
    name: 'Stetson Mansion',
    lat: 29.028,
    lng: -81.321,
    collections: ['historic-florida'],
    summary:
      'A lavish 1886 DeLand estate with high-Victorian detail, stained glass, and one of Florida’s most storied Gilded Age interiors.',
    location: 'DeLand, FL',
    year: 1886,
    links: {
      tripAdvisor:
        'https://www.tripadvisor.com/Attraction_Review-g34178-d2355042-Reviews-Stetson_Mansion-DeLand_Florida.html',
      googleMaps:
        'https://www.google.com/maps/search/?api=1&query=Stetson%20Mansion%20DeLand%20FL',
      wikipedia: 'https://en.wikipedia.org/wiki/Stetson_Mansion',
    },
  },
  {
    id: 'flagler-museum',
    name: 'Flagler Museum',
    lat: 26.7138,
    lng: -80.0488,
    collections: ['historic-florida'],
    summary:
      'Whitehall, Henry Flagler’s grand West Palm Beach estate, now preserved as one of Florida’s defining Beaux-Arts landmarks.',
    location: 'West Palm Beach, FL',
    year: 1902,
    links: {
      tripAdvisor:
        'https://www.tripadvisor.com/Attraction_Review-g34530-d109866-Reviews-Henry_Morrison_Flagler_Museum-Palm_Beach_Florida.html',
      googleMaps:
        'https://www.google.com/maps/search/?api=1&query=Flagler%20Museum%20West%20Palm%20Beach%20FL',
      wikipedia: 'https://en.wikipedia.org/wiki/Flagler_Museum',
    },
  },
]
