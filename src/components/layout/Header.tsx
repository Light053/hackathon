import React from 'react';
import { formatTime } from '../../utils/sensorHelpers';

interface Props {
  connected: boolean;
  updatedAt: string; // ISO timestamp последнего обновления
}

export function Header({ connected, updatedAt }: Props) {
  return (
    <header className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
      {/* Лого и название */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center text-xl">
          🌳
        </div>
        <div>
          <h1 className="text-white font-bold text-xl leading-tight">FruitGuard</h1>
          <p className="text-gray-500 text-xs">Мониторинг фруктового сада</p>
        </div>
      </div>

      {/* Статус соединения */}
      <div className="flex items-center gap-4">
        <span className="text-gray-500 text-xs hidden sm:block">
          Обновлено: {formatTime(updatedAt)}
        </span>

        <div className="flex items-center gap-2 bg-gray-800 rounded-full px-3 py-1.5">
          <span
            className={`w-2 h-2 rounded-full ${
              connected ? 'bg-green-400 animate-pulse' : 'bg-yellow-400'
            }`}
          />
          <span className="text-xs text-gray-300">
            {connected ? 'Live' : 'Mock'}
          </span>
        </div>
      </div>
    </header>
  );
}
