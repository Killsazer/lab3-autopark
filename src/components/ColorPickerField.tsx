import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

const PALETTE_COLORS = [
  { hex: '#FFFFFF', label: 'Білий' },
  { hex: '#000000', label: 'Чорний' },
  { hex: '#E74C3C', label: 'Червоний' },
  { hex: '#2980B9', label: 'Синій' },
  { hex: '#27AE60', label: 'Зелений' },
  { hex: '#F1C40F', label: 'Жовтий' },
  { hex: '#8E44AD', label: 'Фіолетовий' },
  { hex: '#7F8C8D', label: 'Сірий' },
];

interface ColorPickerFieldProps {
  value: string;
  onChangeText: (hex: string) => void;
  error?: string;
}

export const ColorPickerField: React.FC<ColorPickerFieldProps> = ({
  value,
  onChangeText,
  error,
}) => {
  const handleManualInput = (text: string) => {
    let sanitized = text.replace(/[^#A-Fa-f0-9]/g, '');

    if (sanitized.length > 0 && sanitized[0] !== '#') {
      sanitized = '#' + sanitized;
    }

    if (sanitized.length > 7) {
      sanitized = sanitized.slice(0, 7);
    }

    onChangeText(sanitized.toUpperCase());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Колір *</Text>

      <View style={styles.palette}>
        {PALETTE_COLORS.map((color) => {
          const isSelected = value.toUpperCase() === color.hex.toUpperCase();
          return (
            <TouchableOpacity
              key={color.hex}
              onPress={() => onChangeText(color.hex)}
              activeOpacity={0.7}
              style={styles.swatchWrapper}
            >
              <View
                style={[
                  styles.swatch,
                  { backgroundColor: color.hex },
                  isSelected && styles.swatchSelected,
                ]}
              />
              <Text style={[styles.swatchLabel, isSelected && styles.swatchLabelSelected]}>
                {color.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.manualRow}>
        {value.length > 0 && /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(value) && (
          <View style={[styles.preview, { backgroundColor: value }]} />
        )}
        <TextInput
          style={[styles.input, error && styles.inputError, { flex: 1 }]}
          value={value}
          onChangeText={handleManualInput}
          placeholder="#000000"
          placeholderTextColor="#ADB5BD"
          autoCapitalize="characters"
          maxLength={7}
        />
      </View>

      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A2E',
    marginBottom: 8,
  },
  palette: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 10,
  },
  swatchWrapper: {
    alignItems: 'center',
    width: 52,
  },
  swatch: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  swatchSelected: {
    borderWidth: 2.5,
    borderColor: '#2980B9',
    shadowColor: '#2980B9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  swatchLabel: {
    fontSize: 10,
    color: '#6C757D',
    marginTop: 3,
  },
  swatchLabelSelected: {
    color: '#2980B9',
    fontWeight: '700',
  },
  manualRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  preview: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DEE2E6',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#212529',
  },
  inputError: {
    borderColor: '#E74C3C',
    borderWidth: 1.5,
  },
  errorText: {
    fontSize: 12,
    color: '#E74C3C',
    marginTop: 4,
    marginLeft: 4,
  },
});
