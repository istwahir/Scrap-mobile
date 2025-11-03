// Notifications service disabled for Expo Go compatibility
// Use a development build to enable push notifications
// See: https://docs.expo.dev/develop/development-builds/introduction/

export default {
  requestPermissions: async () => false,
  registerForPushNotifications: async () => null,
  sendLocalNotification: async () => '',
  scheduleNotification: async () => '',
  cancelNotification: async () => {},
  cancelAllNotifications: async () => {},
  getScheduledNotifications: async () => [],
  addNotificationReceivedListener: () => ({ remove: () => {} }),
  addNotificationResponseReceivedListener: () => ({ remove: () => {} }),
  removeNotificationListener: () => {},
};
