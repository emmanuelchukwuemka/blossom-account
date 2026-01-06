import { registry } from "../../registery.interface";

const validateRegistryForm = (registryFormData:registry) => {
    const errors :any= {};
  
    const validateField = (fieldName:string, value:string) => {
      if (!value || value.trim() === "") {
        return `${fieldName} is required`;
      }
      return "";
    };
  
    errors.firstAndLastName = validateField("First and Last Name", registryFormData.firstAndLastName);
    errors.name = validateField("Name", registryFormData.name);
    errors.date = validateField("Date", registryFormData.date);
    errors.city = validateField("City", registryFormData.city);
    errors.state = validateField("State", registryFormData.state);
  
    // Remove empty error messages
    Object.keys(errors).forEach((key) => {
      if (!errors[key]) delete errors[key];
    });
  
    return errors;
  };
export default validateRegistryForm