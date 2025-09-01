import React from 'react';

interface FilterTabsProps {
  activeFilter: 'all' | 'blog' | 'project';
  onFilterChange: (filter: 'all' | 'blog' | 'project') => void;
}

const FilterTabs: React.FC<FilterTabsProps> = ({ activeFilter, onFilterChange }) => {
  const tabs = [
    { id: 'all', label: 'All Posts', count: '' },
    { id: 'blog', label: 'Blog Posts', count: '' },
    { id: 'project', label: 'Projects', count: '' }
  ] as const;

  return (
    <div className="flex justify-center mb-8">
      <div className="inline-flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1 transition-colors duration-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onFilterChange(tab.id)}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              activeFilter === tab.id
                ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterTabs;