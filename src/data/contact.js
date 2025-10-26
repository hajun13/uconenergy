const getContactData = (language = 'ko') => {
  return {
    company: {
      name: language === 'ko' ? "유콘에너지 (UCON ENERGY)" : "UCON ENERGY",
      headquarters: {
        address: language === 'ko' ? 
          "경기도 안산시 단원구 다리간길 55, 4층 <br/> (고잔동, 석정빌딩)" :
          "4F, 55 Darigan-gil, Danwon-gu, Ansan-si, <br/> Gyeonggi-do, South Korea",
        phone: "031-411-9943",
        fax: "031-411-9945",
      },
      researchCenter: {
        address: language === 'ko' ? 
          "경기 용인시 수지구 신수로 767, 유타워 1809호" :
          "Room 1809, U-Tower, 767 Sinsu-ro, Suji-gu, Yongin-si, Gyeonggi-do, South Korea",
        phone: "031-411-9943",
        fax: "031-411-9945",
      },
      email: "ucon@uconenergy.com",
      website: "www.uconenergy.com"
    },
    departments: [
      {
        name: language === 'ko' ? "영업부" : "Sales Department",
        email: "sales@uconenergy.com",
        phone: "+82-31-000-2000"
      },
      {
        name: language === 'ko' ? "기술지원부" : "Technical Support Department",
        email: "support@uconenergy.com",
        phone: "+82-31-000-3000"
      },
      {
        name: language === 'ko' ? "인사총무부" : "HR & Administration Department",
        email: "hr@uconenergy.com",
        phone: "+82-31-000-4000"
      }
    ],
    contacts: [
      {
        name: "박정우",
        nameEn: "Jeong-Woo Park",
        position: language === 'ko' ? "대표이사" : "CEO",
        email: "jun.park@uconenergy.com",
        phone: "+82-10-0000-0000"
      },
      {
        name: "백구영",
        nameEn: "Gu-Young Baek", 
        position: language === 'ko' ? "이사" : "Director",
        email: "gu.baek@uconenergy.com",
        phone: "+82-10-0000-0001"
      }
    ],
  };
};

export default getContactData;
