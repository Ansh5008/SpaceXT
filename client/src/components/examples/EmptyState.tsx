import EmptyState from '../EmptyState';

export default function EmptyStateExample() {
  return (
    <div className="p-4">
      <EmptyState
        message="No Active Alerts"
        description="You'll be notified when critical X-class solar flares are detected."
      />
    </div>
  );
}
