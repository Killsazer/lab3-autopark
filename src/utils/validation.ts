import { CarFormData } from '../models/Car';

export interface ValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof CarFormData, string>>;
}

export function validateCarForm(data: CarFormData): ValidationResult {
  const errors: Partial<Record<keyof CarFormData, string>> = {};
  const currentYear = new Date().getFullYear();

  // Brand validation
  if (!data.brand || data.brand.trim().length === 0) {
    errors.brand = 'Марка є обов\'язковим полем';
  } else if (data.brand.trim().length > 50) {
    errors.brand = 'Марка не може перевищувати 50 символів';
  }

  // Model validation
  if (!data.model || data.model.trim().length === 0) {
    errors.model = 'Модель є обов\'язковим полем';
  } else if (data.model.trim().length > 50) {
    errors.model = 'Модель не може перевищувати 50 символів';
  }

  // Year validation
  if (data.year === undefined || data.year === null || isNaN(data.year)) {
    errors.year = 'Рік є обов\'язковим полем';
  } else if (!Number.isInteger(data.year)) {
    errors.year = 'Рік повинен бути цілим числом';
  } else if (data.year < 1900 || data.year > currentYear + 1) {
    errors.year = `Рік повинен бути від 1900 до ${currentYear + 1}`;
  }

  // License plate validation
  if (!data.licensePlate || data.licensePlate.trim().length === 0) {
    errors.licensePlate = 'Номерний знак є обов\'язковим полем';
  } else if (data.licensePlate.trim().length > 20) {
    errors.licensePlate = 'Номерний знак не може перевищувати 20 символів';
  }

  // Mileage validation
  if (data.mileage === undefined || data.mileage === null || isNaN(data.mileage)) {
    errors.mileage = 'Пробіг є обов\'язковим полем';
  } else if (!Number.isInteger(data.mileage)) {
    errors.mileage = 'Пробіг повинен бути цілим числом';
  } else if (data.mileage < 0) {
    errors.mileage = 'Пробіг не може бути від\'ємним';
  } else if (data.mileage > 9_999_999) {
    errors.mileage = 'Пробіг перевищує допустиме значення';
  }

  // Color validation (strict HEX code)
  const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
  if (!data.color || data.color.trim().length === 0) {
    errors.color = 'Колір є обов\'язковим полем';
  } else if (!hexRegex.test(data.color.trim())) {
    errors.color = 'Введіть коректний HEX-код (наприклад: #FFFFFF)';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };

}
