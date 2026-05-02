import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  Alert,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSQLiteContext } from 'expo-sqlite';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Car } from '../models/Car';
import { CarRepository } from '../repositories/CarRepository';
import { CarCard } from '../components/CarCard';
import { RootStackParamList } from '../navigation/AppNavigator';

type CarListScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'CarList'>;
};

export const CarListScreen: React.FC<CarListScreenProps> = ({ navigation }) => {
  const db = useSQLiteContext();
  const repository = useMemo(() => new CarRepository(db), [db]);
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadCars = useCallback(async () => {
    try {
      const data = await repository.getAll();
      setCars(data);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Помилка опрацювання запиту';
      Alert.alert('Помилка', message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      loadCars();
    }, [loadCars])
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadCars();
  }, [loadCars]);

  const handleDelete = useCallback(
    (car: Car) => {
      Alert.alert(
        'Підтвердження видалення',
        `Ви дійсно хочете видалити ${car.brand} ${car.model} (${car.licensePlate})?`,
        [
          { text: 'Скасувати', style: 'cancel' },
          {
            text: 'Видалити',
            style: 'destructive',
            onPress: async () => {
              try {
                await repository.delete(car.id);
                setCars((prev) => prev.filter((c) => c.id !== car.id));
              } catch (error) {
                const message =
                  error instanceof Error
                    ? error.message
                    : 'Помилка опрацювання запиту';
                Alert.alert('Помилка', message);
              }
            },
          },
        ]
      );
    },
    [db]
  );

  const handleEdit = useCallback(
    (car: Car) => {
      try {
        navigation.navigate('CarForm', { carId: car.id });
      } catch (error) {
        Alert.alert('Помилка', 'Помилка опрацювання запиту');
      }
    },
    [navigation]
  );

  const handleAdd = useCallback(() => {
    try {
      navigation.navigate('CarForm', {});
    } catch (error) {
      Alert.alert('Помилка', 'Помилка опрацювання запиту');
    }
  }, [navigation]);

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>🚗</Text>
      <Text style={styles.emptyTitle}>Автопарк порожній</Text>
      <Text style={styles.emptySubtitle}>
        Додайте перший автомобіль, натиснувши кнопку нижче
      </Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2980B9" />
        <Text style={styles.loadingText}>Завантаження...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cars}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CarCard car={item} onEdit={handleEdit} onDelete={handleDelete} />
        )}
        contentContainerStyle={cars.length === 0 ? styles.emptyContainer : styles.listContent}
        ListEmptyComponent={renderEmptyState}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#2980B9']}
            tintColor="#2980B9"
          />
        }
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={handleAdd}
        activeOpacity={0.8}
      >
        <Text style={styles.fabText}>＋ Додати автомобіль</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  listContent: {
    paddingTop: 8,
    paddingBottom: 100,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6C757D',
    textAlign: 'center',
    lineHeight: 20,
  },
  fab: {
    position: 'absolute',
    bottom: 32,
    left: 24,
    right: 24,
    backgroundColor: '#2980B9',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#2980B9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  fabText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
