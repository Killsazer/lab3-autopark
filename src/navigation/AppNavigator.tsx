import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CarListScreen } from '../screens/CarListScreen';
import { CarFormScreen } from '../screens/CarFormScreen';

export type RootStackParamList = {
  CarList: undefined;
  CarForm: { carId?: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="CarList"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#2980B9',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 18,
        },
        headerBackTitle: 'Назад',
        contentStyle: {
          backgroundColor: '#F5F6FA',
        },
      }}
    >
      <Stack.Screen
        name="CarList"
        component={CarListScreen}
        options={{
          title: 'Автопарк',
        }}
      />
      <Stack.Screen
        name="CarForm"
        component={CarFormScreen}
        options={({ route }) => ({
          title: route.params?.carId ? '✏️ Редагувати' : 'Новий автомобіль',
        })}
      />
    </Stack.Navigator>
  );
};
