import { faker } from '@faker-js/faker';
import { WinnersProduct, conditionDetails, SizesManager, Review, productColors } from './interface'; // Adjust the path as needed
import { g_ } from '../../blozomSearch/staticData/productsGenerator';
import { random } from 'lodash';
import { User } from '../../app.interface';
import { videoSource } from '../../blozomSearch/components/LearnMoreVideo';


const generateReviews = (count: number): Review[] =>
  Array.from({ length: count }, () => ({
    rating: faker.number.float({ min: 1, max: 5 }),
    text: faker.lorem.sentence(),
    ratedAt: faker.date.past().toISOString(),
    person: {
      name: faker.person.fullName(),
      avatar: faker.image.avatar(),
      userId: faker.string.uuid(),
    },
  }));


export const productGenerator = (len: number): WinnersProduct[] => {
  const generateConditionDetails = (): conditionDetails => ({
    price: faker.number.float({ min: 10, max: 500 }),
    percentOff: faker.number.int({ min: 0, max: 70 }),
    typicalPriceInLast90Days: faker.number.float({ min: 15, max: 550 }),
    freeReturn: faker.datatype.boolean(),
    elitePrice: faker.datatype.boolean(),
  });

  const generateSizesManager = (): SizesManager => ({
    S: faker.number.int({ min: 0, max: 50 }),
    M: faker.number.int({ min: 0, max: 50 }),
    L: faker.number.int({ min: 0, max: 50 }),
    XL: faker.number.int({ min: 0, max: 50 }),
    XXL: faker.number.int({ min: 0, max: 50 }),
    XXXL: faker.number.int({ min: 0, max: 50 }),
    XXXXL: faker.number.int({ min: 0, max: 50 }),
    XXXXXL: faker.number.int({ min: 0, max: 50 }),
  });


  return Array.from({ length: len }).map((_) => ({
...g_(10)[0],
shippingCost:0,
 sizeGuide:0, 
 deliveryTime:0,
 percentageOff:random(10,50),
 style:"Oversized",
 freeShipping:false,
 flatRate:10,
    id: Date.now(),
    name: faker.commerce.productName(),
    price: faker.number.float({ min: 10, max: 500 }).toString(),
    description: faker.lorem.sentences(2),
    winnerId:Date.now(),
    type: faker.helpers.arrayElement(['fashion', 'invention']),
    SizesManager: generateSizesManager(),
    FreeDeliver: faker.datatype.boolean()
      ? {
          date: faker.date.future().toISOString(),
          time: `${faker.number.int({ min: 1, max: 12 })}:${faker.number.int({ min: 0, max: 59 })}`,
          withing: `${faker.number.int({ min: 1, max: 5 })}hr`,
        }
      : null,
    condition: {
      new: generateConditionDetails(),
      used: generateConditionDetails(),
      minor: generateConditionDetails(),
      moderate: generateConditionDetails(),
    },
    BoughtTogether: Array.from({ length: faker.number.int({ min: 1, max: 5 }) }, () =>
      faker.commerce.productName()
    ),
    FeaturesAndDetails: Array.from({ length: faker.number.int({ min: 5, max: 10 }) }, () =>
      faker.lorem.sentence()
    ),
    productionInformation: {
      brand: faker.company.name(),
      model: faker.vehicle.model(),
    },
    videos: Array.from({ length: faker.number.int({ min: 0, max: 3 }) }, () =>
      faker.internet.url()
    ),
    photos: Array.from({ length: faker.number.int({ min: 3, max: 7 }) }, () =>
      faker.image.url()
    ),
    reviews: generateReviews(faker.number.int({ min: 1, max: 10 })),
    Gallery: Array.from({ length: faker.number.int({ min: 5, max: 10 }) }, () => ({
      url: faker.internet.url(),
      type: faker.helpers.arrayElement(['photo', 'video']),
    })),
    productColors:[1,2,3,4,5].map((_,i)=>({
      price: faker.number.float({ min: 10, max: 500}),
      subPrice: faker.number.float({ min: 5, max: 400 }),
      imageUrl: faker.image.url({}),
      videoUrl: faker.datatype.boolean() ? faker.internet.url() : undefined,
      inStock: ["YES", "NO"][Math.floor(random(0,1))],
      colorName: faker.color.human(), // Generates names like "Red", "Blue"
      color: faker.color.rgb(), // Can also use faker.color.hex() or faker.color.hsl()
      productId: faker.string.uuid(),
    }))




  }));
};







export function generateFakeStores(count = 10,user:User) {
  const stores = [];

  for (let i = 0; i < count; i++) {
    const store = {
      id: random(1000,9999),
      store_owner_id:user.id,
      type: ["clothing", "electronics", "groceries"][Math.floor(random(0,2))],
      location: faker.address.countryCode(),
      service: faker.commerce.department(),
      rating_score: random(1,5).toFixed(1), // Random rating between 3.0 to 5.0
      timely_delivery: `${faker.number.int({ min: 90, max: 100 })}%`, // Random timely delivery percentage
      response_time: `${faker.number.int({ min: 1, max: 24 })}h`, // Random response time in hours
      revenue: faker.number.int({ min: 10000, max: 1000000 }),
      floor_space: `${faker.number.int({ min: 500, max: 5000 })} sqft`,
      staffs: faker.number.int({ min: 5, max: 50 }),
      highlight: faker.company.catchPhrase(),
      videos:[videoSource],
      photos:  Array.from({ length: faker.number.int({ min: 3, max: 7 }) }, () =>
        faker.image.url()
      ),
      reviews: generateReviews(Math.floor(random(3,7))),
      gallery:   Array.from({ length: faker.number.int({ min: 3, max: 7 }) }, () =>
        faker.image.url()
      )
    };

    stores.push(store);
  }

  return stores;
}