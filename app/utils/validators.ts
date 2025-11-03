import { VALIDATION } from './constants';

// Email Validation
export const validateEmail = (email: string): { isValid: boolean; error?: string } => {
  if (!email || email.trim() === '') {
    return { isValid: false, error: 'Email is required' };
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Invalid email format' };
  }
  
  return { isValid: true };
};

// Phone Validation (Kenyan format)
export const validatePhone = (phone: string): { isValid: boolean; error?: string } => {
  if (!phone || phone.trim() === '') {
    return { isValid: false, error: 'Phone number is required' };
  }
  
  // Remove all non-digits
  const cleaned = phone.replace(/\D/g, '');
  
  // Check if it's a valid Kenyan number
  // Should be 10 digits starting with 0, or 12 digits starting with 254
  if (cleaned.startsWith('0') && cleaned.length === 10) {
    return { isValid: true };
  }
  
  if (cleaned.startsWith('254') && cleaned.length === 12) {
    return { isValid: true };
  }
  
  // Check if it's 9 digits (missing leading 0)
  if (cleaned.length === 9) {
    return { isValid: true };
  }
  
  return { isValid: false, error: 'Invalid phone number format' };
};

// Password Validation
export const validatePassword = (password: string): { isValid: boolean; error?: string } => {
  if (!password || password.trim() === '') {
    return { isValid: false, error: 'Password is required' };
  }
  
  if (password.length < VALIDATION.PASSWORD_MIN_LENGTH) {
    return { isValid: false, error: `Password must be at least ${VALIDATION.PASSWORD_MIN_LENGTH} characters` };
  }
  
  // Check for at least one uppercase letter
  if (!/[A-Z]/.test(password)) {
    return { isValid: false, error: 'Password must contain at least one uppercase letter' };
  }
  
  // Check for at least one lowercase letter
  if (!/[a-z]/.test(password)) {
    return { isValid: false, error: 'Password must contain at least one lowercase letter' };
  }
  
  // Check for at least one number
  if (!/\d/.test(password)) {
    return { isValid: false, error: 'Password must contain at least one number' };
  }
  
  return { isValid: true };
};

// Password Match Validation
export const validatePasswordMatch = (
  password: string,
  confirmPassword: string
): { isValid: boolean; error?: string } => {
  if (password !== confirmPassword) {
    return { isValid: false, error: 'Passwords do not match' };
  }
  return { isValid: true };
};

// Required Field Validation
export const validateRequired = (value: any, fieldName: string = 'Field'): { isValid: boolean; error?: string } => {
  if (value === null || value === undefined || value === '') {
    return { isValid: false, error: `${fieldName} is required` };
  }
  
  if (typeof value === 'string' && value.trim() === '') {
    return { isValid: false, error: `${fieldName} cannot be empty` };
  }
  
  return { isValid: true };
};

// OTP Validation
export const validateOTP = (otp: string): { isValid: boolean; error?: string } => {
  if (!otp || otp.trim() === '') {
    return { isValid: false, error: 'OTP is required' };
  }
  
  if (otp.length !== VALIDATION.OTP_LENGTH) {
    return { isValid: false, error: `OTP must be ${VALIDATION.OTP_LENGTH} digits` };
  }
  
  if (!/^\d+$/.test(otp)) {
    return { isValid: false, error: 'OTP must contain only numbers' };
  }
  
  return { isValid: true };
};

// Weight Validation
export const validateWeight = (weight: string | number): { isValid: boolean; error?: string } => {
  const weightNum = typeof weight === 'string' ? parseFloat(weight) : weight;
  
  if (isNaN(weightNum)) {
    return { isValid: false, error: 'Weight must be a valid number' };
  }
  
  if (weightNum <= 0) {
    return { isValid: false, error: 'Weight must be greater than 0' };
  }
  
  if (weightNum > 1000) {
    return { isValid: false, error: 'Weight cannot exceed 1000 kg' };
  }
  
  return { isValid: true };
};

// Points Validation
export const validatePoints = (points: number, minPoints: number): { isValid: boolean; error?: string } => {
  if (points < minPoints) {
    return { isValid: false, error: `Minimum ${minPoints} points required` };
  }
  
  return { isValid: true };
};

// Date Validation (must be in future)
export const validateFutureDate = (date: Date | string): { isValid: boolean; error?: string } => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  
  if (d <= now) {
    return { isValid: false, error: 'Date must be in the future' };
  }
  
  return { isValid: true };
};

// File Validation
export const validateFileSize = (size: number): { isValid: boolean; error?: string } => {
  if (size > VALIDATION.MAX_PHOTO_SIZE) {
    const maxSizeMB = VALIDATION.MAX_PHOTO_SIZE / (1024 * 1024);
    return { isValid: false, error: `File size must not exceed ${maxSizeMB}MB` };
  }
  
  return { isValid: true };
};

export const validateFileType = (type: string, allowedTypes: string[]): { isValid: boolean; error?: string } => {
  if (!allowedTypes.includes(type)) {
    return { isValid: false, error: `File type ${type} is not supported` };
  }
  
  return { isValid: true };
};

// Collection Request Validation
export const validateCollectionRequest = (data: {
  materials: any[];
  scheduledDate?: Date | string;
  address?: string;
}): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};
  
  // Validate materials
  if (!data.materials || data.materials.length === 0) {
    errors.materials = 'Please select at least one material type';
  } else {
    // Validate each material has weight
    const invalidMaterials = data.materials.filter(m => !m.weight || m.weight <= 0);
    if (invalidMaterials.length > 0) {
      errors.materials = 'All materials must have a valid weight';
    }
  }
  
  // Validate scheduled date if provided
  if (data.scheduledDate) {
    const dateValidation = validateFutureDate(data.scheduledDate);
    if (!dateValidation.isValid) {
      errors.scheduledDate = dateValidation.error!;
    }
  }
  
  // Validate address
  if (data.address) {
    const addressValidation = validateRequired(data.address, 'Address');
    if (!addressValidation.isValid) {
      errors.address = addressValidation.error!;
    }
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Form Validation Helper
export const validateForm = (
  data: Record<string, any>,
  rules: Record<string, (value: any) => { isValid: boolean; error?: string }>
): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};
  
  Object.keys(rules).forEach(field => {
    const validation = rules[field](data[field]);
    if (!validation.isValid && validation.error) {
      errors[field] = validation.error;
    }
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
