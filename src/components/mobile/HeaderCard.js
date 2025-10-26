import React from 'react';

const HeaderCard = ({ icon, title }) => {
  const cardStyle = {
    width: '100%',
    maxWidth: '100%',
    margin: '0 auto 10px',
    padding: '12px 16px',
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#0a2647',
    color: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
    boxSizing: 'border-box'
  };

  const iconStyle = {
    marginRight: '10px',
    fontSize: '1.2rem'
  };

  const titleStyle = {
    fontWeight: '600',
    fontSize: '1.1rem'
  };

  return (
    <div style={cardStyle}>
      <i className={icon} style={iconStyle}></i>
      <span style={titleStyle}>{title}</span>
    </div>
  );
};

export default HeaderCard;