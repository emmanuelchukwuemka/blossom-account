import { TouchableOpacity } from "react-native";
import { memo, useEffect, useMemo, useState } from "react";
import { Box } from "native-base";
import { useDispatch, useSelector } from "react-redux";

import Step1 from "./step1";
import Step2 from "./step2";
import Step3 from "./step3";
import Step4 from "./step4";

import { Colors } from "../../../../constants/Colors";
import {
  blozomRegistryState,
  setCurrentStepIndex,
} from "../../../../redux/slices/giftRegistrySlice";

const RegistrySwipableHeadingTaps = () => {
  const dispatch = useDispatch();

  const { currentStepIndex } = useSelector(
    (root: { blozomRegistry: blozomRegistryState }) => root.blozomRegistry
  );

  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(currentStepIndex - 1);
  }, [currentStepIndex]);

  const routes = useMemo(
    () => [
      { key: "step1", title: "Step1" },
      { key: "step2", title: "Step2" },
      { key: "step3", title: "Step3" },
      { key: "step4", title: "Step4" },
    ],
    []
  );

  const handleSelect = (i: number) => {
    setIndex(i);
    dispatch(setCurrentStepIndex(i + 1));
  };

  const renderScene = () => {
    switch (index) {
      case 0:
        return <Step1 />;
      case 1:
        return <Step2 />;
      case 2:
        return <Step3 />;
      case 3:
        return <Step4 />;
      default:
        return <Step1 />;
    }
  };

  return (
    <Box>
      {/* Top step indicators */}
      <Box flexDirection="row" justifyContent="center" style={{ gap: 6 }}>
        {routes.map((_, i) => {
          const active = index === i;
          return (
            <TouchableOpacity
              key={i}
              onPress={() => handleSelect(i)}
              style={{
                width: 13,
                height: 13,
                borderRadius: 6.5,
                backgroundColor: active ? Colors.color2 : Colors.lightGray,
              }}
            />
          );
        })}
      </Box>

      {/* Content for the selected step */}
      <Box mt={4}>{renderScene()}</Box>
    </Box>
  );
};

export default memo(RegistrySwipableHeadingTaps);
