import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Car } from '../models/Car';
import { needsService } from '../services/CarService';

interface CarCardProps {
  car: Car;
  onEdit: (car: Car) => void;
  onDelete: (car: Car) => void;
}

export const CarCard: React.FC<CarCardProps> = ({ car, onEdit, onDelete }) => {
  const requiresService = needsService(car.mileage);

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.titleRow}>
          <Text style={styles.brandModel}>
            {car.brand} {car.model}
          </Text>
          <Text style={styles.year}>{car.year}</Text>
        </View>
        {requiresService && (
          <View style={styles.warningBadge}>
            <Text style={styles.warningIcon}>⚠️</Text>
            <Text style={styles.warningText}>Потребує ТО</Text>
          </View>
        )}
      </View>

      <View style={styles.detailsRow}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Номер</Text>
          <Text style={styles.detailValue}>{car.licensePlate}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Пробіг</Text>
          <Text style={[styles.detailValue, requiresService && styles.mileageWarning]}>
            {car.mileage.toLocaleString('uk-UA')} км
          </Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Колір</Text>
          <View style={styles.colorRow}>
            <View style={[styles.colorCircle, { backgroundColor: car.color }]} />
            <Text style={styles.detailValue}>{car.color}</Text>
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => onEdit(car)}
          activeOpacity={0.7}
        >
          <Text style={styles.editButtonText}>✏️ Редагувати</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(car)}
          activeOpacity={0.7}
        >
          <Text style={styles.deleteButtonText}>🗑 Видалити</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandModel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
    flex: 1,
  },
  year: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6C757D',
  },
  warningBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3CD',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    marginTop: 6,
    alignSelf: 'flex-start',
  },
  warningIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  warningText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#856404',
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#ADB5BD',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#495057',
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  colorCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  mileageWarning: {
    color: '#E67E22',
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 12,
  },
  editButton: {
    backgroundColor: '#E8F4FD',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2980B9',
  },
  deleteButton: {
    backgroundColor: '#FDEDEC',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  deleteButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E74C3C',
  },
});
