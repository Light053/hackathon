import React from 'react';
import { Sensor } from '../../types/sensor';
import { tempColorClass } from '../../utils/sensorHelpers';

interface Props {
  label: string;
  dht?:  Sensor; // DHT11 датчик квадранта
  extra?: Sensor[]; // центральные датчики (почва, дождь)
  isCenter?: boolean;
}

export function QuadrantCell({ label, dht, extra = [], isCenter }: Props) {
  const soil = extra.find((s) => s.type === 'soil');
  const rain = extra.find((s) => s.type === 'rain');

  const hasData = dht || soil || rain;

  return (
    <div
      className={`
        relative flex flex-col items-center justify-center rounded-2xl border p-4 min-h-[150px]
        transition-all duration-300
        ${isCenter
          ? 'bg-gray-800/40 border-gray-600'
          : 'bg-gray-800/60 border-gray-700 hover:border-green-500 hover:bg-gray-700/50 cursor-default'}
      `}
    >
      {/* Название зоны */}
      <p className="text-xs text-gray-500 uppercase tracking-wider mb-2 font-medium">
        {label}
      </p>

      {hasData ? (
        <div className="text-center space-y-1.5">
          {dht?.latest.temperature !== undefined && (
            <p className={`text-3xl font-bold ${tempColorClass(dht.latest.temperature)}`}>
              {dht.latest.temperature.toFixed(1)}°
            </p>
          )}
          {dht?.latest.humidity !== undefined && (
            <p className="text-xs text-cyan-300">
              💧 {dht.latest.humidity.toFixed(0)}%
            </p>
          )}
          {soil?.latest.soilMoisture !== undefined && (
            <p className="text-xs text-amber-300">
              🌱 Почва {soil.latest.soilMoisture.toFixed(0)}%
            </p>
          )}
          {rain && (
            <p className={`text-xs ${rain.latest.rain ? 'text-blue-400' : 'text-gray-500'}`}>
              {rain.latest.rain ? '🌧 Дождь' : '☀️ Ясно'}
            </p>
          )}
        </div>
      ) : (
        <p className="text-gray-700 text-xs">Нет данных</p>
      )}

      {/* Декоративное дерево */}
      <span className="absolute bottom-2 right-3 text-base opacity-10 select-none">🌳</span>
    </div>
  );
}
