import React from 'react';
import { Header }     from './components/layout/Header';
import { OrchardMap } from './components/map/OrchardMap';
import { SensorCard } from './components/sensors/SensorCard';
import { useSensors }  from './hooks/useSensors';

export default function App() {
  const { sensors, loading, connected } = useSensors();

  // Последнее известное время обновления из любого датчика
  const updatedAt =
    sensors[0]?.latest.timestamp ?? new Date().toISOString();

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <Header connected={connected} updatedAt={updatedAt} />

      <main className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto w-full">
        {loading ? (
          // Спиннер загрузки
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          // Основной макет: карта занимает 2/3, карточки датчиков — 1/3
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

            {/* Карта сада */}
            <div className="xl:col-span-2">
              <OrchardMap sensors={sensors} />
            </div>

            {/* Боковая панель с карточками датчиков */}
            <aside className="space-y-3">
              <h2 className="text-white font-semibold flex items-center gap-2">
                <span>📡</span>
                <span>Датчики</span>
                <span className="ml-auto text-xs text-gray-500 font-normal">
                  {sensors.length} активных
                </span>
              </h2>

              {sensors.map((sensor) => (
                <SensorCard key={sensor.id} sensor={sensor} />
              ))}
            </aside>

          </div>
        )}
      </main>
    </div>
  );
}
