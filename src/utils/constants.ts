// Адреса бэкенда берём из .env, с fallback на localhost
export const API_BASE = process.env.REACT_APP_API_URL ?? 'http://localhost:8080';
export const WS_URL   = process.env.REACT_APP_WS_URL  ?? 'ws://localhost:8080/ws';

// Человекочитаемые названия зон
export const ZONE_LABELS: Record<string, string> = {
  q1:     'Квадрат 1',
  q2:     'Квадрат 2',
  q3:     'Квадрат 3',
  q4:     'Квадрат 4',
  center: 'Центр',
};

// Пороги для цветовой индикации температуры
export const TEMP_THRESHOLDS = {
  cold: 10, // ниже — синий (холодно)
  hot:  30, // выше  — красный (жарко)
};

// Через сколько мс считать показание устаревшим
export const STALE_THRESHOLD_MS = 60_000;
