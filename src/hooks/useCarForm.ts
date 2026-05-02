import { useState, useEffect, useCallback } from 'react';
import { Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CarFormData } from '../models/Car';
import { CarRepository } from '../repositories/CarRepository';
import { validateCarForm } from '../utils/validation';
import { needsService } from '../services/CarService';
import { RootStackParamList } from '../navigation/AppNavigator';

type FormFields = Record<keyof CarFormData, string>;

const INITIAL_FORM: FormFields = {
  brand: '',
  model: '',
  year: '',
  licensePlate: '',
  mileage: '',
  color: '',
};

interface UseCarFormParams {
  carId?: number;
  repository: CarRepository;
  navigation: NativeStackNavigationProp<RootStackParamList, 'CarForm'>;
}

export function useCarForm({ carId, repository, navigation }: UseCarFormParams) {
  const isEditMode = carId !== undefined && carId !== null;

  const [formData, setFormData] = useState<FormFields>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof CarFormData, string>>>({});
  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      loadCarData();
    }
  }, [carId]);

  const loadCarData = async () => {
    try {
      const car = await repository.getById(carId!);
      if (!car) {
        Alert.alert('Помилка', 'Автомобіль не знайдено', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);
        return;
      }
      setFormData({
        brand: car.brand,
        model: car.model,
        year: car.year.toString(),
        licensePlate: car.licensePlate,
        mileage: car.mileage.toString(),
        color: car.color,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Помилка опрацювання запиту';
      Alert.alert('Помилка', message, [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = useCallback(
    (field: keyof CarFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    },
    [errors]
  );

  const handleSave = useCallback(async () => {
    const parsed: CarFormData = {
      brand: formData.brand,
      model: formData.model,
      year: parseInt(formData.year, 10),
      licensePlate: formData.licensePlate,
      mileage: parseInt(formData.mileage, 10),
      color: formData.color,
    };

    const validationResult = validateCarForm(parsed);

    if (!validationResult.isValid) {
      setErrors(validationResult.errors);
      return;
    }

    setErrors({});
    setSaving(true);

    try {
      if (isEditMode) {
        await repository.update(carId!, parsed);
        Alert.alert('Успіх', 'Автомобіль оновлено', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);
      } else {
        await repository.create(parsed);
        Alert.alert('Успіх', 'Автомобіль додано', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Помилка опрацювання запиту';
      Alert.alert('Помилка', message);
    } finally {
      setSaving(false);
    }
  }, [formData, isEditMode, carId, navigation, repository]);

  const mileageNum = parseInt(formData.mileage, 10);
  const showServiceWarning = !isNaN(mileageNum) && needsService(mileageNum);

  return {
    formData,
    errors,
    loading,
    saving,
    isEditMode,
    showServiceWarning,
    handleChange,
    handleSave,
  };
}
