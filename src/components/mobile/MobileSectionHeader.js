import React from 'react';

const MobileSectionHeader = ({ icon, title }) => {
  const headerStyle = {
    width: '92%',
    maxWidth: '500px',
    margin: '20px auto 15px',
    padding: '16px',
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#0a2647',
    color: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
    boxSizing: 'border-box'
  };

  const iconStyle = {
    marginRight: '12px',
    fontSize: '1.3rem'
  };

  const titleStyle = {
    fontWeight: '600',
    fontSize: '1.2rem'
  };

  return (
    <div style={headerStyle}>
      <i className={icon} style={iconStyle}></i>
      <span style={titleStyle}>{title}</span>
    </div>
  );
};

export default MobileSectionHeader;