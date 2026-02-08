const validationRules = {
  name: {
    minLength: 2,
    maxLength: 100,
    pattern: /^[a-zA-Z\s]+$/,
    errorMessage: 'Name must be at least 2 characters and contain only letters'
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    errorMessage: 'Please enter a valid email address'
  },
  phone: {
    pattern: /^[0-9]{10}$/,
    errorMessage: 'Please enter a valid 10-digit phone number'
  },
  serviceType: {
    required: true,
    errorMessage: 'Please select a service type'
  }
};

export const validateField = (fieldName, value) => {
  const rules = validationRules[fieldName];
  if (!rules) return '';

  if (rules.required && !value) {
    return rules.errorMessage;
  }

  if (rules.minLength && value.length < rules.minLength) {
    return rules.errorMessage;
  }

  if (rules.pattern && !rules.pattern.test(value)) {
    return rules.errorMessage;
  }

  return '';
};

export default validationRules;
