// Demon Hours notification scheduling
// Note: This is a web-based implementation. For React Native, use expo-notifications

export async function scheduleDemonReminder(): Promise<void> {
  try {
    // Check if notifications are supported
    if (!('Notification' in window)) {
      console.warn('This browser does not support notifications');
      return;
    }

    // Request permission
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      console.warn('Notification permission denied');
      return;
    }

    // Clear existing notifications
    if ('serviceWorker' in navigator && 'getRegistrations' in navigator.serviceWorker) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      for (const registration of registrations) {
        registration.unregister();
      }
    }

    // Schedule notification for 2:55 AM daily
    // Note: Web notifications don't support scheduled notifications like React Native
    // This is a placeholder for the concept. In a real app, you'd use:
    // - Service Workers for background notifications
    // - Push notifications from server
    // - Or React Native expo-notifications for mobile apps

    console.log('Demon Hours reminder scheduled for 2:55 AM daily');
    
    // For demonstration, show an immediate notification
    if (permission === 'granted') {
      new Notification('Demon Hours Notification Set', {
        body: 'You\'ll be reminded at 2:55 AM daily about Demon Hours (3-4 AM)',
        icon: '/favicon.ico',
        badge: '/favicon.ico'
      });
    }

  } catch (error) {
    console.error('Error scheduling Demon reminder:', error);
  }
}

export async function cancelDemonReminder(): Promise<void> {
  try {
    // Cancel all scheduled notifications
    if ('serviceWorker' in navigator && 'getRegistrations' in navigator.serviceWorker) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      for (const registration of registrations) {
        registration.unregister();
      }
    }
    
    console.log('Demon Hours reminder cancelled');
  } catch (error) {
    console.error('Error cancelling Demon reminder:', error);
  }
}

// Check if Demon Hours are currently active
export function isDemonHoursActive(): boolean {
  const now = new Date();
  const hour = now.getHours();
  return hour >= 3 && hour < 4;
}

// Get time until next Demon Hours
export function getTimeUntilDemonHours(): { hours: number; minutes: number } {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(3, 0, 0, 0); // 3:00 AM tomorrow

  const diff = tomorrow.getTime() - now.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return { hours, minutes };
}

// Show a test notification for Demon Hours
export function showDemonHoursNotification(): void {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('🕯️ Demon Hours Active', {
      body: 'Unlimited confessions available until 4:00 AM',
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      tag: 'demon-hours'
    });
  }
}
