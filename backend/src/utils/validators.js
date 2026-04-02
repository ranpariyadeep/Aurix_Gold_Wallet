export const validators = {
  // Validate email format
  isValidEmail: (email) => {
    const emailRegex = /^\S+@\S+\.\S+$/;
    return emailRegex.test(email);
  },

  // Validate password strength
  isStrongPassword: (password) => {
    if (password.length < 6) return false;
    // Can add more checks: uppercase, lowercase, numbers, special chars
    return true;
  },

  // Validate positive number
  isPositive: (num) => {
    return !isNaN(num) && num > 0;
  },

  // Validate amount range
  isValidAmount: (amount, min = 0.01, max = 1000000) => {
    return validators.isPositive(amount) && amount >= min && amount <= max;
  },

  // Validate phone number (basic)
  isValidPhone: (phone) => {
    if (!phone) return true; // Optional field
    const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  },

  // Validate transaction type
  isValidTransactionType: (type) => {
    return ['buy', 'sell', 'transfer'].includes(type);
  },

  // Validate user role
  isValidRole: (role) => {
    return ['user', 'admin'].includes(role);
  },

  // Validate object ID format
  isValidObjectId: (id) => {
    return /^[0-9a-fA-F]{24}$/.test(id);
  },
};

export default validators;
