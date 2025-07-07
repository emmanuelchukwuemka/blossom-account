export const generateRandom = (maxLimit = 10)=>{
    let rand = Math.random() * maxLimit;
  
  
    rand = Math.floor(rand); // 99
  
    return rand;
  }
 
  export const shuffle = (array) => {
    const newArray = [...array];
  
    newArray.reverse().forEach((item, index) => {
        const j = Math.floor(Math.random() * (index + 1));
        [newArray[index], newArray[j]] = [newArray[j], newArray[index]];
    });
  
    return newArray;
  };


  export const  randomArrayShuffle=(array)=>{
    var currentIndex = array.length, temporaryValue, randomIndex;
    while (0 !== currentIndex) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex -= 1;
      temporaryValue = array[currentIndex];
      array[currentIndex] = array[randomIndex];
      array[randomIndex] = temporaryValue;
    }
    return array;
  }
  