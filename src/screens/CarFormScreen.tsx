import React, { useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { CarRepository } from '../repositories/CarRepository';
import { RootStackParamList } from '../navigation/AppNavigator';
import { FormField } from '../components/FormField';
import { ColorPickerField } from '../components/ColorPickerField';
import { useCarForm } from '../hooks/useCarForm';

type CarFormScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'CarForm'>;
  route: RouteProp<RootStackParamList, 'CarForm'>;
};

export const CarFormScreen: React.FC<CarFormScreenProps> = ({
  navigation,
  route,
}) => {
  const db = useSQLiteContext();
  const repository = useMemo(() => new CarRepository(db), [db]);
  const carId = route.params?.carId;

  const {
    formData,
    errors,
    loading,
    saving,
    isEditMode,
    showServiceWarning,
    handleChange,
    handleSave,
  } = useCarForm({ carId, repository, navigation });

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2980B9" />
        <Text style={styles.loadingText}>Завантаження...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <FormField
          label="Марка *"
          value={formData.brand}
          onChangeText={(text) => handleChange('brand', text)}
          error={errors.brand}
          placeholder="Наприклад: Toyota"
          autoCapitalize="words"
        />

        <FormField
          label="Модель *"
          value={formData.model}
          onChangeText={(text) => handleChange('model', text)}
          error={errors.model}
          placeholder="Наприклад: Camry"
          autoCapitalize="words"
        />

        <FormField
          label="Рік випуску *"
          value={formData.year}
          onChangeText={(text) => handleChange('year', text.replace(/[^0-9]/g, ''))}
          error={errors.year}
          placeholder="Наприклад: 2022"
          keyboardType="number-pad"
          maxLength={4}
        />

        <FormField
          label="Номерний знак *"
          value={formData.licensePlate}
          onChangeText={(text) => handleChange('licensePlate', text.toUpperCase())}
          error={errors.licensePlate}
          placeholder="Наприклад: AA 1234 BB"
          autoCapitalize="characters"
        />

        <FormField
          label="Пробіг (км) *"
          value={formData.mileage}
          onChangeText={(text) => handleChange('mileage', text.replace(/[^0-9]/g, ''))}
          error={errors.mileage}
          placeholder="Наприклад: 15000"
          keyboardType="number-pad"
        />
        {showServiceWarning && (
          <View style={styles.serviceWarning}>
            <Text style={styles.serviceWarningText}>
              ⚠️ Пробіг перевищує 10 000 км — автомобіль потребує ТО
            </Text>
          </View>
        )}

        <ColorPickerField
          value={formData.color}
          onChangeText={(hex) => handleChange('color', hex)}
          error={errors.color}
        />

        <TouchableOpacity
          style={[styles.saveButton, saving && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={saving}
          activeOpacity={0.8}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.saveButtonText}>
              {isEditMode ? '💾 Зберегти зміни' : '＋ Додати автомобіль'}
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F6FA',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6C757D',
  },
  serviceWarning: {
    backgroundColor: '#FFF3CD',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: -10,
    marginBottom: 16,
  },
  serviceWarningText: {
    fontSize: 13,
    color: '#856404',
    fontWeight: '500',
  },
  saveButton: {
    backgroundColor: '#2980B9',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#2980B9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  saveButtonDisabled: {
    backgroundColor: '#ADB5BD',
    shadowColor: '#ADB5BD',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
