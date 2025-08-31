
    const Validation = ({firstName,lastName,email,phone,cityID,Password,CPassword,acceptTerms}) => {

      const errors = {
        firstName: "",
        lastName: "",
        email: "",
        phone:"",
        cityID: "",
        Password: "",
        CPassword: "",
        acceptTerms: ""
      };

      if (!firstName) {
        errors.firstName = "First name is required";
      }

      if (!lastName) {
        errors.lastName = "Last name is required";
      }

      if (!email) {
        errors.email = "Email is required";
      }
      if (!phone) {
        errors.phone = "Phone number is required";
      }

      if (!cityID) {
        errors.cityID = "City is required";
      }

      if (!Password) {
        errors.Password = "Password is required";
      }

      if (Password !== CPassword) {
        errors.CPassword = "Passwords do not match";
      }

      if (!acceptTerms) {
        errors.acceptTerms = "Please accept the terms and conditions";
      }

      return errors;
    };

   
    export default Validation;

