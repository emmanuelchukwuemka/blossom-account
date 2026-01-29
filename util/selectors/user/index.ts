import { RootState } from "Redux/store";

export const selectUserId = (state: RootState) => state.appState.userID;
