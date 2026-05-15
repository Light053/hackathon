import { useEffect, useRef, useState } from 'react';

interface WsState<T> {
  lastMessage: T | null;
  connected: boolean;
}

// Параметр T — тип JSON-сообщений, которые шлёт сервер.
// При размонтировании компонента соединение закрывается автоматически.
export function useWebSocket<T>(url: string): WsState<T> {
  const [lastMessage, setLastMessage] = useState<T | null>(null);
  const [connected, setConnected]     = useState(false);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    let ws: WebSocket;

    try {
      ws = new WebSocket(url);
    } catch {
      // URL недоступен — выходим молча (бэкенд ещё не запущен)
      return;
    }

    wsRef.current = ws;
    ws.onopen    = () => setConnected(true);
    ws.onclose   = () => setConnected(false);
    ws.onerror   = () => setConnected(false);
    ws.onmessage = (event) => {
      try {
        setLastMessage(JSON.parse(event.data) as T);
      } catch {
        // игнорируем невалидный JSON
      }
    };

    return () => ws.close();
  }, [url]); // переподключаемся только если сменился URL

  return { lastMessage, connected };
}
