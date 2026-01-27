import React, { useCallback, useState } from 'react'
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native'
import CategoryButton from '../../bloomzontalent/store/filters/categoryButton'
import InputWithTitle from '../Create-Registry/steps/inputWithTitle'
import { BR } from '../../../utils/height'
import CheckBox from '../../../utils/CheckBox'
import MyButton from '../../../utils/button'
import globStyle, { screenPadding } from '../../../glob/style'
import { formatToDollars } from '../../../logics/format'
import { Colors } from '../../../constants/Colors'
import { giftCardFundsProps } from '../registery.interface'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { getErrorMessage, parse } from '../../../logics/date'
import { setSelectionHeading } from '../../../redux/slices/bloomzonTalentSlice'
import { api } from '../../../configs/api'
import { blozomRegistryState } from '../../../redux/slices/giftRegistrySlice'
import { useDispatch, useSelector } from 'react-redux'
import useUser from '../../blozomSearch/Hooks/useUser'
import { setBottomSheet, setBottomSheetComponent } from '../../../redux/slices/blozomSearchSlice'
import SheetIos from '../../blozomSearch/CountryProductsView/SheetIos'
import { useFocusEffect } from 'expo-router'
import Spinner from 'util/custom/Spinner'

const ContributeToGiftCard = () => {
  const {currentRegistryData}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
  const {user}=useUser()

    const amounts = [10, 20, 30, 40, 50];

    const [amount, setAmount] = useState<number>();
    const [username, setUsername] = useState<string>(user?.first_name||"");
    const [message, setMessage] = useState<string>("");
    const [ShareMyAddress, setShareMyAddress] = useState<boolean>(false);
    const [giftcardfunds, setGiftcardfunds] = useState<giftCardFundsProps>();

    const [amountError, setAmountError] = useState<string>("");
    const [usernameError, setUsernameError] = useState<string>("");
    const [messageError, setMessageError] = useState<string>("");

    useFocusEffect(
        useCallback(() => {
            (async function () {
                const json = await AsyncStorage.getItem("contributeGiftCardFunds");
                if (json) setGiftcardfunds(parse(json));
            })();
        }, [])
    );

    const validateInputs = () => {
        let valid = true;

        if (!amount) {
            setAmountError("Amount is required");
            valid = false;
        } else {
            setAmountError("");
        }

        if (!username.trim()) {
            setUsernameError("Name is required");
            valid = false;
        } else {
            setUsernameError("");
        }

        if (!message.trim()) {
            setMessageError("Message is required");
            valid = false;
        } else {
            setMessageError("");
        }

        return valid;
    };
    const [loading,setLoading]=useState<boolean>(false);
    const dispatch=useDispatch();
    const handleContribute =async () => {
        if (validateInputs()) {
            // alert("fire")
            // console.log("navigation fired2",navigation.getState())
            try{
            console.log("request sent")
            setLoading(true)
const res=await api.post("/registry-app/GiftCardFunds/add-funds",{ giftCardId:giftcardfunds?.id, username, userId:user?.id||0, profilePic:"", amountFunded:amount, registryId:currentRegistryData?.id||"" });
//update funds of gift card to be - of the amount after deduction
if(res.status<210 && res.status > 200){
const res2=await api.put(`/registry-app/GifCardFunds/update/${giftcardfunds?.id||""}`,{
    ...giftcardfunds,
    amountContributed:(giftcardfunds?.amountContributed||0)+(amount||0)
});
setGiftcardfunds({
    ...giftcardfunds,
    amountContributed:(giftcardfunds?.amountContributed||0)+(amount||0)
} as giftCardFundsProps);
// Alert.alert(
//     currentRegistryData?.thankYouMessage.title||"Success", currentRegistryData?.thankYouMessage.message||"Operation successful", [
//                 {
//                   text: "Noted",
//                   onPress: () => navigation.goBack(),
//                   isPreferred: true,
//                 }]);

dispatch(setBottomSheetComponent("collect-card-details"))
dispatch(setBottomSheet(true));
console.log("finished")
}
        }
        catch(Err:any){
Alert.alert("Error",getErrorMessage(Err));
        }
        finally{
            setLoading(false)
        }
            // Handle the contribution logic
        }
    };

    return (
<>
        <ScrollView style={{ padding: screenPadding }}>
                  <KeyboardAvoidingView behavior="padding"  keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}>
            
            <BR height={50} />
            <View style={[globStyle.flexItem, globStyle.alignCenter, globStyle.flexCenter]}>
                <Image
                    style={{ width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.color2 }}
                    source={giftcardfunds?.image_url ? { uri: giftcardfunds.image_url } : require("../../../assets/images/react-logo.png")}
                />
            </View>
            <View>
                <Text style={{ fontWeight: "bold", fontSize: 20,textAlign:"center" }}>{giftcardfunds?.title} {formatToDollars(giftcardfunds?.goal||0)}</Text>
                <Text style={{textAlign:"center"}}>{giftcardfunds?.comments}</Text>
            </View>
            <BR height={10} />
            <ScrollView horizontal>
                {amounts.map((e, i: number) => (
                    <CategoryButton
                        style={{ marginLeft: 5 }}
                        key={i}
                        click={() => {
                            setAmount(e);
                        }}
                        name={formatToDollars(e)}
                    />
                ))}
            </ScrollView>

            <InputWithTitle
                value={(amount || "").toString()}
                name="Amount"
                subName="You are sending the recipient these funds in the form of a Bloomzon electronic gift card. You are not sending cash to the recipient."
                type="number"
                placeholder="Enter amount"
                error={amountError}
                onTextChange={(value) => {
                    setAmount(Number(value));
                }}
            />

            <BR height={20} />
            <InputWithTitle
                value={username}
                name="From"
                placeholder="Add your name"
                error={usernameError}
                onTextChange={(e) => {
                    setUsername(e);
                }}
            />
            <BR height={20} />
            <InputWithTitle
                value={message}
                onTextChange={(value) => {
                    setMessage(value);
                }}
                placeholder="Enter message"
                type="textarea"
                name="Gift message"
                error={messageError}
            />
            <BR height={20} />
            <View>
                <CheckBox
                    title={<Text>{'Share my default shipping address with the registrant for their thank you list'}</Text>}
                    onPress={() => {
                        setShareMyAddress(!ShareMyAddress);
                    }}
                    checked={ShareMyAddress}
                />
            </View>
            <BR height={50} />
            <MyButton style={{ backgroundColor: loading? Colors.gray:Colors.yellow }} onPress={handleContribute}>
                {loading ? <Text>Processing <Spinner size={20} color={Colors.white}/></Text>:<Text style={{ width: "100%", textAlign: "center", color: Colors.white, fontWeight: "bold" }}>
                    Contribute 
                </Text>}
            </MyButton>
            <BR height={50} />
            </KeyboardAvoidingView>
        </ScrollView>
        {Platform.OS=="ios" && <SheetIos/>}
        </>
    );
};

export default ContributeToGiftCard;
