import React from 'react';

const MobileCard = ({ icon, title, subtitle, children }) => {
  const cardStyle = {
    width: '100%',
    maxWidth: '100%',
    margin: '0 auto 10px',
    padding: '16px',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(10, 38, 71, 0.1)',
    borderLeft: '3px solid #0a2647',
    boxSizing: 'border-box'
  };

  const iconStyle = {
    flexShrink: 0,
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(10, 38, 71, 0.05)',
    borderRadius: '50%',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
  };

  const contentStyle = {
    flex: 1,
    minWidth: 0
  };

  const titleStyle = {
    display: 'block',
    fontWeight: '500',
    fontSize: '1rem',
    marginBottom: '3px',
    color: '#333'
  };

  const subtitleStyle = {
    display: 'block',
    fontSize: '0.85rem',
    color: '#666',
    marginBottom: '4px'
  };

  return (
    <div style={cardStyle}>
      <div style={iconStyle}>
        <i className={icon} aria-hidden="true" style={{ color: '#0a2647', fontSize: '1.1rem' }}></i>
      </div>
      <div style={contentStyle}>
        <span style={titleStyle}>{title}</span>
        {subtitle && <span style={subtitleStyle}>{subtitle}</span>}
        {children}
      </div>
    </div>
  );
};

export default MobileCard;