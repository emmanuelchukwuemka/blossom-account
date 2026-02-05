// src/store/deviceSlice.ts
import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface DeviceData {
  type: string;
  name: string;
  linked: boolean;
}

export interface DeviceSliceData {
  deviceData: DeviceData;
}

const initialState: DeviceSliceData = {
  deviceData: {
    type: "",
    name: "",
    linked: true,
  }
};

export const deviceSlice = createSlice({
  name: 'deviceSlice',
  initialState,
  reducers: {
    setDeviceData: (state, action: PayloadAction<DeviceData>) => {
      state.deviceData = action.payload;
    },
    resetDeviceDataState: () => initialState,
  },
});

export const {
  setDeviceData,
  resetDeviceDataState,
} = deviceSlice.actions;

export default deviceSlice.reducer;