import { type SQLiteDatabase } from 'expo-sqlite';
import { Car, CarFormData } from '../models/Car';

export class CarRepository {
  private db: SQLiteDatabase;

  constructor(db: SQLiteDatabase) {
    this.db = db;
  }

  async create(data: CarFormData): Promise<number> {
    try {
      const result = await this.db.runAsync(
        `INSERT INTO cars (brand, model, year, licensePlate, mileage, color)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
          data.brand.trim(),
          data.model.trim(),
          data.year,
          data.licensePlate.trim(),
          data.mileage,
          data.color.trim(),
        ]
      );
      return result.lastInsertRowId;
    } catch (error) {
      console.error('CarRepository.create error:', error);
      throw new Error('Не вдалося додати автомобіль');
    }
  }

  async getAll(): Promise<Car[]> {
    try {
      const result = await this.db.getAllAsync<Car>(
        'SELECT * FROM cars ORDER BY id DESC'
      );
      return result;
    } catch (error) {
      console.error('CarRepository.getAll error:', error);
      throw new Error('Не вдалося завантажити список автомобілів');
    }
  }
  async getById(id: number): Promise<Car | null> {
    try {
      const result = await this.db.getFirstAsync<Car>(
        'SELECT * FROM cars WHERE id = ?',
        [id]
      );
      return result ?? null;
    } catch (error) {
      console.error('CarRepository.getById error:', error);
      throw new Error('Не вдалося знайти автомобіль');
    }
  }

  async update(id: number, data: CarFormData): Promise<void> {
    try {
      const result = await this.db.runAsync(
        `UPDATE cars
        SET brand = ?, model = ?, year = ?, licensePlate = ?, mileage = ?, color = ?
        WHERE id = ?`,
        [
          data.brand.trim(),
          data.model.trim(),
          data.year,
          data.licensePlate.trim(),
          data.mileage,
          data.color.trim(),
          id,
        ]
      );

      if (result.changes === 0) {
        throw new Error('NOT_FOUND');
      }
    } catch (error) {
      if (error instanceof Error && error.message === 'NOT_FOUND') {
        throw new Error('Автомобіль не знайдено для оновлення');
      }
      console.error('CarRepository.update error:', error);
      throw new Error('Не вдалося оновити автомобіль');
    }
  }

  async delete(id: number): Promise<void> {
    try {
      const result = await this.db.runAsync(
        'DELETE FROM cars WHERE id = ?',
        [id]
      );

      if (result.changes === 0) {
        throw new Error('NOT_FOUND');
      }
    } catch (error) {
      if (error instanceof Error && error.message === 'NOT_FOUND') {
        throw new Error('Автомобіль не знайдено для видалення');
      }
      console.error('CarRepository.delete error:', error);
      throw new Error('Не вдалося видалити автомобіль');
    }
  }
}
