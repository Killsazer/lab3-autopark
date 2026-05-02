export interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  licensePlate: string;
  mileage: number;
  color: string;
}

export type CarFormData = Omit<Car, 'id'>;
