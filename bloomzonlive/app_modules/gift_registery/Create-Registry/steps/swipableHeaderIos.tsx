import React, { useMemo, useState, useEffect } from "react";
import { View, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Step1 from "./step1";
import Step2 from "./step2";
import Step3 from "./step3";
import Step4 from "./step4";
import { blozomRegistryState, setCurrentStepIndex } from "../../../../redux/slices/giftRegistrySlice";
import { Colors } from "../../../../constants/Colors";
import Box from "util/custom/box";

const steps = [
  { key: "step1", component: <Step1 /> },
  { key: "step2", component: <Step2 /> },
  { key: "step3", component: <Step3 /> },
  { key: "step4", component: <Step4 /> },
];

const RegistrySwipableHeadingTaps = () => {
  const [activeStep, setActiveStep] = useState(0);
  const { currentStepIndex } = useSelector(
    (state: { blozomRegistry: blozomRegistryState }) => state.blozomRegistry
  );
  const dispatch = useDispatch();

  useEffect(() => {
    setActiveStep(currentStepIndex - 1);
  }, [currentStepIndex]);

  return (
    <View style={{ flex: 1 }}>
      {/* Dots Navigation */}
      <Box flexDirection="row" justifyContent="center" style={{ gap: 8, paddingVertical: 10 }}>
        {steps.map((_, index) => (
          <TouchableOpacity
            key={index}
            style={{
              width: 13,
              height: 13,
              borderRadius: 6.5,
              backgroundColor: activeStep === index ? Colors.color2 : Colors.lightGray,
            }}
         onPress={() => dispatch(setCurrentStepIndex(index + 1))}
          />
        ))}
      </Box>

      {/* Render Active Step */}
      <View style={{ flex: 1 }}>{steps[activeStep].component}</View>
    </View>
  );
};

export default RegistrySwipableHeadingTaps;
