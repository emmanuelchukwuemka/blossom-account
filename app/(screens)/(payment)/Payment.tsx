import {
  ActivityIndicator,
  Alert,
  AppState,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather, FontAwesome, Ionicons } from "@expo/vector-icons";
import { useLoading } from "util/hooks/loader/Index";
import { setLoading } from "Redux/slices/loader/loading.slice";
import { useDispatch, useSelector } from "react-redux";
import { selectCartTotalValue } from "util/selectors/cart";
import * as Linking from "expo-linking";
import {
  formatCardNumber,
  formatExpiryDate,
} from "util/payment/formatCardInput";
import PaymentService from "services/payment";
import { clearCart, removeFromCart } from "Redux/slices/cart/cart.slice";
import { RootState } from "Redux/store";
import { useLocalSearchParams } from "expo-router";

const Payment = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const dispatch = useDispatch();

  const checkoutCart = useSelector(
    (state: RootState) => state.cartV2.checkoutCart
  );
  const totalValue = useSelector(selectCartTotalValue("checkoutCart"));
  const userID = useSelector((data: any) => data.appState.userID);
  //const userEmail = useSelector((state: any) => state.userEmail);
  const [cardNumber, setCardNumber] = useState("");
  const [name, setName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCVV] = useState("");
  const [pin, setPIN] = useState("");
  const [otp, setOTP] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [stage, setStage] = React.useState(null);
  //const [isDefaultCard, setIsDefaultCard] = React.useState(false);
  const createPayment = useLoading("createTxn");
  const [month, year] = expiry.split("/");
  //const [txnRef, setTxnRef] = useState("");
  const sanitizedCardNumber = cardNumber.replace(/\s+/g, "");
  const orderData = params.orderData
    ? JSON.parse(params.orderData as string)
    : null;

  console.log("Order data in payment:", orderData);

  const handleCardNumberChange = (text: string) => {
    const digitsOnly = text.replace(/\D/g, "").slice(0, 19);
    setCardNumber(digitsOnly);
  };

  React.useEffect(() => {
    if (stage?.status === "success") {
      // Remove purchased items from mainCart
      checkoutCart.forEach((item) => {
        dispatch(
          removeFromCart({
            cartType: "mainCart",
            cartItemId: item.id,
          })
        );
      });

      // Clear temporary carts
      dispatch(clearCart("checkoutCart"));
      dispatch(clearCart("instantCart"));
    }
  }, [stage?.status]);

  React.useEffect(() => {
    const handleReturnFromPayment = (event: { url: string }) => {
      console.log("Deep link received:", event.url);

      try {
        if (event.url.startsWith("bloomzon://payment-callback")) {
          const url = new URL(event.url);
          const status = url.searchParams.get("status");
          const reference = url.searchParams.get("reference");

          if (status === "success") {
            setStage({ status: "success", reference });
          } else {
            setStage({ status: "error", message: "Payment failed" });
          }
        }
      } catch (error) {
        console.error("Error parsing URL:", error);
      }
    };

    const subscription = Linking.addEventListener(
      "url",
      handleReturnFromPayment
    );

    // Also check if app was opened with a deep link
    Linking.getInitialURL().then((url) => {
      if (url) {
        handleReturnFromPayment({ url });
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  React.useEffect(() => {
    const checkPaymentStatus = async () => {
      if (stage?.reference && stage?.status !== "success") {
        console.log("Checking payment status for:", stage?.reference);

        try {
          const currentReference = stage?.reference;
          const result = await PaymentService.verifyPaymentByReference(
            currentReference,
            "test"
          );

          // Only update if references match
          if (
            result.success &&
            result.data?.status === "success" &&
            result.data?.reference === currentReference
          ) {
            setStage({ status: "success", reference: currentReference });
            console.log("Payment verified successfully");
          }
        } catch (error) {
          console.error("Error checking payment:", error);
        }
      }
    };

    const subscription = AppState.addEventListener("change", (nextAppState) => {
      if (nextAppState === "active") {
        checkPaymentStatus();
      }
    });

    return () => subscription.remove();
  }, [stage?.status]);

  // components
  const CardComponent = () => {
    const createTxnRef = async () => {
      // alert(userEmail);
      // // Validate fields in this specific order
      // if (!userEmail) {
      //   return Alert.alert("", "User email is required");
      // }

      if (!userID) {
        return Alert.alert("", "User id is required");
      }

      if (!totalValue || totalValue <= 0) {
        return Alert.alert("", "Enter a valid amount to pay");
      }

      if (!sanitizedCardNumber || sanitizedCardNumber.length < 13) {
        return Alert.alert("", "Enter a valid card number");
      }

      if (!name || name.trim().length < 2) {
        return Alert.alert("", "Enter the cardholder's full name");
      }

      if (!month || parseInt(month) < 1 || parseInt(month) > 12) {
        return Alert.alert("", "Enter a valid expiry month (1-12)");
      }

      if (!year || year.length !== 2) {
        return Alert.alert("", "Enter a valid 2-digit expiry year");
      }

      if (!cvv || cvv.length < 3) {
        return Alert.alert("", "Enter a valid CVV");
      }

      dispatch(setLoading(["createTxn", true]));

      try {
        const result = await PaymentService.initializePayment({
          email: "tester@bloomzon.com",
          amount: totalValue,
          card_number: sanitizedCardNumber,
          cardholder_name: name,
          cvv: cvv,
          expiry_month: month,
          expiry_year: year,
          mode: "test",
          metadata: {
            order_id: orderData?.order_number,
            order_ref: orderData?.order_ref,
            user_id: userID,
            currency: orderData?.currency,
          },
        });

        if (result.data) {
          setStage(result.data);
          console.log("Card res=>:", result.data);
        } else {
          console.error("Card validation failed:", result.message);
        }
        return result;
      } catch (error: any) {
        console.error("Payment failed:", error.message);
      } finally {
        dispatch(setLoading(["createTxn", false]));
      }
    };

    return (
      <ScrollView>
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Card Number</Text>
          <View style={styles.inputBox}>
            <TextInput
              style={styles.input}
              placeholder="0000 0000 0000 0000 0000"
              keyboardType="numeric"
              value={formatCardNumber(cardNumber)}
              editable={!createPayment}
              onChangeText={handleCardNumberChange}
              maxLength={23}
            />
          </View>
        </View>

        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Cardholder Name</Text>
          <View style={styles.inputBox}>
            <TextInput
              style={styles.input}
              placeholder="Name on the card"
              keyboardType="default"
              value={name}
              editable={!createPayment}
              onChangeText={setName}
            />
          </View>
        </View>

        {/* Expiry Date */}
        <View style={[styles.sideBySide, styles.inputWrapper]}>
          <View style={styles.sideBySideItem}>
            <Text style={styles.label}>Expiry Date</Text>
            <View style={styles.inputBox}>
              <TextInput
                style={styles.input}
                placeholder="MM/YY"
                keyboardType="numeric"
                value={expiry}
                editable={!createPayment}
                onChangeText={(text) => setExpiry(formatExpiryDate(text))}
                maxLength={5}
              />
            </View>
          </View>

          <View style={styles.sideBySideItem}>
            <Text style={styles.label}>CVV</Text>
            <View style={styles.inputBox}>
              <TextInput
                style={styles.input}
                placeholder="***"
                keyboardType="numeric"
                value={cvv}
                editable={!createPayment}
                onChangeText={setCVV}
                maxLength={3}
              />
              <Ionicons name={"card-outline"} size={20} color={"#adb5bd"} />
            </View>
          </View>
        </View>

        {/* <Checkbox
          checked={isDefaultCard ? true : false}
          onChange={handlePress}
          color={COLORS.appColor}
          disabled={createPayment}
          label={"Set as default payment source"}
          size={20}
        /> */}

        {createPayment ? (
          <View style={styles.button}>
            <ActivityIndicator color={"#fff"} />
          </View>
        ) : (
          <TouchableOpacity onPress={createTxnRef} style={styles.button}>
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    );
  };

  const PinComponent = () => {
    const validatePaymentPin = async () => {
      if (!stage?.reference || pin.length < 3) {
        return Alert.alert("", "Please enter a valid payment info");
      }
      dispatch(setLoading(["createTxn", true]));
      try {
        const result = await PaymentService.validatePin({
          stage: "submit_pin",
          reference: stage.reference,
          pin: pin,
          mode: "test",
        });

        if (result.data) {
          setStage(result.data);
          console.log("PIN res=>:", result.data);
        } else {
          console.error("PIN validation failed:", result.message);
        }
        return result;
      } catch (error: any) {
        console.error("PIN validation error:", error.message || error);
      } finally {
        dispatch(setLoading(["createTxn", false]));
      }
    };

    return (
      <>
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Enter PIN</Text>
          <View style={styles.inputBox}>
            <TextInput
              style={styles.input}
              placeholder="- - - -"
              keyboardType="numeric"
              value={pin}
              editable={!createPayment}
              onChangeText={setPIN}
              maxLength={4}
            />
          </View>
        </View>

        {createPayment ? (
          <View style={[styles.button, { marginTop: 10 }]}>
            <ActivityIndicator color={"#fff"} />
          </View>
        ) : (
          <TouchableOpacity
            onPress={validatePaymentPin}
            style={[styles.button, { marginTop: 10 }]}
          >
            <Text style={styles.buttonText}>Verify PIN</Text>
          </TouchableOpacity>
        )}
      </>
    );
  };

  const OtpComponent = () => {
    const validateOtp = async () => {
      if (!stage?.reference || otp.length < 4) {
        return Alert.alert("", "Please enter a valid payment info");
      }

      dispatch(setLoading(["createTxn", true]));
      try {
        const result = await PaymentService.validateOtp({
          stage: "submit_otp",
          reference: stage.reference,
          otp: otp,
          mode: "test",
        });

        if (result.data) {
          setStage(result.data);
          console.log("OTP res=>:", result.data);
        } else {
          console.error("OTP validation failed:", result.message);
        }
        return result;
      } catch (error: any) {
        console.error("OTP validation failed:", error.message);
      } finally {
        dispatch(setLoading(["createTxn", false]));
      }
    };

    return (
      <>
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Enter OTP</Text>
          <View style={styles.inputBox}>
            <TextInput
              style={[styles.input, { fontSize: 20 }]}
              placeholder="- - - - - -"
              keyboardType="numeric"
              value={otp}
              editable={!createPayment}
              onChangeText={setOTP}
              maxLength={6}
            />
          </View>
        </View>

        {createPayment ? (
          <View style={[styles.button, { marginTop: 10 }]}>
            <ActivityIndicator color={"#fff"} />
          </View>
        ) : (
          <TouchableOpacity
            onPress={validateOtp}
            style={[styles.button, { marginTop: 10 }]}
          >
            <Text style={styles.buttonText}>
              Confirm Payment ({totalValue})
            </Text>
          </TouchableOpacity>
        )}
      </>
    );
  };

  const PhoneComponent = () => {
    const validatePaymentPhone = async () => {
      if (!stage.reference || phoneNumber.length < 10) {
        return Alert.alert("", "Please enter a valid payment info");
      }

      dispatch(setLoading(["createTxn", true]));

      try {
        const result = await PaymentService.validatePhone({
          stage: "submit_phone",
          reference: stage.reference,
          phone: phoneNumber,
          mode: "test",
        });

        if (result.data) {
          setStage(result.data);
          console.log("Phone res=>:", result.data);
        } else {
          console.error("Phone validation failed:", result.message);
        }
        return result;
      } catch (error: any) {
        console.error("Phone validation error:", error.message || error);
      } finally {
        dispatch(setLoading(["createTxn", false]));
      }
    };

    return (
      <>
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Enter Phone Number</Text>
          <View style={styles.inputBox}>
            <TextInput
              style={[styles.input, { fontSize: 20 }]}
              placeholder=""
              keyboardType="numeric"
              value={phoneNumber}
              editable={!createPayment}
              onChangeText={setPhoneNumber}
              maxLength={15}
            />
          </View>
        </View>

        {createPayment ? (
          <View style={[styles.button, { marginTop: 10 }]}>
            <ActivityIndicator color={"#fff"} />
          </View>
        ) : (
          <TouchableOpacity
            onPress={validatePaymentPhone}
            style={[styles.button, { marginTop: 10 }]}
          >
            <Text style={styles.buttonText}>Confirm Phone number</Text>
          </TouchableOpacity>
        )}
      </>
    );
  };

  const BankAuthComponent = () => {
    const openPaymentGateway = async () => {
      try {
        // Update status to waiting first
        setStage((prevStage) => ({
          ...prevStage,
          status: "waiting",
        }));

        const canOpen = await Linking.canOpenURL(stage?.url);

        if (!canOpen) {
          throw new Error("Cannot open payment gateway URL");
        }

        await Linking.openURL(stage?.url);
      } catch (error) {
        console.error("Failed to open payment gateway:", error);
        alert("Cannot open payment gateway. Please try again.");

        // Reset status on error
        setStage((prevStage) => ({
          ...prevStage,
          status: "pending",
        }));
      }
    };

    return (
      <>
        <View
          style={[
            styles.inputWrapper,
            {
              alignSelf: "center",
              justifyContent: "center",
              alignItems: "center",
            },
          ]}
        >
          <View style={{ marginVertical: 10, alignItems: "center" }}>
            <FontAwesome name={"bank"} size={50} color={"#adb5bd"} />
          </View>
          <Text style={{ fontSize: 20, color: "#fe6d73" }}>
            Bank Authentication
          </Text>
          <Text style={{ fontSize: 13, marginVertical: 6 }}>
            You will be redirected to your bank to complete payment
          </Text>
        </View>

        <TouchableOpacity onPress={openPaymentGateway} style={styles.button}>
          <Text style={styles.buttonText}>Proceed to Bank</Text>
        </TouchableOpacity>
      </>
    );
  };

  const WaitAuthComponent = () => {
    return (
      <>
        <View style={[styles.inputWrapper, { alignSelf: "center" }]}>
          <View style={{ marginVertical: 10, alignItems: "center" }}>
            <ActivityIndicator size={"large"} color={"teal"} />
          </View>
          <Text style={{ fontSize: 20, color: "#665252ff" }}>
            Waiting for approval
          </Text>
        </View>
      </>
    );
  };

  const SuccessComponent = () => {
    return (
      <>
        <View style={[styles.inputWrapper, { alignSelf: "center" }]}>
          <View style={{ marginVertical: 10, alignItems: "center" }}>
            <Feather name={"check-circle"} size={50} color={"#adb5bd"} />
          </View>
          <Text style={{ fontSize: 20, color: "teal" }}>
            Payment successful
          </Text>
          <Text style={{ fontSize: 12, marginVertical: 6 }}>
            Your order has been received
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => router.dismissTo("/home")}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Done</Text>
        </TouchableOpacity>
      </>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#f48c06" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.cardBody}>
        {stage === null && CardComponent()}
        {stage && stage?.status === "send_pin" && PinComponent()}
        {stage && stage?.status === "send_otp" && OtpComponent()}
        {stage && stage?.status === "send_phone" && PhoneComponent()}
        {stage && stage?.status === "open_url" && BankAuthComponent()}
        {stage && stage?.status === "waiting" && WaitAuthComponent()}
        {stage && stage?.status === "success" && SuccessComponent()}
      </View>
    </SafeAreaView>
  );
};

export default Payment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
    backgroundColor: "#fff",
  },
  backButton: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#222",
  },
  cardBody: {
    backgroundColor: "#fff",
    marginHorizontal: 10,
    padding: 10,
  },
  amount: {
    fontSize: 20,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 12,
    height: 50,
  },
  inputWrapper: {
    margin: 5,
    //alignItems: "center",
  },
  label: {
    fontSize: 14,
    marginVertical: 4,
  },
  input: {
    flex: 1,
    height: 42,
    fontSize: 16,
  },
  logo: {
    width: 40,
    height: 30,
    marginLeft: 10,
  },
  sideBySide: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sideBySideItem: {
    width: "47%",
  },
  button: {
    backgroundColor: "#f48c06",
    //width: '100%',
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
    height: 55,
    marginVertical: 15,
  },
  buttonText: {
    color: "#fff",
    letterSpacing: 0.5,
    fontWeight: "500",
  },
});
