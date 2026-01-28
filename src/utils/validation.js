// Form validation utilities

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    return 'Email is required';
  }
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  return '';
};

export const validatePassword = (password) => {
  if (!password) {
    return 'Password is required';
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters long';
  }
  return '';
};

export const validateName = (name) => {
  if (!name) {
    return 'Name is required';
  }
  if (name.length < 2) {
    return 'Name must be at least 2 characters long';
  }
  return '';
};

export const validateForm = (formData, fields) => {
  const errors = {};
  
  fields.forEach(field => {
    switch (field) {
      case 'name':
        errors.name = validateName(formData.name);
        break;
      case 'email':
        errors.email = validateEmail(formData.email);
        break;
      case 'password':
        errors.password = validatePassword(formData.password);
        break;
      default:
        break;
    }
  });

  // Remove empty error messages
  Object.keys(errors).forEach(key => {
    if (!errors[key]) delete errors[key];
  });

  return errors;
};
