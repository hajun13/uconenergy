import React from 'react';
import { motion } from 'framer-motion';
import HeaderCard from './HeaderCard';
import SubCard from './SubCard';

const DepartmentPage = ({ department, items }) => {
  const containerStyle = {
    width: '92%',
    maxWidth: '500px',
    margin: '0 auto',
    paddingBottom: '20px'
  };

  return (
    <motion.div
      className="department-page-container"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3, duration: 0.5 }}
      style={containerStyle}
    >
      <HeaderCard 
        icon={department.icon || "fas fa-briefcase"} 
        title={department.title || "사업부"} 
      />
      
      <div style={{ width: '100%' }}>
        {items.map((item) => (
          <SubCard
            key={item.id}
            icon={item.icon}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default DepartmentPage;