const getServicesData = (language = 'ko') => {
  return [
    {
      id: 1,
      title: language === 'ko' ? '제어사업부' : 'Control Division',
      subtitle: language === 'ko' ? 
        '산업용 설비 제어판넬 설계, 프로그래밍 및 제작' : 
        'Industrial Equipment Control Panel Design, Programming and Manufacturing',
      description: language === 'ko' ? 
        '유콘에너지의 제어사업부는 PLC, HMI, SCADA 전문 기술을 활용하여 고객 맞춤형 산업 자동화 솔루션을 제공합니다. 설계부터 프로그래밍, 제작까지 모든 과정을 관리하며 최적의 산업용 설비 제어 시스템을 구축합니다.' :
        'UCON ENERGY\'s Control Division provides customized industrial automation solutions using PLC, HMI, and SCADA expertise. We manage all processes from design to programming and manufacturing to build optimal industrial equipment control systems.',
      detailedDescription: language === 'ko' ?
        '산업 자동화의 핵심인 제어 시스템은 공장과 설비의 효율성을 결정짓는 중요한 요소입니다. 유콘에너지는 다양한 산업 환경에서의 경험을 바탕으로 각 산업과 공정에 최적화된 제어 시스템을 설계하고 구현합니다. PLC 프로그래밍, HMI 디자인, SCADA 시스템 구축에 이르기까지 통합적인 서비스를 제공하여 생산성 향상과 운영 효율화를 지원합니다.' :
        'Control systems, the core of industrial automation, are crucial factors that determine the efficiency of factories and facilities. Based on experience in various industrial environments, UCON ENERGY designs and implements control systems optimized for each industry and process. We provide integrated services from PLC programming and HMI design to SCADA system construction to support productivity improvement and operational efficiency.',
      features: language === 'ko' ? [
        '산업용 설비 제어판넬 설계 및 제작',
        'PLC 프로그래밍 및 시스템 통합',
        'HMI 설계 및 구현',
        'SCADA 시스템 개발',
        '제어 시스템 유지보수 및 업그레이드'
      ] : [
        'Industrial equipment control panel design and manufacturing',
        'PLC programming and system integration',
        'HMI design and implementation',
        'SCADA system development',
        'Control system maintenance and upgrades'
      ],
      image: "/images/services/control-systems.jpg",
      icon: "fas fa-microchip",
      benefits: language === 'ko' ? [
        '생산 효율성 향상',
        '운영 비용 절감',
        '품질 관리 강화',
        '실시간 모니터링 및 제어',
        '안정적인 시스템 운영'
      ] : [
        'Improved production efficiency',
        'Reduced operating costs',
        'Enhanced quality control',
        'Real-time monitoring and control',
        'Stable system operation'
      ]
    },
    {
      id: 2,
      title: language === 'ko' ? '터보 압축기 설계' : 'Turbo Compressor Design',
      subtitle: language === 'ko' ?
        '터보 압축기, 블로워 설계 및 개발' :
        'Turbo Compressor and Blower Design and Development',
      description: language === 'ko' ?
        '임펠러(IMPELLER) 설계와 동특성 해석 기술을 바탕으로 고효율 터보 압축기와 블로워를 설계 및 개발합니다. 에너지 효율을 극대화하고 안정적인 운영을 보장하는 솔루션을 제공합니다.' :
        'Based on impeller design and dynamic analysis technology, we design and develop high-efficiency turbo compressors and blowers. We provide solutions that maximize energy efficiency and ensure stable operation.',
      detailedDescription: language === 'ko' ?
        '터보 압축기는 다양한 산업 분야에서 핵심적인 역할을 담당합니다. 유콘에너지는 고급 설계 기술과 동특성 해석 역량을 바탕으로 각 산업 환경에 맞는 최적의 터보 압축기와 블로워 솔루션을 제공합니다. 특히 임펠러 설계에 있어 독자적인 기술력을 보유하고 있으며, 최적의 유체역학적 설계를 통해 에너지 효율성과 내구성을 모두 갖춘 제품을 개발합니다.' :
        'Turbo compressors play a crucial role in various industrial sectors. UCON ENERGY provides optimal turbo compressor and blower solutions for each industrial environment based on advanced design technology and dynamic analysis capabilities. We have proprietary technology in impeller design and develop products with both energy efficiency and durability through optimal fluid dynamic design.',
      features: language === 'ko' ? [
        '임펠러(IMPELLER) 설계 및 최적화',
        '동특성 해석 및 시뮬레이션',
        '고효율 터보 압축기 개발',
        '산업용 블로워 설계',
        '맞춤형 압축 시스템 솔루션'
      ] : [
        'Impeller design and optimization',
        'Dynamic analysis and simulation',
        'High-efficiency turbo compressor development',
        'Industrial blower design',
        'Customized compression system solutions'
      ],
      image: "/images/services/turbo-compressor.jpg",
      icon: "fas fa-cogs",
      benefits: language === 'ko' ? [
        '에너지 소비 절감',
        '소음 및 진동 감소',
        '긴 수명과 안정적인 성능',
        '유지보수 비용 절감',
        '환경 친화적 설계'
      ] : [
        'Reduced energy consumption',
        'Reduced noise and vibration',
        'Long life and stable performance',
        'Reduced maintenance costs',
        'Environmentally friendly design'
      ]
    },
    {
      id: 3,
      title: language === 'ko' ? '에너지 사업' : 'Energy Business',
      subtitle: language === 'ko' ?
        '통합 전력품질 및 에너지 효율화 솔루션' :
        'Integrated Power Quality and Energy Efficiency Solutions',
      description: language === 'ko' ?
        '전력 절감부터 품질 개선까지 원스톱 에너지 솔루션을 제공합니다. PSD, SVC, Passive Harmonic Filter 등 다양한 전력품질 개선 기술로 에너지 효율성과 비용 절감을 동시에 달성합니다.' :
        'We provide one-stop energy solutions from power saving to quality improvement. Through various power quality improvement technologies such as PSD, SVC, and Passive Harmonic Filter, we achieve both energy efficiency and cost reduction simultaneously.',
      detailedDescription: language === 'ko' ?
        '에너지 사업부는 전력 시스템의 효율성과 안정성을 동시에 향상시키는 통합 솔루션을 제공합니다. 전력 절감 기술(PSD)부터 무효전력 보상(SVC), 고조파 저감(Passive Harmonic Filter), 특수 고조파 대응(영상 고조파필터)까지 포괄적인 전력품질 개선 서비스를 제공합니다. 독일 Janitza社의 고품질 컴포넌트를 기반으로 하여 국제 표준에 부합하는 안정적이고 효율적인 에너지 시스템을 구축합니다.' :
        'The Energy Division provides integrated solutions that simultaneously improve the efficiency and stability of power systems. We offer comprehensive power quality improvement services from power saving technology (PSD), reactive power compensation (SVC), harmonic reduction (Passive Harmonic Filter), to special harmonic response (Zero Sequence Harmonic Filter). Based on high-quality components from Janitza Germany, we build stable and efficient energy systems that meet international standards.',
      features: language === 'ko' ? [
        '통합 전력품질 솔루션',
        '에너지 효율화 시스템',
        '전력 비용 절감 서비스',
        '발전 및 열관리 시스템',
        '맞춤형 에너지 컨설팅'
      ] : [
        'Integrated Power Quality Solutions',
        'Energy Efficiency Systems',
        'Power Cost Reduction Services',
        'Generation and Thermal Management Systems',
        'Customized Energy Consulting'
      ],
      image: "/images/services/energy-solutions.jpg",
      icon: "fas fa-bolt",
      benefits: language === 'ko' ? [
        '전력 소비 절감',
        '전력품질 개선 및 안정화',
        '전기 설비 수명 연장',
        '운영 비용 절감',
        '국제 표준 준수'
      ] : [
        'Reduced power consumption',
        'Power quality improvement and stabilization',
        'Extended electrical equipment life',
        'Reduced operating costs',
        'International standards compliance'
      ],
      subServices: [
        {
          id: 'power-quality-solutions',
          title: language === 'ko' ? '전력품질 개선 솔루션' : 'Power Quality Improvement Solutions',
          description: language === 'ko' ? 
            '무효전력 보상, 고조파 저감, 전력품질 모니터링을 통해 안정적이고 효율적인 전력 시스템을 구축합니다.' :
            'Build stable and efficient power systems through reactive power compensation, harmonic reduction, and power quality monitoring.',
          products: [
            {
              id: 'svc',
              name: language === 'ko' ? 'SVC (Static VAR Compensator)' : 'SVC (Static VAR Compensator)',
              description: language === 'ko' ? '무효전력 보상 및 고조파 저감을 위한 정적 무효전력 보상장치' : 'Static VAR Compensator for reactive power compensation and harmonic reduction',
              image: '/images/products/svc.png',
              detailedDescription: language === 'ko' ?
                '독일 Janitza社의 고품질 컴포넌트를 기반으로 한 정적 무효전력 보상장치입니다. 모듈형 설계로 용량 확장이 용이하며, Prophi7 PF 컨트롤러를 통해 정밀한 제어가 가능합니다.' :
                'Static VAR Compensator based on high-quality components from Janitza Germany. Modular design allows easy capacity expansion and precise control through Prophi7 PF controller.',
              features: language === 'ko' ? [
                '모듈형 디자인 (100kVAR 모듈)',
                '독일 Janitza 컴포넌트',
                'Prophi7 PF 컨트롤러',
                '7%, 14% 리액터 선택',
                '사이리스터 스위치 적용',
                '강제풍냉식 냉각',
                '방전저항 내장'
              ] : [
                'Modular Design (100kVAR modules)',
                'German Janitza Components',
                'Prophi7 PF Controller',
                '7%, 14% Reactor Selection',
                'Thyristor Switch Application',
                'Forced Air Cooling',
                'Built-in Discharge Resistor'
              ],
              specifications: {
                voltage: language === 'ko' ? 'AC 380V ~ 480V' : 'AC 380V ~ 480V',
                frequency: '50/60Hz',
                powerRange: language === 'ko' ? '100kVAR ~ 수MVAr' : '100kVAR ~ Multi MVAr',
                control: 'Prophi7 PF Controller',
                cooling: language === 'ko' ? '강제풍냉식' : 'Forced Air Cooling'
              },
              benefits: language === 'ko' ? [
                '전력품질 개선',
                '역률 개선',
                '고조파 저감',
                '용량 확장 용이',
                '유지보수 편리'
              ] : [
                'Power quality improvement',
                'Power factor correction',
                'Harmonic reduction',
                'Easy capacity expansion',
                'Easy maintenance'
              ]
            },
            {
              id: 'passive-harmonic-filter',
              name: language === 'ko' ? 'Passive Harmonic Filter' : 'Passive Harmonic Filter',
              description: language === 'ko' ? '수동형 고조파 필터 - 6펄스 정류기 드라이브 전용' : 'Passive Harmonic Filter for 6-pulse rectifier drives',
              image: '/images/products/passive-harmonic-filter.png',
              detailedDescription: language === 'ko' ?
                'Schaffner社의 수동형 고조파 필터로 6펄스 정류기 드라이브에 최적화되어 있습니다. IEEE 519 등 국내외 고조파 규제치를 만족하며 경제적이고 효과적인 고조파 저감 솔루션입니다.' :
                'Schaffner\'s passive harmonic filter optimized for 6-pulse rectifier drives. Meets IEEE 519 and other domestic and international harmonic regulations, providing an economical and effective harmonic reduction solution.',
              features: language === 'ko' ? [
                '6펄스 Rectifier 드라이브 전용',
                'IEEE 519 규제치 만족',
                '역률 90~100% 보상',
                '컴팩트 사이즈',
                '유지보수 용이',
                '장수명 소자사용',
                '상태표시 LED 및 접점 구성'
              ] : [
                'Dedicated for 6-pulse rectifier drives',
                'IEEE 519 compliance',
                '90~100% power factor compensation',
                'Compact size',
                'Easy maintenance',
                'Long-life components',
                'Status LED and contact configuration'
              ],
              specifications: {
                voltage: language === 'ko' ? 'AC 380V ~ 480V' : 'AC 380V ~ 480V',
                frequency: '60Hz ± 1Hz',
                powerRange: language === 'ko' ? '5 ~ 500HP / 8 ~ 620A' : '5 ~ 500HP / 8 ~ 620A',
                thd: language === 'ko' ? '< 5% (정격 전력시)' : '< 5% at rated power',
                efficiency: '98.5~99.5%'
              },
              benefits: language === 'ko' ? [
                '고조파 저감',
                '전력품질 개선',
                '전동기 소음/진동 방지',
                'IEEE 519 만족',
                '경제적 솔루션'
              ] : [
                'Harmonic reduction',
                'Power quality improvement',
                'Motor noise/vibration prevention',
                'IEEE 519 compliance',
                'Economical solution'
              ]
            },
            {
              id: 'zero-sequence-harmonic-filter',
              name: language === 'ko' ? '영상 고조파필터' : 'Zero Sequence Harmonic Filter',
              description: language === 'ko' ? '영상 고조파 성분 제거 전용 필터 - 3차 고조파 대응' : 'Specialized filter for zero sequence harmonic elimination - 3rd harmonic mitigation',
              image: '/images/products/zero-sequence-harmonic-filter.png',
              detailedDescription: language === 'ko' ?
                '영상 고조파 성분을 효과적으로 제거하는 전용 필터입니다. 주로 3차 고조파에 대응하며 중성선 전류를 감소시켜 변압기 과열을 방지하고 전력 시스템의 안정성을 향상시킵니다.' :
                'Specialized filter that effectively eliminates zero sequence harmonic components. Primarily responds to 3rd harmonics, reduces neutral current to prevent transformer overheating and improves power system stability.',
              features: language === 'ko' ? [
                '영상 고조파 성분 제거',
                '3차 고조파 대응',
                '중성선 전류 감소',
                '변압기 과열 방지',
                '전력 시스템 안정화',
                '고효율 설계',
                '컴팩트한 구조'
              ] : [
                'Zero sequence harmonic elimination',
                '3rd harmonic mitigation',
                'Neutral current reduction',
                'Transformer overheating prevention',
                'Power system stabilization',
                'High-efficiency design',
                'Compact structure'
              ],
              specifications: {
                voltage: language === 'ko' ? 'AC 380V ~ 480V' : 'AC 380V ~ 480V',
                frequency: '50/60Hz',
                harmonicOrder: language === 'ko' ? '주로 3차 고조파' : 'Primarily 3rd harmonics',
                application: language === 'ko' ? '영상 고조파 제거' : 'Zero sequence harmonic elimination',
                installation: language === 'ko' ? '중성선 연결' : 'Neutral connection'
              },
              benefits: language === 'ko' ? [
                '중성선 전류 감소',
                '변압기 보호',
                '3차 고조파 저감',
                '전력 손실 감소',
                '시스템 안정성 향상'
              ] : [
                'Neutral current reduction',
                'Transformer protection',
                '3rd harmonic reduction',
                'Power loss reduction',
                'System stability improvement'
              ]
            }
          ]
        },
        {
          id: 'power-efficiency',
          title: language === 'ko' ? '전력 효율화 솔루션' : 'Power Efficiency Solutions',
          description: language === 'ko' ? 
            '소비전력 절감과 발전 효율 최적화를 통해 에너지 비용을 절감하고 시스템 안정성을 향상시킵니다.' :
            'Reduce energy costs and improve system stability through power consumption reduction and generation efficiency optimization.',
          products: [
            {
              name: language === 'ko' ? 'PSD (Power Saving Device)' : 'PSD (Power Saving Device)',
              description: language === 'ko' ? '소비전력 절감기 - 전력 사용량 최적화 및 기기 수명 연장' : 'Power Saving Device - Power consumption optimization and equipment life extension',
              features: language === 'ko' ? [
                '전력 소비 절감',
                '전기 설비 수명 연장',
                '고조파 감소',
                'THD 감소 기술'
              ] : [
                'Power consumption reduction',
                'Extended electrical equipment life',
                'Harmonic reduction',
                'THD reduction technology'
              ]
            },
            {
              name: language === 'ko' ? '발전기 제어기기 (CTTS)' : 'Generator Control Equipment (CTTS)',
              description: language === 'ko' ? '발전기 제어 및 모니터링 시스템' : 'Generator control and monitoring system',
              features: language === 'ko' ? [
                '발전기 자동 제어',
                '실시간 모니터링',
                '보호 기능',
                '데이터 로깅'
              ] : [
                'Automatic generator control',
                'Real-time monitoring',
                'Protection functions',
                'Data logging'
              ]
            }
          ]
        },
        {
          id: 'thermal-management',
          title: language === 'ko' ? '열관리 솔루션' : 'Thermal Management Solutions',
          description: language === 'ko' ? 
            '효율적인 열관리 시스템을 통해 에너지 손실을 최소화하고 시스템 성능을 최적화합니다.' :
            'Minimize energy losses and optimize system performance through efficient thermal management systems.',
          products: [
            {
              name: language === 'ko' ? '폐수열 회수기' : 'Heat Exchanger',
              description: language === 'ko' ? '폐수열 회수기 설계 및 제작 - 효율적 열관리' : 'Heat exchanger design and manufacturing - Efficient thermal management',
              image: '/images/services/thermal-management-system.jpg',
              features: language === 'ko' ? [
                '맞춤형 폐수열 회수기 설계',
                '고효율 열전달',
                '에너지 절감',
                '유지보수 용이'
              ] : [
                'Customized heat exchanger design',
                'High-efficiency heat transfer',
                'Energy saving',
                'Easy maintenance'
              ]
            }
          ]
        }
      ]
    },

    {
      id: 5,
      title: language === 'ko' ? '국방사업' : 'Defense Business',
      subtitle: language === 'ko' ?
        '방산 기술 및 해양 솔루션' :
        'Defense Technology and Marine Solutions',
      description: language === 'ko' ?
        '방산 해외구매 대행, 판권 관리, 기술수준 조사를 제공합니다. 특수부품 설계 및 제조와 함께 수중카메라, 수중드론 등 해양사업 분야에서도 활발히 활동하고 있습니다.' :
        'We provide defense overseas procurement agency, license management, and technology level surveys. Along with special parts design and manufacturing, we are also active in marine business fields such as underwater cameras and underwater drones.',
      detailedDescription: language === 'ko' ?
        '국방사업부는 방위산업 분야에서 해외구매 대행 및 판권 관리 서비스를 제공하며, 기술수준 조사와 특수부품 설계 및 제조를 담당합니다. 특히 해양 분야에서는 수중카메라와 수중드론 개발을 통해 해양 탐사 및 국방 관련 기술 발전에 기여하고 있습니다. 엄격한 품질 관리와 보안 체계를 바탕으로 국가 안보에 필요한 핵심 기술과 제품을 제공합니다.' :
        'The Defense Division provides overseas procurement agency and license management services in the defense industry, and is responsible for technology level surveys and special parts design and manufacturing. Particularly in the marine field, we contribute to marine exploration and defense-related technology development through underwater camera and underwater drone development. Based on strict quality control and security systems, we provide core technologies and products necessary for national security.',
      features: language === 'ko' ? [
        '방산 해외구매 대행 서비스',
        '판권 관리 및 기술수준 조사',
        '특수부품 설계 및 제조',
        '수중카메라 개발 및 생산',
        '수중드론 시스템 개발'
      ] : [
        'Defense overseas procurement agency services',
        'License management and technology level surveys',
        'Special parts design and manufacturing',
        'Underwater camera development and production',
        'Underwater drone system development'
      ],
      image: "/images/services/defense-systems.jpg",
      icon: "fas fa-shield-alt",
      benefits: language === 'ko' ? [
        '국내 방위산업 기술력 강화',
        '해외 첨단 기술 도입 및 활용',
        '해양 탐사 및 모니터링 역량 확대',
        '특수 환경 대응 기술 확보',
        '국가 안보 기여'
      ] : [
        'Strengthening domestic defense industry technology',
        'Introduction and utilization of overseas advanced technology',
        'Expansion of marine exploration and monitoring capabilities',
        'Securing special environment response technology',
        'Contributing to national security'
      ]
    },
    {
      id: 6,
      title: language === 'ko' ? '구매사업' : 'Procurement Business',
      subtitle: language === 'ko' ?
        '국내 소싱, 구매 및 조달 컨설팅' :
        'Domestic Sourcing, Purchasing and Procurement Consulting',
      description: language === 'ko' ?
        '국내 소싱, 구매, 납품 서비스와 함께 G2B 조달 구매 컨설팅을 제공합니다. 효율적인 구매 프로세스와 전문적인 조달 지식을 바탕으로 최적의 구매 솔루션을 제안합니다.' :
        'We provide domestic sourcing, purchasing, and delivery services along with G2B procurement consulting. We propose optimal purchasing solutions based on efficient purchasing processes and professional procurement knowledge.',
      detailedDescription: language === 'ko' ?
        '구매사업부는 다양한 산업 분야에서 필요로 하는 제품과 부품의 국내 소싱, 구매, 납품 서비스를 제공합니다. 또한 공공 조달 시장에 대한 깊은 이해를 바탕으로 G2B 조달 구매 컨설팅을 통해 고객의 조달 프로세스를 최적화하고 비용 효율성을 높입니다. 광범위한 공급망 네트워크와 전문적인 조달 지식을 활용하여 고객의 구매 요구사항을 충족시킵니다.' :
        'The Procurement Division provides domestic sourcing, purchasing, and delivery services for products and parts needed in various industrial sectors. Based on deep understanding of the public procurement market, we optimize customers\' procurement processes and increase cost efficiency through G2B procurement consulting. We utilize extensive supply chain networks and professional procurement knowledge to meet customers\' purchasing requirements.',
      features: language === 'ko' ? [
        '국내 소싱 및 공급망 관리',
        '제품 및 부품 구매 대행',
        '납품 서비스 및 물류 관리',
        'G2B 조달 컨설팅',
        '조달 프로세스 최적화'
      ] : [
        'Domestic sourcing and supply chain management',
        'Product and parts purchasing agency',
        'Delivery services and logistics management',
        'G2B procurement consulting',
        'Procurement process optimization'
      ],
      image: "/images/services/procurement-services.jpg",
      icon: "fas fa-shopping-cart",
      benefits: language === 'ko' ? [
        '구매 비용 절감',
        '품질 보증 및 관리',
        '공급망 효율성 개선',
        '조달 프로세스 간소화',
        '시간 및 자원 절약'
      ] : [
        'Reduced purchasing costs',
        'Quality assurance and management',
        'Improved supply chain efficiency',
        'Simplified procurement processes',
        'Time and resource savings'
      ]
    }
  ];
};

export default getServicesData;
