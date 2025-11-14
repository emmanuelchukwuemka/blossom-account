import {Product} from './products.interface';



const productImages = [
  "https://example.com/images/product1.jpg",
  "https://example.com/images/product2.jpg",
  "https://example.com/images/product3.jpg",
  "https://example.com/images/product4.jpg",
  "https://example.com/images/product5.jpg",
];

export const generateProducts = (count: number): Product[] => {
    const products: Product[] = [];

    // for (let i = 0; i < count; i++) {
    //   const product: Product = {
    //     title: faker.commerce.productName(),
    //     price: faker.commerce.price({
    //       min:20,
    //       max:50,
    //       symbol:''
    //     }),
    //     categoryId: Date.now(),
    //     country: faker.location.country(),
    //     address: faker.location.streetAddress(),
    //     type: faker.commerce.productMaterial(),
    //     description: faker.commerce.productDescription(),
    //     rate: [
    //       {
    //         personName: faker.person.fullName(),
    //         personUid: Date.now().toString(),
    //         personProfilePicture: faker.image.avatar(),
    //         ratedAt: faker.date.recent().toISOString(),
    //         rating: faker.helpers.arrayElement([1, 2, 3, 4, 5]),
    //       },
    //     ],
    //     discount: faker.number.int({ min: 5, max: 50 }),
    //     ProductId:  Date.now().toString(),
    //     presentationVideo: faker.internet.url(),
    //     website: faker.internet.url(),
    //     images: faker.image.url(),
       
    //   };
  
    //   products.push(product);
    // }
  
    return products;
  };

  export const g_=generateProducts