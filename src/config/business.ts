// Единственный файл с данными о бизнесе. Источник — needs.txt и фото работ.
// null означает: данных нет, блок на сайте скрыт. Что запросить у владельца — docs/OWNER-CHECKLIST.md.
export const business = {
  name: "RENOVA",
  phoneDisplay: "8 776 294 21 16",
  phoneE164: "+77762942116",
  whatsapp: "77762942116",
  instagram: "https://www.instagram.com/renova_jihaz_aktobe/",
  tiktok: "https://www.tiktok.com/@renova_jihaz_aktobe",
  address: {
    city: { ru: "Актобе", kk: "Ақтөбе" },
    street: { ru: "Акшокы, 2", kk: "Ақшоқы, 2" },
    district: { ru: "район ГМЗ", kk: "ГМЗ ауданы" },
  },
  mapUrl: "https://2gis.kz/aktobe/search/%D0%90%D0%BA%D1%88%D0%BE%D0%BA%D1%8B%202",
  hours: null as null | { ru: string; kk: string; schema: string },
};

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const siteUrl = configuredUrl || "http://localhost:3000";
// Без настоящего домена сайт не индексируется, чтобы в выдачу не попал тестовый адрес.
export const indexable = Boolean(configuredUrl);

export const whatsappUrl = (text: string) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
