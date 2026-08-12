import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { notificationApi } from "../api/notifications";
import { useAuth } from "./AuthContext";

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const refresh = useCallback(async () => {
    if (!user) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }
    try {
      const res = await notificationApi.list();
      setNotifications(res.data.notifications);
      setUnreadCount(res.data.unreadCount);
    } catch {
      // silent - notification bell is non-critical
    }
  }, [user]);

  useEffect(() => {
    refresh();
    if (!user) return;
    // Poll every 30s since there's no external push/websocket service in this build.
    const interval = setInterval(refresh, 30000);
    return () => clearInterval(interval);
  }, [user, refresh]);

  async function markRead(id) {
    await notificationApi.markRead(id);
    refresh();
  }

  async function markAllRead() {
    await notificationApi.markAllRead();
    refresh();
  }

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, refresh, markRead, markAllRead }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotifications must be used within NotificationProvider");
  return ctx;
}
