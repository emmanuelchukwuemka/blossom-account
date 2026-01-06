import { RotationGestureHandler } from "react-native-gesture-handler"
import { numberToRoman } from "../../../logics/date"
import { WinnersProduct } from "../productDetails/interface"
import { sizeType } from "../productDetails/main"
const sizes={
    "ASIAN": [225, 230, 235, 240, 245, 250, 255, 260],
    "EU": [36, 36.5, 37.5, 38, 38.5, 39, 40, 40.5],
    "US": [5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9],
    "CHINA": [225, 230, 235, 240, 245, 250, 255, 260],
    "UK": [3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5]
  }
export default sizes
  

  export const getCountrySizes=(ctr:sizeType,product?:WinnersProduct)=>{
    
    try{
switch (ctr) {
    case "EUROPE":
      
     return   sizes.EU.map((e)=>{
      const e_=Math.floor(e);
            const rom=numberToRoman(e_)
            return {
                name:e.toString(),
                left:(product?.SizesManager as any)?.[rom]||0,
              }
          
        })
        break;
        case "ASIAN":
           return sizes.ASIAN.map((e)=>{
     const e_=Math.floor(e);

                const rom=numberToRoman(e_)
                
                return {
                    name:e.toString(),
                    left:(product?.SizesManager as any)?.[rom]||0,
                  }
              
            })
        break;
        case "CHINA":
          return sizes.CHINA.map((e)=>{
    const  e_=Math.floor(e);

               const rom=numberToRoman(e_)
               
               return {
                   name:e.toString(),
                   left:(product?.SizesManager as any)?.[rom]||0,
                 }
             
           })
       break;
       case "UK":
        return sizes.UK.map((e)=>{
const   e_=Math.floor(e);

             const rom=numberToRoman(e_)
             
             return {
                 name:e.toString(),
                 left:(product?.SizesManager as any)?.[rom]||0,
               }
           
         })
     break;
     case "US":
      return sizes.US.map((e)=>{
const e_=Math.floor(e);

           const rom=numberToRoman(e_)
           
           return {
               name:e.toString(),
               left:(product?.SizesManager as any)?.[rom]||0,
             }
         
       })
   break;
//    case "ASIAN":
//     return sizes.ASIAN.map((e)=>{
// e=Math.floor(e);

//          const rom=numberToRoman(e_)
         
//          return {
//              name:e.toString(),
//              left:(product?.SizesManager as any)?.[rom]||0,
//            }
       
    //  })
 break;

    default:
        return []
        break;
}
    }
    catch(err:any){
      console.log("Error",err.message)
      return []
    }
   
  }