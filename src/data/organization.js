import { t } from '../translations';

const getOrganizationData = (language = 'ko') => {
  return [
    {
      id: 1,
      title: language === 'ko' ? '제어사업부' : 'Control Division',
      icon: "fas fa-microchip",
      items: [
        {
          id: 101,
          title: language === 'ko' ? '산업용 설비 제어판넬' : 'Industrial Equipment Control Panel',
          description: language === 'ko' ? '설계, 프로그래밍 및 제작' : 'Design, Programming and Manufacturing',
          icon: "fas fa-server"
        },
        {
          id: 102,
          title: language === 'ko' ? 'PLC, HMI, SCADA' : 'PLC, HMI, SCADA',
          description: language === 'ko' ? '전문 프로그래밍 및 시스템 통합' : 'Professional Programming and System Integration',
          icon: "fas fa-desktop"
        }
      ]
    },
    {
      id: 2,
      title: language === 'ko' ? '터보 압축기 설계' : 'Turbo Compressor Design',
      icon: "fas fa-cogs",
      items: [
        {
          id: 201,
          title: language === 'ko' ? '터보 압축기, 블로워' : 'Turbo Compressor, Blower',
          description: language === 'ko' ? '설계 및 개발' : 'Design and Development',
          icon: "fas fa-wind"
        },
        {
          id: 202,
          title: language === 'ko' ? '임펄러(IMPELLER)' : 'Impeller',
          description: language === 'ko' ? '설계, 동특성 해석' : 'Design and Dynamic Analysis',
          icon: "fas fa-fan"
        }
      ]
    },
    {
      id: 3,
      title: language === 'ko' ? '에너지 사업' : 'Energy Business',
      icon: "fas fa-bolt",
      items: [
        {
          id: 301,
          title: language === 'ko' ? 'PSD(Power Saving Device)' : 'PSD (Power Saving Device)',
          description: language === 'ko' ? '소비전력 절감기 설계, 기기 수명 연장' : 'Power Consumption Reducer Design, Equipment Life Extension',
          icon: "fas fa-plug"
        },
        {
          id: 302,
          title: language === 'ko' ? '열교환기 사업' : 'Heat Exchanger Business',
          description: language === 'ko' ? '제어기기 설계, 제작' : 'Control Equipment Design and Manufacturing',
          icon: "fas fa-temperature-high"
        },
        {
          id: 303,
          title: language === 'ko' ? '발전기사업' : 'Generator Business',
          description: language === 'ko' ? 'CTTS 제어기기 설계 제작' : 'CTTS Control Equipment Design and Manufacturing',
          icon: "fas fa-charging-station"
        }
      ]
    },
    {
      id: 4,
      title: language === 'ko' ? '국방사업' : 'Defense Business',
      icon: "fas fa-shield-alt",
      items: [
        {
          id: 401,
          title: language === 'ko' ? '방산 해외구매 대행' : 'Defense Overseas Procurement Agency',
          description: language === 'ko' ? '판권 관리' : 'License Management',
          icon: "fas fa-globe-asia"
        },
        {
          id: 402,
          title: language === 'ko' ? '기술수준 조사' : 'Technology Level Survey',
          description: language === 'ko' ? '첨단 기술 분석 및 평가' : 'Advanced Technology Analysis and Evaluation',
          icon: "fas fa-search"
        },
        {
          id: 403,
          title: language === 'ko' ? '특수부품 설계, 제조' : 'Special Parts Design and Manufacturing',
          description: language === 'ko' ? '맞춤형 부품 제작' : 'Customized Parts Manufacturing',
          icon: "fas fa-tools"
        },
        {
          id: 404,
          title: language === 'ko' ? '해양사업' : 'Marine Business',
          description: language === 'ko' ? '수중카메라/수중드론 개발' : 'Underwater Camera/Underwater Drone Development',
          icon: "fas fa-water"
        }
      ]
    },
    {
      id: 5,
      title: language === 'ko' ? '구매사업' : 'Procurement Business',
      icon: "fas fa-shopping-cart",
      items: [
        {
          id: 501,
          title: language === 'ko' ? '국내 소싱 구매, 납품' : 'Domestic Sourcing and Delivery',
          description: language === 'ko' ? '원활한 공급망 관리' : 'Smooth Supply Chain Management',
          icon: "fas fa-truck"
        },
        {
          id: 502,
          title: language === 'ko' ? '조달 구매 컨설팅' : 'Procurement Consulting',
          description: language === 'ko' ? 'G2B 전제품' : 'G2B All Products',
          icon: "fas fa-file-contract"
        }
      ]
    }
  ];
};

export default getOrganizationData;
