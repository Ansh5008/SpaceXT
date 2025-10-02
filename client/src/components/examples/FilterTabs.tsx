import { useState } from 'react';
import FilterTabs from '../FilterTabs';

export default function FilterTabsExample() {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <div className="p-4">
      <FilterTabs
        activeFilter={activeFilter}
        onFilterChange={(filter) => {
          setActiveFilter(filter);
          console.log('Filter changed to:', filter);
        }}
      />
      <p className="mt-4 text-sm text-muted-foreground">Active filter: {activeFilter}</p>
    </div>
  );
}
