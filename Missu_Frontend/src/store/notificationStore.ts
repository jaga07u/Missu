import { create } from 'zustand';
import { Notification } from '../types';

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Notification) => void;
  markAsRead: (notificationId: string) => void;
  setNotifications: (notifications: Notification[]) => void;
  addNotifications: (newNotifications: Notification[] | Notification, unread: number) => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  unreadCount: 0,

  // Add a single notification with deduplication
  addNotification: (notification) =>
    set((state) => {
      const exists = state.notifications.some((n) => n.id === notification.id);
      if (exists) return state; // If duplicate, return current state

      return {
        notifications: [notification, ...state.notifications],
        unreadCount: state.unreadCount + 1,
      };
    }),

  // Add multiple or a single notification with deduplication
  addNotifications: (newNotifications, unread) =>
    set((state) => {
      const notificationsToAdd = Array.isArray(newNotifications)
        ? newNotifications.filter((n) => !state.notifications.some((existing) => existing.id === n.id))
        : [newNotifications].filter((n) => !state.notifications.some((existing) => existing.id === n.id));

      return {
        notifications: [...notificationsToAdd, ...state.notifications],
      //  unreadCount:state.notifications.length,
      };
    }),

  // Mark a notification as read
  markAsRead: (notificationId) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === notificationId ? { ...n, read: true } : n
      ),
      unreadCount: Math.max(state.unreadCount - 1, 0),
    })),

  // Replace notifications and calculate unread count
  setNotifications: (notifications) =>
    set({
      notifications,
      unreadCount: notifications.filter((n) => !n.read).length,
    }),
}));
