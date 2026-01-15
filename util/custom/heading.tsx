import React from "react";
import { Text } from "react-native";

const Heading:React.FC<{children:React.ReactNode,style?:any}> = ({ children, style }) => {
  return (
    <Text style={[{ paddingLeft: 10, paddingTop: 10, fontSize: 16 }, style]}>
      {children}
    </Text>
  );
};
export default Heading