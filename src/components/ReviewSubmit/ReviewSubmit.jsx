import React from 'react';
import './ReviewSubmit.css';
import { ViewIcon } from '../icons/Icons';

const ReviewSubmit = ({
  title,
  subtitle,
  buttonText = "View",
  rtl = false,
  onView
}) => {
  return (
    <div className={`review-submit ${rtl ? 'rtl' : ''}`}>
      <div className="review-info">
        <h3 className="review-title">{title}</h3>
        <p className="review-subtitle">{subtitle}</p>
      </div>
      <div className="review-actions">
        <button className="review-btn" onClick={onView}>
          <ViewIcon size={24} color="#ffffff" />
          <span>{buttonText}</span>
        </button>
      </div>
    </div>
  );
};

export default ReviewSubmit;

