import React, { useEffect, useMemo, useRef, useState } from "react";
import { Animated, Text, View } from "react-native";
import ProductInfoCard from "./ProductInfoCard";
import { Product } from "../../types/product.interface";

interface Props {
  products: Product[];
  tab: "live1" | "live2";
  setTab: (t: "live1" | "live2") => void;
  secondsToSlide: number;
}

const SlidingProductCards: React.FC<Props> = ({
  products,
  tab,
  setTab,
  secondsToSlide,
}) => {
  const [index, setIndex] = useState(0);
  const translateY = useRef(new Animated.Value(0)).current;
  const [heights, setHeights] = useState<{ [key: string]: { height: number } }>({});

const cardHeight:number=useMemo(()=>{
    return ((heights[index+"data"]||170) as any)?.height
},[index,heights]);
  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (index + 1) % products.length;
const nextHeight = nextIndex==3 ? heights[nextIndex + "data"]?.height : cardHeight;
      Animated.timing(translateY, {
        toValue: -nextIndex * nextHeight,
        duration: 400,
        useNativeDriver: true,
      }).start(() => {
        setIndex(nextIndex);
      });
    }, secondsToSlide * 1000);

    return () => clearInterval(timer);
  }, [secondsToSlide, index, products.length]);
  return (
    <View style={{ overflow: "hidden",height:170 }}>
      {products.length > 1 ? 
      <Animated.View style={{ transform: [{ translateY }] }}>
        
        {products.map((p,index) => (
            <View key={p.id} style={{height:cardHeight}}>
          <ProductInfoCard key={p.id} product={p} tab={tab} setTab={setTab}
            onLayout={(e) => setHeights((prev)=>{
                return {
                    ...prev,
                    [index+"data"]:{height:e}
                }
            })}

          />
          </View>
        ))}
      </Animated.View>:<View style={{height:170,display:'flex',alignItems:'center',justifyContent:"center"}}>
<Text style={{textAlign:"center",padding:20,fontSize:10,color:"grey",fontStyle:"italic"}}>No product selected by the host</Text>
        </View>
}
    </View>
  );
};

export default SlidingProductCards;
