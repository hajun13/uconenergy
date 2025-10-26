import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../translations';
import getOrganizationData from '../data/organization';
import '../styles/components/organization.css';
import MobileOrganization from './mobile/MobileOrganization';

const Organization = ({ isHomePage = false }) => {
  const { language } = useLanguage();
  const organizationData = getOrganizationData(language);
  
  // 애니메이션 설정
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const departmentVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className={`organization section ${isHomePage ? '' : 'organization-page'}`}>
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2>{t('organization.title', language)}</h2>
          <p>
            {language === 'ko' ? (
              <>
                유콘에너지는 전문화된 사업부를 통해 다양한 분야에서 전문적인 서비스를 제공합니다.
                <br className="hidden-mobile" />
                각 부서의 전문성과 협업을 통해 최상의 결과물을 만들어냅니다.
              </>
            ) : (
              <>
                UCON ENERGY provides professional services in various fields through specialized business divisions.
                <br className="hidden-mobile" />
                We create the best results through the expertise and collaboration of each department.
              </>
            )}
          </p>
        </motion.div>

        <motion.div
          className="org-chart"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {organizationData.map((department) => (
            <motion.div
              key={department.id}
              className="org-level"
              variants={departmentVariants}
            >
              <div className="org-department">
                <i className={department.icon}></i> {department.title}
              </div>
              
              <div className="org-items">
                {department.items.map((item) => (
                  <div key={item.id} className="org-item">
                    <h4>
                      <i className={item.icon}></i> {item.title}
                    </h4>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {isHomePage && (
          <>
            {/* 데스크탑 버전 조직도 */}
            <motion.div
              className="org-diagram desktop-only"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <div className="org-diagram-center">
                <div className="org-diagram-item org-diagram-ceo">
                  <i className="fas fa-user-tie"></i>
                  <span>{t('organization.ceo', language)}</span>
                </div>
              </div>
              
              <div className="org-diagram-departments">
                {organizationData.map((department) => (
                  <div key={department.id} className="org-diagram-item">
                    <i className={department.icon}></i>
                    <span>{department.title}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            {/* 모바일 버전 조직도 */}
            <div className="mobile-only">
              <MobileOrganization data={organizationData} />
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Organization;