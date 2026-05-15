import { STALE_THRESHOLD_MS, TEMP_THRESHOLDS } from './constants';

// Tailwind-класс цвета для температуры
export function tempColorClass(temp: number): string {
  if (temp < TEMP_THRESHOLDS.cold) return 'text-blue-400';
  if (temp > TEMP_THRESHOLDS.hot)  return 'text-red-400';
  return 'text-green-400';
}

// Tailwind-класс цвета для влажности воздуха
export function humidityColorClass(hum: number): string {
  if (hum < 30) return 'text-yellow-400'; // сухо
  if (hum > 80) return 'text-blue-400';   // очень влажно
  return 'text-cyan-400';
}

// Текстовая метка для влажности почвы
export function soilLabel(value: number): string {
  if (value < 30) return 'Сухо';
  if (value < 60) return 'Норма';
  return 'Влажно';
}

// true, если последнее показание старше STALE_THRESHOLD_MS
export function isSensorStale(timestamp: string): boolean {
  return Date.now() - new Date(timestamp).getTime() > STALE_THRESHOLD_MS;
}

// Красивый формат времени "14:35:22"
export function formatTime(timestamp: string): string {
  return new Date(timestamp).toLocaleTimeString('ru-RU');
}
