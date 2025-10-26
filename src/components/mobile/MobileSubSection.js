import React from 'react';
import { motion } from 'framer-motion';
import HeaderCard from './HeaderCard';
import SubCard from './SubCard';

const MobileSubSection = ({ title, icon, items }) => {
  const containerStyle = {
    width: '92%',
    maxWidth: '500px',
    margin: '0 auto 20px',
    paddingBottom: '10px'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      style={containerStyle}
    >
      <HeaderCard 
        icon={icon} 
        title={title} 
      />
      
      <div style={{ width: '100%' }}>
        {items.map((item) => (
          <SubCard
            key={item.id}
            icon={item.icon}
            title={item.title}
            subtitle={item.description}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default MobileSubSection;