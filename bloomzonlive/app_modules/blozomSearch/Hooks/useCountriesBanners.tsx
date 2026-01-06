import { token } from '../../../configs/auth/token';
import { api, serverAddress } from '../../../configs/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
export interface CountryBannerProps {
    
        logo:any,
        name:string,
        titles:string[],
        productSampleImages:any[],
        backgroundImage:any,
      
}


const useCountriesBanners = () => {
  const [CountriesBanners, setCountriesBanners] = useState<CountryBannerProps[]>([
    {
      logo:require('../assets/us-logo.png'),
      name:'United State',
      titles:['Decrease import costs','Specialized craftsmanship','Convenient service'],
      productSampleImages:[require('../assets/us-sample1.jpeg'),require('../assets/us-sample2.jpeg')],
      backgroundImage:require('../assets/us.jpeg'),
    },
    {
      logo:require('../assets/china-logo.png'),
      name:'China',
      titles:['New Arrival','Fast delivery','Trade Free Zone'],
      productSampleImages:[require('../assets/laptop1.jpeg'),require('../assets/laptop2.jpeg')],
      backgroundImage:require('../assets/china-bg.jpeg'),
    },
    {
      logo:require('../assets/korea.jpeg'),
      name:'South Korea',
      titles:['K-Beauty','Leading brands','Taste Korea'],
      productSampleImages:[require('../assets/lotion2.jpeg'),require('../assets/lotion1.jpeg')],
      backgroundImage:require('../assets/lotionbg.jpeg'),
    },
    {
      logo:require('../assets/india.jpeg'),
      name:'India',
      titles:['Classic Collection','South Asian Design','Gorgeous Indian Attire'],
      productSampleImages:[require('../assets/ring2.jpeg'),require('../assets/ring1.jpeg')],
      backgroundImage:require('../assets/indian-bg.jpeg'),
    },{
      logo:require("../assets/japan-logo.png"),
      name:'Japan',
      titles:['Zen Esthetics','Japanese Flavour','Home Inspiration'],
      productSampleImages:[require('../assets/plate1.jpeg'),require('../assets/plat2.jpg')],
      backgroundImage:require('../assets/japans-bg.jpeg'),
    },{
      logo:require('../assets/italy-logo.jpeg'),
      name:'Italy',
      titles:['Italian Fashion','Boutique Wine','Home Solutions'],
      productSampleImages:[require('../assets/glassCup1.jpeg'),require('../assets/glassCup2.jpeg')],
      backgroundImage:require('../assets/italybg.jpeg'),
    },{
      logo:require('../assets/parkistan-logo.jpeg'),
      name:'Pakistan',
      titles:['Durable Teacher','Islamic Elegance','Essence of Himalaya'],
      productSampleImages:[require('../assets/parkistanp.jpeg'),require('../assets/glove1.jpeg')],
      backgroundImage:require('../assets/parkistanbg.jpeg'),
    },{
      logo:require('../assets/germany.png'),
      name:'Germany',
      titles:['Daily Essentials','Popular Consumer Goods','German'],
      productSampleImages:[require('../assets/germanyproduct1.jpeg'),require('../assets/germanyproduct2.jpeg')],
      backgroundImage:require('../assets/germanybg.jpeg'),
    },{
      logo:require("../assets/thailand.png"),
      name:'Thailand',
      titles:['Tropical Freshness','Thai Aroma','Rich Spices'],
      productSampleImages:[require('../assets/thailandproduct1.jpeg'),require('../assets/thailandproduct2.jpeg')],
      backgroundImage:require('../assets/thailandbg.jpeg'),
    },{
      logo:require('../assets/Indonesia.png'),
      name:'Indonesia',
      titles:['Natural Recipes','Tropical Essence','Indonesian Inspired'],
      productSampleImages:[require('../assets/IndonesiaProduct1.jpeg'),require('../assets/IndonesiaProduct2.jpeg')],
      backgroundImage:require('../assets/IndonesiaBg.jpeg')
    }
  ]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const fetchCountriesBanners = async () => {
    try {
      setLoading(true);
       
      // Handle response
     
    
        
     
    //   setCountriesBanners(response.data);
    } catch (err: any) {
      console.log(err);
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCountriesBanners();
  }, []);

  return { CountriesBanners, loading, error,fetchCountriesBanners }
};

export default useCountriesBanners;
