import { useSelector } from "react-redux";
import { RootState } from "../../../Redux/store";

export const useLoading = (key: string) => {
  return useSelector((state: RootState) => state.loading.loadingStates[key]);
};

export const useError = (key: string) => {
  return useSelector((state: RootState) => state.loading.errorStates[key]);
};
