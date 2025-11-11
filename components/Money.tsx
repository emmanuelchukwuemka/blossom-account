import React from "react";
import { StyleSheet, Text, TextProps } from "react-native";

interface MoneyProps extends TextProps {
  amount: string | number;
  currency: string;
  decimalPlaces?: number;
}

const Money: React.FC<MoneyProps> = ({
  amount,
  currency,
  decimalPlaces = 2,
  style,
  ...props
}) => {
  const formatAmount = () => {
    const numericAmount =
      typeof amount === "string" ? parseFloat(amount) : amount;
    const formattedAmount = numericAmount.toFixed(decimalPlaces);
    return `${currency}${formattedAmount}`;
  };

  return (
    <Text style={styles.default} {...props}>
      {formatAmount()}
    </Text>
  );
};

const styles = StyleSheet.create({
  default: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
  },
});

export default Money;
