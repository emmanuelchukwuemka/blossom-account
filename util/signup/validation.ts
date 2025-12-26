const Validation = ({
  firstName,
  lastName,
  email,
  phone,
  country,
  state,
  city,
  Password,
  CPassword,
  acceptTerms,
}) => {

  const errors = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    state: "",
    city: "",
    Password: "",
    CPassword: "",
    acceptTerms: "",
  };

  // Email regex (safe & practical)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // First Name
  if (!firstName) {
    errors.firstName = "First name is required";
  }

  // Last Name
  if (!lastName) {
    errors.lastName = "Last name is required";
  }

  // Email
  if (!email) {
    errors.email = "Email is required";
  } else if (!emailRegex.test(email.trim())) {
    errors.email = "Invalid email address";
  }

  // Phone
  if (!phone) {
    errors.phone = "Phone number is required";
  }

  // Country
  if (!country) {
    errors.country = "Country is required";
  }

  // State
  if (!state) {
    errors.state = "State is required";
  }

  // City
  if (!city) {
    errors.city = "City is required";
  }

  // Password
  if (!Password) {
    errors.Password = "Password is required";
  }

  // Confirm Password
  if (!CPassword) {
    errors.CPassword = "Confirm password is required";
  } else if (Password !== CPassword) {
    errors.CPassword = "Passwords do not match";
  }

  // Terms & Conditions
  if (!acceptTerms) {
    errors.acceptTerms = "Please accept the terms and conditions";
  }

  return errors;
};

export default Validation;
