import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "../../../../constants/Colors";
import globStyle from "../../../../glob/style";
import { Feather, FontAwesome } from "@expo/vector-icons";
import { formatToNaira } from "../../../../logics/lib";
import { WinnersProduct } from "../interface";
import { User } from "../../../app.interface";
import { useSelector } from "react-redux";
import { blozomSearchState } from "../../../../redux/slices/blozomSearchSlice";
import { BR } from "../../../../utils/height";
import MyButton from "../../../../utils/button";
import moment from "moment";
import { formatToDollars } from "../../../../logics/format";
import Spinner from 'util/custom/Spinner';
interface props {
  selected?: boolean;
  onSelectClick: () => void;
  product: WinnersProduct;
  user: User;
}
const UsePurchase: React.FC<props> = ({
  selected,
  onSelectClick,
  product,
  user,
}) => {
  const { deliverTo } = useSelector(
    (root: { blozomSearch: blozomSearchState }) => root.blozomSearch
  );
  const [showButton,setShowButton]=useState<boolean>(false);
   const [buttonStatus,setButtonStatus]=useState<"processing" | "added">()
      const submit=()=>{
        setButtonStatus("processing");
        setTimeout(() => {
          setButtonStatus("added")
        }, 3000);
      }
  return (
    <Pressable onPress={()=>setShowButton(!showButton)} style={[styles.mainContainer]}>
      <View
        style={[
          globStyle.flexItem,
          globStyle.alignCenter,
          globStyle.flexBetween,
        ]}
      >
        <Text style={{ fontWeight: "bold", fontSize: 14 }}>Buy Used - Good Condition</Text>

        <TouchableOpacity
          onPress={onSelectClick}
          style={{
            borderColor: Colors.yellow,
            
            borderWidth: 2,
            padding: 0,
            borderRadius: "50%",
            width: 22,
            height: 22,
            display: "flex",
            alignContent: "center",
            alignItems: "center",
            flexDirection: "row",
          }}
        >
          <View style={{ maxWidth: "80%", marginLeft: 3 }}>
            {selected ? (
              <FontAwesome color={Colors.yellow} size={14} name="circle" />
            ) : (
              <FontAwesome size={14} name="circle-o" color={Colors.yellow} />
            )}
          </View>
        </TouchableOpacity>
      </View>

      <View
        style={[
          globStyle.flexItem,
          globStyle.flexStart,
          globStyle.alignCenter,
          globStyle.flexGap5,
        ]}
      >
        <Text style={{ fontSize: 20, fontWeight: 800, color: Colors.red }}>
          -{product.condition.used.percentOff}%
        </Text>
        <Text style={{ fontSize: 20, fontWeight: 800 }}>
          {formatToDollars(product.condition.used.price)}
        </Text>
        </View>
        
        
      
        

        <Text style={{ color: Colors.color2 }}>
          Bloomzon Elite{" "}
          <Feather name="check-circle" color={Colors.color2} size={20} />
        </Text>

        {product.condition.used.freeReturn && <Text style={{ color: Colors.color2 }}>
         Free return {" "}
          {/* <Feather name="check-circle" color={Colors.color2} size={20} /> */}
        </Text>}

        {product.condition.new.freeReturn && (
          <Text style={{ color: Colors.color2 }}>Free Return</Text>
        )}

        {product.condition.new.elitePrice && (
          <Text style={{ color: Colors.gray }}>Exclusive Elite price</Text>
        )}
        {product.FreeDeliver && (
          <Text style={{ color: Colors.gray }}>
                       {moment(product.FreeDeliver.date).format('dddd, MMMM D')} {moment(product.FreeDeliver.time, 'HH:mm').format('hh:mm A')} other withing{" "}
                       <Text style={{ fontSize: 12, color: Colors.color2 }}>
                         {product.FreeDeliver.withing}
                       </Text>
          </Text>
        )}

       
<View style={[globStyle.flexItem]}>
          <Feather />
          <Text >
            Ship from nearby <Feather name="chevron-down" />
          </Text>
        </View>

           <View style={[globStyle.flexItem]}>
          <Feather />
          <Text style={{color:Colors.color2}}>
            Deliver to {user.name} - {deliverTo?.country?.name}{" "}
            {deliverTo?.zipCode}
          </Text>
        </View>

        <Text style={{ fontWeight: "bold" ,color:Colors.green}}>In Stock</Text>

    
        <BR height={2} />
        {showButton && <MyButton
        onPress={submit}
          style={{
            borderRadius: 2,
           backgroundColor:buttonStatus=='added'?Colors.gray:Colors.yellow,
            width: "100%",
          }}
          label="Add to cart"
        >
          
    <Text style={[{color:"white",fontWeight:"bold"}
     
    ]}>
        {!buttonStatus?"Add to cart":buttonStatus=="processing"?<Spinner color='white' size={15}/>:"Added to Cart"}
    </Text>
</MyButton>}
      </Pressable>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    width: "100%",
    minHeight: 100,
    borderRadius: 16,
    borderColor: Colors.lightGray,
    borderWidth: 1,
    backgroundColor: Colors.lighterGray,
    padding: 14,
  },
});
export default UsePurchase;
