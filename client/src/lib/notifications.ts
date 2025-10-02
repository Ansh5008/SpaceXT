export async function requestNotificationPermission(): Promise<boolean> {
  if (!('Notification' in window)) {
    console.log('This browser does not support notifications');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
}

export function showNotification(title: string, options?: NotificationOptions) {
  if (!('Notification' in window)) {
    console.log('Notifications not supported:', title);
    return;
  }

  if (Notification.permission === 'granted') {
    new Notification(title, {
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      ...options,
    });
  }
}

export function checkXClassFlare(classType: string): boolean {
  return classType?.charAt(0) === 'X';
}

export function notifyXClassFlare(classType: string, peakTime: string) {
  const formattedTime = new Date(peakTime).toLocaleString();
  showNotification('Critical Solar Flare Detected!', {
    body: `${classType} solar flare detected at ${formattedTime}`,
    tag: 'x-class-flare',
    requireInteraction: true,
    data: { classType, peakTime },
  });
}
