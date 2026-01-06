import React, { memo } from 'react'
import { BR } from '../../../../utils/height';
import { Text, View } from 'react-native';
import CategoryButton from '../../store/filters/categoryButton';
import { Colors } from '../../../../constants/Colors';
import globStyle, { screenPadding } from '../../../../glob/style';

interface props{
  setDeliveryType:(e:"Delivery" | "Pickup")=>void
  deliveryType:"Delivery" | "Pickup"
}
const DeliveryTypeButtons:React.FC<props> = ({deliveryType,setDeliveryType}) => {
  return (
<>
<BR height={10} />
      <View style={{ backgroundColor: "white", padding: screenPadding }}>
        <Text style={{ color: Colors.color2 }}>
          Get <Text style={{ fontWeight: "bold" }}>8$ bonus</Text> when you
          reload <Text style={{ fontWeight: "bold" }}>$100 or more</Text> to
          your giftcard ballance [restriction applied]
        </Text>
        <BR height={4} />
        <View style={[{ gap: 10, alignItems: "center" }, globStyle.flexItem]}>
          <CategoryButton
            style={[
              deliveryType === "Delivery"
                ? { borderColor: Colors.red, borderWidth: 1, color: Colors.red }
                : {},
              { borderRadius: 30, padding: 10 },
            ]}
            name="Delivery"
            click={() => {
              setDeliveryType("Delivery");
            }}
          />

          <CategoryButton
            style={[
              deliveryType === "Pickup"
                ? { borderColor: Colors.red, borderWidth: 1, color: Colors.red }
                : {},
              { borderRadius: 30, padding: 10 },
            ]}
            name="Pickup"
            click={() => {
              setDeliveryType("Pickup");
            }}
          />
        </View>
      </View>
</>
  )
}

export default memo(DeliveryTypeButtons)