import { View, Text, StyleSheet } from "react-native";
import { ScrollView } from "react-native-virtualized-view";
import Header from "../../components/TermsHeader";
import TermsSection from "../../components/TermsSection";
import { M } from "../../components/Styles/style";
import { GENERAL } from "bloomzonlive/app_modules/bloomzon-trueview/constant/colors";
import SearchInputDefault from "bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault";
import useNavHeight from "bloomzonlive/hooks/useNavHeight";
import { Colors } from "bloomzonlive/constants/Colors";

const Terms = () => {
  const h=useNavHeight();
  return (
    <View style={{ flex: 1,backgroundColor:Colors.white }}>
      <View style={{height:h,backgroundColor:GENERAL}}/>
      <View style={{
        backgroundColor:GENERAL,
        paddingBottom:10
      }}>

      <SearchInputDefault allowBack />
      
      </View>

      <ScrollView style={styles.scrollview}>
        <Text style={styles.mainTitle}>
          AGREEMENT TO TERMS AND CONDITIONS BETWEEN USERS AND BLOOMZON.COM
        </Text>

        <TermsSection title="SECTION 1: General Terms">
          <Text style={styles.text}>
            These Terms of Use constitute a legally binding agreement made
            between you and Bloomzon.com...
          </Text>
        </TermsSection>

        <TermsSection title="SECTION 1.1: User Representations">
          <Text style={styles.text}>● All registration information you submit will be true...</Text>
          <Text style={styles.text}>● You will maintain the accuracy of such information...</Text>
          <Text style={styles.text}>● You have the legal capacity to comply...</Text>
        </TermsSection>

        <TermsSection title="SECTION 1.2: User Registration">
          <Text style={styles.text}>
            You may be required to register with the Site...
          </Text>
        </TermsSection>

        <TermsSection title="SECTION 1.3: Prohibited Activities & Payments">
          <Text style={styles.text}>
            We accept PAYPAL, MASTER CARD, VISA, VERVE...
          </Text>
        </TermsSection>

        <TermsSection title="SECTION 13.4: Delivery / Shipping Fee">
          <Text style={styles.text}>
            We make efforts to deliver goods within estimated time frame...
          </Text>
        </TermsSection>

        <TermsSection title="SECTION 13.5: Returns & Refunds">
          <Text style={styles.text}>
            All sales are final and no refund will be issued...
          </Text>
        </TermsSection>

        <TermsSection title="SECTION 14–20: Legal & Liability">
          <Text style={styles.text}>
            WARRANTIES, DISCLAIMER, LIMITATION OF LIABILITY...
          </Text>
        </TermsSection>

        <View style={{ marginBottom: M(0.5) }} />
      </ScrollView>
    </View>
  );
};

export default Terms;
const styles = StyleSheet.create({
  scrollview: {
    paddingHorizontal: M(0.03),
    paddingBottom: M(0.8),
  },
  mainTitle: {
    fontWeight: "bold",
    fontSize: 15,
    marginVertical: M(0.02),
    textAlign: "center",
  },
  text: {
    fontSize: 13,
    marginVertical: M(0.01),
    color: "#374151",
    lineHeight: 18,
  },
});
