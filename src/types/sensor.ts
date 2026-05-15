// Тип датчика: DHT11 (температура+влажность), влажность почвы, дождь
export type SensorType = 'dht11' | 'soil' | 'rain';

// Зона сада: 4 квадранта по углам + центр
export type Zone = 'q1' | 'q2' | 'q3' | 'q4' | 'center';

// Одно показание датчика. Поля опциональны — у каждого датчика свой набор
export interface SensorReading {
  temperature?: number;   // °C — только DHT11
  humidity?: number;      // % — только DHT11
  soilMoisture?: number;  // % — только датчик почвы
  rain?: boolean;         // true = идёт дождь — только датчик дождя
  timestamp: string;      // ISO 8601
}

// Один физический датчик со всей историей
export interface Sensor {
  id: string;
  name: string;
  type: SensorType;
  zone: Zone;
  online: boolean;
  latest: SensorReading;
  history: SensorReading[]; // последние N показаний для мини-графика
}
