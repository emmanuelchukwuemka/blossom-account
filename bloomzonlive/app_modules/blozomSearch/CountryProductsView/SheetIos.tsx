import React, { memo, useCallback, useEffect } from 'react';
import { Modal, Text, View, StyleSheet, TouchableWithoutFeedback, KeyboardAvoidingView, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { blozomSearchState, setBottomSheet } from '../../../redux/slices/blozomSearchSlice';
import CountrySelector from './CountrySelector';
import LearnMoreAboutGlobalSupplyNetwork from '../components/LearnMore';
import StateSelector from '../components/navigation-compoenents/selectState';
import CategoriesSelector from '../components/categories-component/CategoriesSelector';
import CategoriesSelectorModel from '../components/categories-component/CategorySelectorModel';
import { SourcingPreference } from '../components/navigation-compoenents/sourcingPreference';
import { SourcingPreferenceIndustry } from '../components/navigation-compoenents/sourcingPreferenceIndustry';
import DeliverTo from '../components/navigation-compoenents/deliverTo';
import CountrySelectorDeliverTo from './CountrySelectorDeliverTo';
import ViewControls from '../../bloomzontalent/talent/sheet-components/viewControls';
import AddReview from '../../bloomzontalent/talent/components/reviews/addMyReview';
import ReadReviews from '../../bloomzontalent/talent/components/reviews/readReview';
import EpisodeItemOptions from '../../bloomzontalent/talent/components/EpisodeItemOption';
import SelectQuantity from '../../bloomzontalent/productDetails/components/SelectQuantity';
import SelectShipping from '../components/SelectShipping';
import PickupAddresses from '../../bloomzontalent/productDetails/components/PickupAddresses';
import SizeGuide from '../../bloomzontalent/productDetails/components/SizeGuide';
import DatePickerComponent from '../../../utils/DatePicker';
import MaterialsList from '../../bloomzontalent/productDetails/components/customized-sub-component/MaterialsList';
import RegistryCategoriesSelector from '../../gift_registery/components/RegistryCategoriesSelector';
import DatePickerDefault from '../../../utils/DatePickerDefault';
import AutoCompleteAddress from '../../gift_registery/Create-Registry/steps/autoCompleteAddress';
import GetUserFullAddress from '../../../utils/GetUserFullAddress';
import ChangeVisibility from '../../gift_registery/ManageMyRegsitry/ChangeVisibility';
import CreateThankYouMessage from '../../gift_registery/ManageMyRegsitry/Bottom-componets-sheet/CreateThankYouMessage';
import CreateCustomizedRegistry from '../../gift_registery/components/CreateCustomizedRegistry';
import ShowSelectedProducts from '../../gift_registery/ManageMyRegsitry/Bottom-componets-sheet/ShowSelectedProducts';
import ImageSearchResult from '../../SearchBar-Audio-Image/ImageSearchResult';
import BarcodeSearchResult from '../../SearchBar-Audio-Image/BarcodeSearchResult';
import AddToRegistry from '../../gift_registery/components/AddToRegistry';
import CollectCardDetails from '../../payments/screens/collectCardDetails';
import RegistryProductsFilter from '../components/ProductsFilter';
export type sheetComponentNamesProps='state-selector'|'category-selector'| 'country-selector' | 'LearnMoreAboutGlobalSupplyNetwork' | 'others' | string | 'sourcing-preference' | 'sourcing-preference-industry' | 'deliver-to' | 'country-selector-deliver-to' | 'ViewControls' | "add-review" | "video-reviews" |"episode-item-options" | 'select-quantify' | 'size-guide' | 'date-picker' |'registry-categories-selector'|'get-user-full-address' | 'create-thankyou-message' | 'show-selected-products' | "image-search-result" | 'barcode-search-result'  | "add-to-registry" | 'collect-card-details' | 'registry-products-filter';
export const sheetComponentNames:sheetComponentNamesProps= 'country-selector';


const SheetIos: React.FC = () => {
  const { bottomSheet, bottomSheetComponent } = useSelector((root: { blozomSearch: blozomSearchState }) => root.blozomSearch);
  const dispatch = useDispatch();

  const Content = useCallback(() => {
    switch (bottomSheetComponent as sheetComponentNamesProps) {
      case 'country-selector-deliver-to':
        return <CountrySelectorDeliverTo/>
      break;
      case 'country-selector':
        return <CountrySelector />
        break;
      case 'LearnMoreAboutGlobalSupplyNetwork':
return <LearnMoreAboutGlobalSupplyNetwork/>
        break
        case "category-selector":
return <CategoriesSelectorModel isInModel/>
        break;
        case 'state-selector':
          return <StateSelector/>
        break;
        case 'sourcing-preference':
          return <SourcingPreference/>
        break;
        case 'sourcing-preference-industry':
          return <SourcingPreferenceIndustry />
          break;
        case 'deliver-to':
          return <DeliverTo/>
        break;
        case "ViewControls":
          return <ViewControls/>
        break;
        case 'add-review':
          return <AddReview/>
        break;
        case 'video-reviews':
          return <ReadReviews/>
        break;
        case "episode-item-options":
        return <EpisodeItemOptions/>
        break
        case 'select-quantity':
         return  <SelectQuantity/>
        break;
        case "select-shipping":
          return <SelectShipping/>
        break;
        case "pickup-address":
return <PickupAddresses/>
        break;
        case "size-guide":
return <SizeGuide/>
        break;
        case "date-picker":
          return <DatePickerComponent/>
          break;
          case "date-picker-default":
            return <DatePickerDefault/>
            break;
        case 'material-list':
         return <MaterialsList/>
        break;
        case 'registry-categories-selector':
        return <RegistryCategoriesSelector/>
        break
        case 'auto-complete-address':
          return <AutoCompleteAddress/>
       break;
       case 'get-user-full-address':
return <GetUserFullAddress/>
        break
        case 'change-registry-visibility':
return <ChangeVisibility/>
          break;
          case 'create-thankyou-message':

            return <CreateThankYouMessage/>
          break;
          case 'create-customized-registry':
            return <CreateCustomizedRegistry/>
            break;
           case 'show-selected-products':
            return <ShowSelectedProducts/>
            break;
            case "image-search-result":
              return <ImageSearchResult/>
             break;
             case 'barcode-search-result':
              return <BarcodeSearchResult/>
             break;
             case 'add-to-registry':
            return <AddToRegistry/>
          break;
          case 'collect-card-details':
            return <CollectCardDetails/>
            break;
          case 'registry-products-filter':
          return <RegistryProductsFilter/>
          break;
      default:
        
        return <Text>Nothing to see here....</Text>
    }
  },[bottomSheetComponent])

  return (
  
    <Modal
      visible={bottomSheet}
      animationType="slide"
 
      transparent={true}
      onRequestClose={() => dispatch(setBottomSheet(false))}
    >
      <TouchableWithoutFeedback onPress={() => dispatch(setBottomSheet(false))}>
        <View style={styles.overlay} />

      </TouchableWithoutFeedback>
      <View style={styles.modalContent}>
      <KeyboardAvoidingView behavior="padding"  keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}>

        <Content />
    </KeyboardAvoidingView>

      </View>
    </Modal>
  );
};

export default memo(SheetIos);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dark overlay
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    maxHeight:'96%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});
