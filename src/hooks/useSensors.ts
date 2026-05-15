import { useEffect, useState } from 'react';
import { Sensor } from '../types/sensor';
import { API_BASE, WS_URL } from '../utils/constants';
import { useWebSocket } from './useWebSocket';

// Генерирует случайные данные, имитируя реальные датчики.
// Используется когда бэкенд недоступен (локальная разработка).
function buildMockSensors(): Sensor[] {
  const zones = ['q1', 'q2', 'q3', 'q4'] as const;

  const dhtSensors: Sensor[] = zones.map((zone, i) => ({
    id:     `dht-${zone}`,
    name:   `DHT11 #${i + 1}`,
    type:   'dht11',
    zone,
    online: true,
    latest: {
      temperature: parseFloat((18 + Math.random() * 14).toFixed(1)),
      humidity:    parseFloat((40 + Math.random() * 45).toFixed(1)),
      timestamp:   new Date().toISOString(),
    },
    // 10 исторических точек для графика (от старых к новым)
    history: Array.from({ length: 10 }, (_, k) => ({
      temperature: parseFloat((18 + Math.random() * 14).toFixed(1)),
      humidity:    parseFloat((40 + Math.random() * 45).toFixed(1)),
      timestamp:   new Date(Date.now() - (9 - k) * 30_000).toISOString(),
    })),
  }));

  return [
    ...dhtSensors,
    {
      id:     'soil-center',
      name:   'Влажность почвы',
      type:   'soil',
      zone:   'center',
      online: true,
      latest: {
        soilMoisture: parseFloat((25 + Math.random() * 55).toFixed(1)),
        timestamp:    new Date().toISOString(),
      },
      history: [],
    },
    {
      id:     'rain-center',
      name:   'Датчик дождя',
      type:   'rain',
      zone:   'center',
      online: true,
      latest: {
        rain:      Math.random() > 0.7,
        timestamp: new Date().toISOString(),
      },
      history: [],
    },
  ];
}

export interface SensorsState {
  sensors:   Sensor[];
  loading:   boolean;
  error:     string | null;
  connected: boolean; // WebSocket соединение активно
}

export function useSensors(): SensorsState {
  const [sensors, setSensors] = useState<Sensor[]>(buildMockSensors);
  const [loading, setLoading] = useState(true);
  const [error] = useState<string | null>(null);

  // useWebSocket типизирован: ожидаем массив датчиков от сервера
  const { lastMessage, connected } = useWebSocket<Sensor[]>(WS_URL);

  // При старте делаем REST-запрос для получения начального состояния
  useEffect(() => {
    fetch(`${API_BASE}/api/sensors`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<Sensor[]>;
      })
      .then((data) => {
        setSensors(data);
        setLoading(false);
      })
      .catch(() => {
        // Бэкенд недоступен — работаем на mock-данных
        setLoading(false);
      });
  }, []);

  // Каждое WebSocket-сообщение заменяет весь список датчиков
  useEffect(() => {
    if (lastMessage) setSensors(lastMessage);
  }, [lastMessage]);

  // В режиме разработки (нет WS) обновляем mock каждые 5 секунд
  useEffect(() => {
    if (connected) return;
    const id = setInterval(() => setSensors(buildMockSensors()), 5_000);
    return () => clearInterval(id);
  }, [connected]);

  return { sensors, loading, error, connected };
}
