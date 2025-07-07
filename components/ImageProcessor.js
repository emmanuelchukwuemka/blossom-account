 export const getMultipleImage =(images)=>{
      
      var strArray = String(images).split(",");
   
     const obj = strArray.map((x , index)=>({id:index+1,imgUrl:x}))
     return obj;
  }

  export const getMultipleImageArray =(images)=>{
      
   var strArray = String(images).split(",");

  return strArray;
}

  export const getOneImage = (images)=>{
 
     var strArray = String(images).split(",");
     return strArray[0].toString();
  }