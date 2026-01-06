import { faker } from "@faker-js/faker";

// Define imageProps interface
export interface imageProps {
  name: string;
  alt: string;
  src: string;
  sizes: string[];
}

// Define countries interface
export interface countries {
  name: string;
  culturalPicture: imageProps[];
  listText: string[];
  heading: string;
  description: string;
  website: string;
}

// Predefined Cultural Images
const culturalImages = [
  { 
    name: "Eiffel Tower", 
    alt: "Eiffel Tower in France", 
    src:"../assets/countrySample.png", 
    sizes: ["400x400"] 
  },
  { 
    name: "Great Wall", 
    alt: "Great Wall of China", 
    src:"../assets/countrySample.png", 
    sizes: ["400x400"] 
  },
  { 
    name: "Statue of Liberty", 
    alt: "Statue of Liberty in the USA", 
    src:"../assets/countrySample.png", 
    sizes: ["400x400"] 
  },
  { 
    name: "Mount Fuji", 
    alt: "Mount Fuji in Japan", 
    src:"../assets/countrySample.png", 
    sizes: ["400x400"] 
  },
  { 
    name: "Taj Mahal", 
    alt: "Taj Mahal in India", 
    src:"../assets/countrySample.png", 
    sizes: ["400x400"] 
  }
  
]

// Generate Random Countries Function
export const generateCountries = (count: number): countries[] => {
  const countryData: countries[] = [];

  for (let i = 0; i < count; i++) {
    const randomImages: imageProps[] = Array.from({ length: 2 }, () =>
      faker.helpers.arrayElement(culturalImages)
    );

    const country: countries = {
      name: faker.location.country(),
      culturalPicture: randomImages,
      listText: [
        faker.lorem.sentence(),
        faker.lorem.sentence(),
        faker.lorem.sentence(),
      ],
      heading: faker.lorem.words(4),
      description: faker.lorem.paragraph(),
      website: faker.internet.url(),
    };

    countryData.push(country);
  }

  return countryData;
};

// Example usage

