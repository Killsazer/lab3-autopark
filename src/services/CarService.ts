const SERVICE_THRESHOLD_KM = 10_000;

export function needsService(mileage: number): boolean {
  return mileage > SERVICE_THRESHOLD_KM;
}

export function getMaintenanceStatus(mileage: number): string {
  return needsService(mileage) ? 'Потребує ТО' : 'В нормі';
}
