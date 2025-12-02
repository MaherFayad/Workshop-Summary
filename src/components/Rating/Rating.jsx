import React from 'react';
import './Rating.css';
import { StarIcon } from '../icons/Icons';

const Rating = ({
  value = 0,
  max = 5,
  onChange,
  readonly = false,
  size = 24
}) => {
  const handleClick = (index) => {
    if (!readonly && onChange) {
      onChange(index + 1);
    }
  };

  return (
    <div className="rating">
      {[...Array(max)].map((_, index) => (
        <button
          key={index}
          className={`rating-star ${index < value ? 'filled' : ''} ${readonly ? 'readonly' : ''}`}
          onClick={() => handleClick(index)}
          disabled={readonly}
        >
          <StarIcon 
            size={size} 
            color={index < value ? "#f59e0b" : "#6c737f"} 
            filled={index < value}
          />
        </button>
      ))}
    </div>
  );
};

export default Rating;

