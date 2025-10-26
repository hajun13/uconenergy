import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { t } from '../../translations';
import MobileCard from './MobileCard';
import HeaderCard from './HeaderCard';

const MobileOrganization = ({ data }) => {
  const { language } = useLanguage();
  const containerStyle = {
    width: '100%',
    maxWidth: '100%',
    margin: '0 auto',
    paddingBottom: '20px'
  };

  return (
    <motion.div
      className="mobile-organization-container"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5, duration: 0.5 }}
      style={containerStyle}
    >
      <HeaderCard 
        icon="fas fa-user-tie" 
        title={t('organization.ceo', language)}
      />
      
      <div style={{ width: '100%' }}>
        {data.map((department) => (
          <MobileCard
            key={department.id}
            icon={department.icon}
            title={department.title}
          >
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '2px', 
              marginTop: '4px',
              fontSize: '0.85rem',
              color: '#666'
            }}>
              {department.items.map((item) => (
                <span key={item.id} style={{ marginBottom: '2px' }}>
                  • {item.title}
                </span>
              ))}
            </div>
          </MobileCard>
        ))}
      </div>
    </motion.div>
  );
};

export default MobileOrganization;