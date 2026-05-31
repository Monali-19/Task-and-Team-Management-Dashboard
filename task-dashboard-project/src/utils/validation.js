export const validateLogin = (email, password) => {
  const errors = {};

  // Email validation
  if (!email) {
    errors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    errors.email = "Invalid email format";
  }

  // Password validation (STRONG RULES)
  if (!password) {
    errors.password = "Password is required";
  } else {
    const minLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (!minLength) {
      errors.password = "Password must be at least 8 characters";
    } else if (!hasUppercase) {
      errors.password = "Must include at least 1 uppercase letter";
    } else if (!hasLowercase) {
      errors.password = "Must include at least 1 lowercase letter";
    } else if (!hasNumber) {
      errors.password = "Must include at least 1 number";
    } else if (!hasSpecialChar) {
      errors.password = "Must include at least 1 special character";
    }
  }

  return errors;
};

export const validateForgotPassword = (email) => {
  let errors = {};

  if (!email.trim()) {
    errors.email = "Email is required";
  }

  return errors;
};