import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "../../../../constants/Colors";
import globStyle from "../../../../glob/style";
import { Feather, FontAwesome } from "@expo/vector-icons";
import { formatToNaira } from "../../../../logics/lib";
import { WinnersProduct } from "../interface";
import { User } from "../../../app.interface";
import { useDispatch, useSelector } from "react-redux";
import { blozomSearchState, setBottomSheet, setBottomSheetComponent } from "../../../../redux/slices/blozomSearchSlice";
import { BR } from "../../../../utils/height";
import MyButton from "../../../../utils/button";
import { formatToDollars } from "../../../../logics/format";
import moment from "moment";
import { BackgroundImage } from "react-native-elements/dist/config";
import { blozomTalentState, setCurrentListSelectorList, setSelectionHeading } from "../../../../redux/slices/bloomzonTalentSlice";
import { router } from "expo-router";
import Spinner from "util/custom/Spinner";
interface props {
  selected?: boolean;
  onSelectClick: () => void;
  product: WinnersProduct;
  user: User;
}
const NewPurchase: React.FC<props> = ({
  selected,
  onSelectClick,
  product,
  user,
}) => {
  const { deliverTo } = useSelector(
    (root: { blozomSearch: blozomSearchState }) => root.blozomSearch
  );
   
  
     const {productQuantity,productStyle}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent);
  const dispatch=useDispatch()

  const [buttonStatus,setButtonStatus]=useState<"processing" | "added">()
        const submit=()=>{
          setButtonStatus("processing");
          setTimeout(() => {
            setButtonStatus("added")
          }, 3000);
      
        }
  return (
    <View style={[styles.mainContainer]}>
      <View
        style={[
          globStyle.flexItem,
          globStyle.alignCenter,
          globStyle.flexBetween,
        ]}
      >
        <Text style={{ fontWeight: "bold", fontSize: 14 }}>New Purchase</Text>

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
      
      >

        <View style={[
          globStyle.flexItem,
          globStyle.flexStart,
          globStyle.alignCenter,
          globStyle.flexGap5,
        ]}>
        <Text style={{ fontSize: 20, fontWeight: 800, color: Colors.red }}>
          -{product.condition.new.percentOff}%
        </Text>
        <Text style={{ fontSize: 20, fontWeight: 800 }}>
          {formatToDollars(product.condition.new.price)}
        </Text>
        <Text style={{ fontSize: 15, fontWeight: 400 }}>
          ({formatToDollars(product.condition.new.price)}/Count)
        </Text>
</View>
        <Text style={{ color: Colors.color2 }}>
          Bloomzon Elite{" "}
          <Feather name="check-circle" color={Colors.yellow} size={14} />
        </Text>

        {product.condition.new.freeReturn && (
          <Text style={{ color: Colors.color2 }}>Free Return</Text>
        )}
        <BR height={1}/>


        {product.condition.new.freeReturn && (
          <Text style={{ color: Colors.gray }}>Free return</Text>
        )}
        <BR height={1}/>

        {product.condition.new.elitePrice && (
          <Text style={{ color: Colors.gray }}>Exclusive Elite price</Text>
        )}

        {product.FreeDeliver && (
          <Text style={{ color: Colors.gray,fontWeight:"bold" }}>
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

       {product.inStock && <Text style={{ fontWeight: "bold",color:Colors.color2 }}>In Stock</Text>}

        <BR height={10} />
        <MyButton
          style={{
            borderRadius: productStyle=='rounded' ? 40:5,
            borderWidth: 2,
            borderColor: Colors.lightGray,
            backgroundColor:'white',
            width: "100%",
            display:"flex",
            alignItems:"center",
            justifyContent:"space-between",
            flexDirection:"row"
          }}
          label="Select Quantify"
          onPress={()=>{
               dispatch(setBottomSheetComponent('select-quantity'))
                dispatch(setCurrentListSelectorList("12224444444425333333333333".split("").map((e,i)=>i+1)))
                dispatch(setSelectionHeading("Select Product Quantity"))
                dispatch(setBottomSheet(true));
          }}
        >
          
          <Text>{productQuantity|| "Select Quality"}</Text> <Feather size={14} name="chevron-down"/>
          
          </MyButton>

        <BR height={12} />
        <MyButton
        onPress={submit}
          style={{
            // borderRadius: 2,
            borderRadius: productStyle=='rounded' ? 40:5,

            backgroundColor:buttonStatus=='added'?Colors.gray:Colors.yellow,
            width: "100%",
          }}
          label="Add to cart"
        >
          
    <Text style={[{color:"white",fontWeight:"bold"}
     
    ]}>
        {!buttonStatus?"Add to cart":buttonStatus=="processing"?<Spinner color='white' size={15}/>:"Added to Cart"}
    </Text>
</MyButton>
        <BR height={12} />
        <MyButton
          style={{
            borderRadius: productStyle=='rounded' ? 40:5,

            backgroundColor:Colors.yellow,
            width: "100%",
          }}
          label="Buy Now"
          textStyle={{color:Colors.white}}
        />
        <BR height={12} />
        <MyButton
          style={{
            borderRadius: productStyle=='rounded' ? 40:5,

            borderWidth: 2,
            borderColor: Colors.yellow,
        
            width: "100%",
            backgroundColor:"rgb(255, 255, 255)",

          }}
          textStyle={{color:Colors.yellow}}
          label="Setup auto buy"
          onPress={()=>{
            console.log("pressed....")
            // navigation.navigate("AutoBuy" as never)
            router.push('/talent-catch-screens/auto-buy' as never)
          }}
        />
        <BR height={2} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    width: "100%",
    minHeight: 300,
    borderRadius: 16,
    borderColor: Colors.lightGray,
    borderWidth: 1,
    backgroundColor: Colors.lighterGray,
    padding: 14,
  },
});
export default NewPurchase;
