import { RootState } from "Redux/store";

export const selectCurrency = (state: RootState) => {
  return state.appState?.userCurrency;
};
