import { sheetComponentNames, sheetComponentNamesProps } from './../../app_modules/blozomSearch/CountryProductsView/SheetIos';
import { Category } from '../../app_modules/blozomSearch/Hooks/useCategories';
import { Country } from '../../app_modules/blozomSearch/Hooks/useCountries';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface blozomSearchState {
  selectedCountry:Country | null,
  selectedCategory:Category | null,
  bottomSheet:boolean
  bottomSheetComponent:sheetComponentNamesProps,
  searchKeywords:string,
  fireSearch:string | number,
  deliverTo:{country:Country | null,zipCode:string} | null
}

const initialState: blozomSearchState = {
  selectedCountry: null,
  selectedCategory:null,
  bottomSheet:false,
  bottomSheetComponent:'country-selector',
  searchKeywords:'',
  fireSearch:'',
  deliverTo:null
};
const blozomSearchSlice = createSlice({
  name: 'blozomSearch',
  initialState,
  reducers: {
    setSelectedCountry: (state, action: PayloadAction<Country | null>) => {
      state.selectedCountry = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<Category | null>) => {
      state.selectedCategory = action.payload;
    },
    setBottomSheet:(state,action:PayloadAction<boolean>)=>{
      state.bottomSheet = action.payload;
    },
    setBottomSheetComponent:(state,action:PayloadAction<sheetComponentNamesProps>)=>{
      state.bottomSheetComponent = action.payload;
    },
    setSearchKeywords:(state,action:PayloadAction<string>)=>{
      state.searchKeywords = action.payload;
    },
    setFireSearch:(state,action:PayloadAction<string | number>)=>{
      state.fireSearch = action.payload;
    },
    setDeliverTo:(state,action:PayloadAction<{country:Country | null,zipCode:string} | null>)=>{
state.deliverTo=action.payload
    }
  },
});

export const {
   setSelectedCountry,
   setSelectedCategory,
   setBottomSheet,
   setBottomSheetComponent,
   setSearchKeywords,
   setFireSearch,
   setDeliverTo
 } = blozomSearchSlice.actions;
export default blozomSearchSlice.reducer;
