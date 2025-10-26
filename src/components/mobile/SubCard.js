import React from 'react';

const SubCard = ({ icon, title, description }) => {
  const cardStyle = {
    width: '92%',
    maxWidth: '500px',
    margin: '0 auto 10px',
    padding: '16px',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(10, 38, 71, 0.1)',
    borderLeft: '3px solid #4caf50', // 구분을 위해 약간 다른 색상 사용
    boxSizing: 'border-box'
  };

  const iconStyle = {
    flexShrink: 0,
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(76, 175, 80, 0.05)',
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
    marginBottom: description ? '3px' : '0',
    color: '#333'
  };

  const descriptionStyle = {
    display: 'block',
    fontSize: '0.85rem',
    color: '#666',
    lineHeight: '1.4'
  };

  return (
    <div style={cardStyle}>
      <div style={iconStyle}>
        <i className={icon} aria-hidden="true" style={{ color: '#4caf50', fontSize: '1.1rem' }}></i>
      </div>
      <div style={contentStyle}>
        <span style={titleStyle}>{title}</span>
        {description && <span style={descriptionStyle}>{description}</span>}
      </div>
    </div>
  );
};

export default SubCard;