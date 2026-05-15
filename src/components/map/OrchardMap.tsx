import React from 'react';
import { Sensor } from '../../types/sensor';
import { QuadrantCell } from './QuadrantCell';
import { ZONE_LABELS } from '../../utils/constants';

interface Props {
  sensors: Sensor[];
}

// Возвращает DHT11-датчик для указанного квадранта
function getDht(sensors: Sensor[], zone: string): Sensor | undefined {
  return sensors.find((s) => s.zone === zone && s.type === 'dht11');
}

export function OrchardMap({ sensors }: Props) {
  const centerSensors = sensors.filter((s) => s.zone === 'center');

  // Сетка сада: квадранты по углам, центр посередине.
  // Пустые <div> нужны чтобы q1/q2 были в углах, а не рядом.
  //
  //  [ Q1 ] [    ] [ Q2 ]
  //  [    ] [ ЦТР] [    ]
  //  [ Q3 ] [    ] [ Q4 ]

  return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
      <h2 className="text-white font-semibold text-lg mb-5 flex items-center gap-2">
        <span>🗺</span>
        <span>Карта сада</span>
      </h2>

      <div className="grid grid-cols-3 gap-3">
        {/* Ряд 1 */}
        <QuadrantCell label={ZONE_LABELS.q1} dht={getDht(sensors, 'q1')} />
        <div />
        <QuadrantCell label={ZONE_LABELS.q2} dht={getDht(sensors, 'q2')} />

        {/* Ряд 2 */}
        <div />
        <QuadrantCell label={ZONE_LABELS.center} extra={centerSensors} isCenter />
        <div />

        {/* Ряд 3 */}
        <QuadrantCell label={ZONE_LABELS.q3} dht={getDht(sensors, 'q3')} />
        <div />
        <QuadrantCell label={ZONE_LABELS.q4} dht={getDht(sensors, 'q4')} />
      </div>

      {/* Легенда цветов */}
      <div className="mt-5 flex flex-wrap gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" /> Холодно (&lt;10°)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-400 inline-block" /> Норма (10–30°)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-400 inline-block" /> Жарко (&gt;30°)
        </span>
      </div>
    </div>
  );
}
