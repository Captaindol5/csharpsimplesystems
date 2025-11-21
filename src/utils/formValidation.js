export const validateForm = (data) => {
  const errors = {};

  if (!data.title || data.title.trim() === '') {
    errors.title = 'Title is required';
  }

  if (!data.email || !/\S+@\S+\.\S+/.test(data.email)) {
    errors.email = 'Please enter a valid email';
  }

  if (!data.phone || !/^\d{10}$/.test(data.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }

  return errors;
};
