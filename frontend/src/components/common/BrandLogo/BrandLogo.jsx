import React from 'react';
import './BrandLogo.css';

export default function BrandLogo({ onClick, asLink = false, className = '' }) {
  const content = (
    <>
      <div className="brand-icon">✚</div>
      <span>
        PharmaCare<span className="brand-plus">+</span>
      </span>
    </>
  );

  if (asLink) {
    return (
      <a
        href="#home"
        className={`brand-logo ${className}`.trim()}
        aria-label="PharmaCare Home"
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return <div className={`brand-logo ${className}`.trim()}>{content}</div>;
}
