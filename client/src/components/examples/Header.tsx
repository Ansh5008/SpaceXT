import { useState } from 'react';
import Header from '../Header';

export default function HeaderExample() {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    console.log('Refresh clicked');
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <Header
      lastUpdated={new Date().toISOString()}
      onRefresh={handleRefresh}
      notificationCount={3}
      onNotificationClick={() => console.log('Notifications clicked')}
      isRefreshing={isRefreshing}
    />
  );
}
