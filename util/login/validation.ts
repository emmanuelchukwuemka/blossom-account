const Validation = ({ email, password }) => {
  const errors = {
    email: "",
    password: "",
  };

  // Email regex (safe & widely used)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Email validation
  if (!email) {
    errors.email = "Email is required";
  } else if (!emailRegex.test(email.trim())) {
    errors.email = "Invalid email address";
  }

  // Password validation
  if (!password) {
    errors.password = "Password is required";
  }

  return errors;
};

export default Validation;
