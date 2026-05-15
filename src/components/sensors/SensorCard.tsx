import { Sensor } from "../../types/sensor";
import {
  tempColorClass,
  humidityColorClass,
  soilLabel,
  isSensorStale,
  formatTime,
} from "../../utils/sensorHelpers";
import { ZONE_LABELS } from "../../utils/constants";

interface Props {
  sensor: Sensor;
}

// Иконка зависит от типа датчика
function sensorIcon(type: Sensor["type"]): string {
  if (type === "dht11") return "🌡";
  if (type === "soil") return "🌱";
  return "🌧";
}

export function SensorCard({ sensor }: Props) {
  const { latest } = sensor;
  const stale = isSensorStale(latest.timestamp);

  return (
    <div
      className={`bg-gray-800 rounded-xl p-4 border transition-colors ${
        stale ?
          "border-gray-700 opacity-60"
        : "border-gray-700 hover:border-green-600"
      }`}
    >
      {/* Шапка карточки */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span>{sensorIcon(sensor.type)}</span>
          <span className="text-white text-sm font-semibold">
            {sensor.name}
          </span>
        </div>
        <span
          className={`w-2 h-2 rounded-full ${sensor.online && !stale ? "bg-green-400" : "bg-gray-600"}`}
        />
      </div>

      {/* Зона */}
      <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">
        {ZONE_LABELS[sensor.zone]}
      </p>

      {/* Показания */}
      <div className="space-y-2 text-sm">
        {latest.temperature !== undefined && (
          <Row
            label="Температура"
            value={`${latest.temperature.toFixed(1)} °C`}
            valueClass={tempColorClass(latest.temperature)}
          />
        )}
        {latest.humidity !== undefined && (
          <Row
            label="Влажность воздуха"
            value={`${latest.humidity.toFixed(0)} %`}
            valueClass={humidityColorClass(latest.humidity)}
          />
        )}
        {latest.soilMoisture !== undefined && (
          <Row
            label="Влажность почвы"
            value={`${latest.soilMoisture.toFixed(0)} % · ${soilLabel(latest.soilMoisture)}`}
            valueClass="text-amber-300"
          />
        )}
        {latest.rain !== undefined && (
          <Row
            label="Осадки"
            value={latest.rain ? "Идёт дождь" : "Без осадков"}
            valueClass={latest.rain ? "text-blue-400" : "text-gray-400"}
          />
        )}
      </div>

      {/* Время последнего обновления */}
      <p className="text-xs text-gray-600 mt-3">
        {formatTime(latest.timestamp)}
      </p>
    </div>
  );
}

// Вспомогательная строка label + value внутри карточки
function Row({
  label,
  value,
  valueClass,
}: {
  label: string;
  value: string;
  valueClass: string;
}) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-gray-400">{label}</span>
      <span className={`font-medium ${valueClass}`}>{value}</span>
    </div>
  );
}
