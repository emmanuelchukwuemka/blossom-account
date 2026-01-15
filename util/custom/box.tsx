import React from "react";
import { View, ViewStyle } from "react-native";

type Spacing = number | string;

interface BoxProps {
  children?: React.ReactNode;
  style?: ViewStyle;

  // layout
  flex?: number;
  flexDirection?: ViewStyle["flexDirection"];
  alignItems?: ViewStyle["alignItems"];
  justifyContent?: ViewStyle["justifyContent"];

  // size
  width?: number ;
  height?: number;

  // colors
  bg?: string;
  backgroundColor?: string;

  // border
  borderWidth?: number | string;
  borderColor?: string;
  borderBottomWidth?: number | string;

  // spacing (NativeBase-like)
  p?: Spacing;
  pt?: Spacing;
  pb?: Spacing;
  pl?: Spacing;
  pr?: Spacing;
  px?: Spacing;
  py?: Spacing;

  m?: Spacing;
  mt?: Spacing;
  mb?: Spacing;
  ml?: Spacing;
  mr?: Spacing;
  mx?: Spacing;
  my?: Spacing;
}

const spacingValue = (v?: Spacing) => {
  if (v === undefined) return undefined;
  if (typeof v === "number") return v;
  const n = Number(v);
  return isNaN(n) ? undefined : n * 4; // NativeBase scale: "3" -> 12px
};

const Box: React.FC<BoxProps> = ({
  children,
  style,

  flex,
  flexDirection,
  alignItems,
  justifyContent,

  width,
  height,

  bg,
  backgroundColor,

  borderWidth,
  borderColor,
  borderBottomWidth,

  p,
  pt,
  pb,
  pl,
  pr,
  px,
  py,

  m,
  mt,
  mb,
  ml,
  mr,
  mx,
  my,
}) => {
  const computedStyle: ViewStyle = {
    flex,
    flexDirection,
    alignItems,
    justifyContent,

    width,
    height,

    backgroundColor: bg || backgroundColor,

    borderWidth: borderWidth ? Number(borderWidth) : undefined,
    borderColor,
    borderBottomWidth: borderBottomWidth
      ? Number(borderBottomWidth)
      : undefined,

    // padding
    padding: spacingValue(p),
    paddingTop: spacingValue(pt ?? py),
    paddingBottom: spacingValue(pb ?? py),
    paddingLeft: spacingValue(pl ?? px),
    paddingRight: spacingValue(pr ?? px),

    // margin
    margin: spacingValue(m),
    marginTop: spacingValue(mt ?? my),
    marginBottom: spacingValue(mb ?? my),
    marginLeft: spacingValue(ml ?? mx),
    marginRight: spacingValue(mr ?? mx),
  };

  return <View style={[computedStyle, style]}>{children}</View>;
};

export default Box;
