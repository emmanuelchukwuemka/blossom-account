import React, { useEffect, useMemo, useState } from 'react'
import { Alert, Modal, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { BR } from '../../../../utils/height'
import globStyle, { screenPadding } from '../../../../glob/style'
import { Colors } from '../../../../constants/Colors'
import InputWithTitle from './inputWithTitle'
import MyButton from '../../../../utils/button'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setCurrentStepIndex, setRegistryFormData } from '../../../../redux/slices/giftRegistrySlice'
import { registry } from '../../registery.interface'
import useUser from 'bloomzonlive/hooks/useUser'
import { CommonUser } from 'bloomzonlive/app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice'
import RNDateTimePicker from '@react-native-community/datetimepicker'
import { MaterialIcons } from '@expo/vector-icons'
import moment from 'moment'
import { fireAfterStop } from 'bloomzonlive/logics/lib'

interface props {
  editabledata?: registry,
  onEditChange?: (registryData: registry) => void
}

const Step1: React.FC<props> = ({ editabledata, onEditChange }) => {
  const dispatch = useDispatch();
  const { user } = useUser();
  const { currentStepIndex } = useSelector((root: { blozomRegistry: blozomRegistryState }) => root.blozomRegistry)
  const { currentRegistryCategory } = useSelector(
    (root: { blozomRegistry: blozomRegistryState }) => root.blozomRegistry
  );

  const [collectedData, setCollectedData] = useState<registry>(editabledata ? { ...editabledata } : {
    ownerId: (user as CommonUser).id.toString(),
    firstAndLastName: user?.first_name + " " + user?.last_name,
    name: currentRegistryCategory?.name,
    date: '',
    tags: [],
    city: '',
    state: '',
    deliveryAddress: '',
    shareMyAddressWithSellers: false,
    letAdditionalGiftNotInMyList: false,
    showWhatPeopleHavePurchasedForMe: false,
    listVisibility: "public",
    createdAt: "",
    updatedAt: "",
    selectedGiftsProducts: [],
    giftPurchasedForMe: [],
    giftCardFunds: [],
    thankYouMessage: { title: "", message: "" },
    category: { id: "", image: "", name: "" },
    backgroundImageUrl: ""
  })

  // Date/Time Picker State
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [pickerMode, setPickerMode] = useState<'date' | 'time'>('date');
  const [tempDate, setTempDate] = useState<Date>(new Date());

  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);
  const nextYear = new Date();
  nextYear.setFullYear(today.getFullYear() + 1);

  // Initialize date if editabledata has a date
  useEffect(() => {
    if (editabledata?.date) {
      setSelectedDate(new Date(editabledata.date));
    }
  }, [editabledata?.date]);

  const validateField = (field: string, value: string) => {
    switch (field) {
      case "firstAndLastName":
        if (!value) return "First and last name is required.";
        if (value.length <= 5) return "Name must be at least 6 characters long.";
        if (value.split(" ").length < 2) return "Please enter both your first and last name.";
        break;

      case "name":
        if (!value) return "Gift List Name is required.";
        if (value.length < 3) return "Gift List Name must be at least 3 characters long.";
        break;

      case "date":
        if (!value || value.length < 3) return "Celebration date is required.";
        break;

      case "city":
        if (value && value.length < 2) return "City name must be at least 2 characters long.";
        break;

      case "state":
        if (!value) return "State is required.";
        break;

      default:
        return "";
    }
    return "";
  };

  const [check, setCheck] = useState<string>("");

  const updateData = (field: keyof registry, value: any) => {
    if (onEditChange) {
      const updated = { ...collectedData, [field]: value };
      onEditChange(updated);
    } else {
      setCollectedData((p) => ({ ...p, [field]: value }));
    }
  };

  const handleDateTimeChange = (event: any, selectedValue?: Date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
      
      if (event.type === 'set' && selectedValue) {
        if (pickerMode === 'date') {
          // After selecting date on Android, show time picker
          setTempDate(selectedValue);
          setPickerMode('time');
          setTimeout(() => setShowDatePicker(true), 100);
        } else {
          // Time selected, combine date and time
          const combinedDate = new Date(tempDate);
          combinedDate.setHours(selectedValue.getHours());
          combinedDate.setMinutes(selectedValue.getMinutes());
          
          setSelectedDate(combinedDate);
          const isoDate = combinedDate.toISOString();
          collectedData.date = isoDate;
          updateData('date', isoDate);
          setPickerMode('date'); // Reset for next time
        }
      } else {
        setPickerMode('date'); // Reset if cancelled
      }
    } else {
      // iOS - continuous updates
      if (selectedValue) {
        setTempDate(selectedValue);
      }
    }
  };

  const handleIOSDateConfirm = () => {
    setSelectedDate(tempDate);
    const isoDate = tempDate.toISOString();
    collectedData.date = isoDate;
    updateData('date', isoDate);
    setShowDatePicker(false);
  };

  const openDateTimePicker = () => {
    setTempDate(selectedDate || tomorrow);
    if (Platform.OS === 'ios') {
      setShowDatePicker(true);
    } else {
      setPickerMode('date');
      setShowDatePicker(true);
    }
  };

  const inputs = useMemo(() => {
    return [
      {
        name: "firstAndLastName",
        title: "Your first and last name ",
        subName: "Gifters will use this to search for your Gift List",
        placeholder: "First and last name",
        error: validateField("firstAndLastName", editabledata?.firstAndLastName || collectedData.firstAndLastName),
        type: "text",
        value: editabledata?.firstAndLastName || collectedData.firstAndLastName,
        onChange: (text: string) => {
          collectedData.firstAndLastName = text;
          updateData('firstAndLastName', text);
        },
      },
      {
        name: "name",
        title: "Name your Gift List ",
        subName: "",
        error: validateField("name", editabledata?.name || collectedData.name),
        placeholder: "Enter Gift List Name",
        value: editabledata?.name || collectedData.name,
        type: "text",
        onChange: (text: string) => {
          collectedData.name = text;
          updateData('name', text);
        },
      },
      {
        name: "city",
        title: "Where are you celebrating?",
        subName: "",
        placeholder: "City (Optional)",
        error: validateField("city", editabledata?.city || collectedData.city),
        value: editabledata?.city || collectedData.city,
        type: "text",
        onChange: (text: string) => {
          collectedData.city = text;
          updateData('city', text);
        },
      },
    ];
  }, [check, collectedData, editabledata]);

  const validateAll = (): boolean => {
    setCheck(Date.now().toString());

    const errors = {
      firstAndLastName: validateField("firstAndLastName", editabledata?.firstAndLastName || collectedData.firstAndLastName),
      name: validateField("name", editabledata?.name || collectedData.name),
      date: validateField("date", editabledata?.date || collectedData.date),
      city: validateField("city", editabledata?.city || collectedData.city),
      state: validateField("state", editabledata?.state || collectedData.state),
    };

    console.log(errors);

    const hasErrors = Object.values(errors).some((error) => error !== null && error !== "");

    return !hasErrors;
  };

  const dateError = validateField("date", editabledata?.date || collectedData.date);
  const dateValue = editabledata?.date || collectedData.date;

  return (
    <View style={{ padding: screenPadding }}>
      <BR height={10} />
      <Text style={{ fontWeight: "bold", fontSize: 14 }}>Please provide information to help guests find your list in search results</Text>
      <BR height={5} />
      <View style={[globStyle.flexItem, globStyle.alignCenter]}>
        <Text style={{ fontWeight: "bold", color: Colors.red }}>*</Text>
        <Text>Indicates required fields</Text>
      </View>
      <BR height={10} />

      {inputs.map((input) => (
        <React.Fragment key={input.name}>
          <InputWithTitle
            name={input.title}
            type={input.type as 'text'}
            error={input.error}
            subName={input.subName}
            value={input.value}
            placeholder={input.placeholder}
            onTextChange={(text) => {
              input.onChange(text);
            }}
          />
          <BR height={10} />
        </React.Fragment>
      ))}

      {/* Inline Date & Time Picker */}
      <View style={{ width: "100%", maxWidth: "100%" }}>
        <View style={[globStyle.flexItem, globStyle.alignCenter]}>
          <Text style={{ fontWeight: "bold" }}>When are you celebrating?</Text>
          <Text style={{ fontWeight: "bold", color: Colors.red }}>*</Text>
        </View>
        {dateError && <Text style={{ color: Colors.red, fontSize: 12 }}>{dateError}</Text>}
        {!dateError && <Text style={{ color: Colors.gray, fontSize: 12 }}>Don't know your date yet? Please put an estimated date.</Text>}

        <TouchableOpacity
          onPress={openDateTimePicker}
          style={[
            globStyle.input,
            globStyle.flexItem,
            globStyle.flexBetween,
            {
              paddingVertical: 10,
              minHeight: 50,
            },
            dateError ? { borderColor: Colors.red } : {}
          ]}
        >
          <Text style={[{
            color: dateValue ? Colors.gray : "rgba(131, 130, 134, 0.8)",
          }]}>
            {selectedDate ? moment(selectedDate).format("MM/DD/YYYY hh:mm A") : "MM/DD/YYYY"}
          </Text>
          <MaterialIcons size={20} name="date-range" />
        </TouchableOpacity>
      </View>

      <BR height={10} />

      {/* State Selector - Keep using InputWithTitle */}
      <InputWithTitle
        name="State"
        type="state-selector"
        error={validateField("state", editabledata?.state || collectedData.state)}
        subName=""
        value={editabledata?.state || collectedData.state}
        placeholder="State"
        onTextChange={(text) => {
          collectedData.state = text;
          updateData('state', text);
        }}
      />

      <BR height={10} />

      {/* iOS Modal Date/Time Picker */}
      {Platform.OS === 'ios' && (
        <Modal
          visible={showDatePicker}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowDatePicker(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                  <Text style={styles.cancelButton}>Cancel</Text>
                </TouchableOpacity>
                <Text style={styles.modalTitle}>Select Date & Time</Text>
                <TouchableOpacity onPress={handleIOSDateConfirm}>
                  <Text style={styles.doneButton}>Done</Text>
                </TouchableOpacity>
              </View>

              <RNDateTimePicker
                value={tempDate}
                mode="datetime"
                display="spinner"
                onChange={handleDateTimeChange}
                minimumDate={today}
                maximumDate={nextYear}
                textColor={Colors.color2}
                style={{ width: "100%", height: 200 }}
              />
            </View>
          </View>
        </Modal>
      )}

      {/* Android Date/Time Picker */}
      {Platform.OS === 'android' && showDatePicker && (
        <RNDateTimePicker
          value={tempDate}
          mode={pickerMode}
          display="default"
          onChange={handleDateTimeChange}
          minimumDate={pickerMode === 'date' ? today : undefined}
          maximumDate={pickerMode === 'date' ? nextYear : undefined}
          textColor={Colors.color2}
        />
      )}

      <BR height={10} />

      {!editabledata && <View style={[globStyle.flexItem, globStyle.flexBetween]}>
        <MyButton onPress={() => {
          // dispatch(setCurrentStepIndex((currentStepIndex||0)-1))
        }} style={{ backgroundColor: Colors.lightGray }}><Text style={{ color: Colors.gray }}>Back</Text></MyButton>
        <MyButton onPress={() => {
          if (validateAll()) {
            dispatch(setCurrentStepIndex((currentStepIndex || 0) + 1))
            dispatch(setRegistryFormData({ ...collectedData }));
          }
          else {
            Alert.alert("Incomplete Form Submission", "Please ensure all required fields are completed before proceeding.")
          }
          console.log(collectedData)
        }} style={{ backgroundColor: Colors.yellow }}><Text style={{ color: Colors.white }}>Next</Text></MyButton>
      </View>}
    </View>
  )
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 30,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    color: Colors.gray,
    fontSize: 16,
  },
  doneButton: {
    color: Colors.yellow,
    fontSize: 16,
    fontWeight: 'bold',
  },
})

export default Step1