import React from 'react';
import { Button } from '@/components/ui/button';

const CategoryNav = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-wrap gap-3 mb-8">
      <Button
        variant={activeCategory === 'all' ? 'default' : 'outline'}
        onClick={() => onCategoryChange('all')}
        className="transition-all duration-200 hover:scale-105 active:scale-[0.98]"
      >
        All
      </Button>
      {categories.map((category) => (
        <Button
          key={category}
          variant={activeCategory === category ? 'default' : 'outline'}
          onClick={() => onCategoryChange(category)}
          className="transition-all duration-200 hover:scale-105 active:scale-[0.98]"
        >
          {category}
        </Button>
      ))}
    </div>
  );
};

export default CategoryNav;