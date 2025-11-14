import React from 'react';
import { Image, Text, View } from 'react-native';
import globStyle, { width } from '../../../../glob/style';
import CategoryButton from '../../../bloomzontalent/store/filters/categoryButton';
import { useDispatch, useSelector } from 'react-redux';
import { blozomRegistryState, setEditableGiftFund, setMyShoppingList } from '../../../../redux/slices/giftRegistrySlice';
import { useToast } from 'native-base';
import { giftCardFundsProps, giftCategoryProps } from '../../registery.interface';
import { router } from 'expo-router';
type GiftCardFundsCardProps = {
  data: giftCardFundsProps;
};
const GiftCardFundsCard: React.FC<GiftCardFundsCardProps> = ({ data }) => {
  const size = width / 2;
  const {myShoppingList}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
const dispatch=useDispatch();
const toast=useToast()
const existInList=myShoppingList.filter((e)=>e?.id?.toString()==data?.id?.toString()).length>0
  return (
    <View style={{ padding: 10 }}>
      <View style={[globStyle.flexItem, globStyle.flexCenter]}>
        <Image
          source={{
            uri: data.image_url || 'https://res.cloudinary.com/dms52tipw/image/upload/v1739181192/Shop_by_age_vldm10.png',
          }}
          style={{ width: size, height: size, borderRadius: size / 2 }}
        />
      </View>

      <Text style={{ textAlign: 'center', fontWeight: 'bold', padding: 10, fontSize: 16 }}>
        {data.title}
      </Text>
      <Text style={{ paddingHorizontal: 17, textAlign: 'center' }}>{data.comments}</Text>
      <View style={[globStyle.flexItem, globStyle.flexCenter, { padding: 10 }]}>
        <CategoryButton
          click={() => {
            if(existInList){
              dispatch(setEditableGiftFund(data as giftCardFundsProps))
              router.push("/registry-screens/create-gift-funds" as never)
              return 
            }
            toast.show({title:"Gift card added to your list successfully"})
            dispatch(setMyShoppingList([...myShoppingList,{id:data?.id?.toString(),type:"giftCard",quantity:1}]))
          }}
          name={!existInList? "Add to Gift List":"Edit"}
          text_style={{textAlign:"center"}}
          style={{ borderRadius: 10,width:"60%",padding:10 }}
        />
      </View>
    </View>
  );
};

export default GiftCardFundsCard;
