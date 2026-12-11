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
  mapUrl: "https://2gis.kz/aktobe/firm/70000001060006075",
  hours: null as null | { ru: string; kk: string; schema: string },
};

// Пока свой домен не задан, берём продакшен-адрес Vercel (например renova-liard.vercel.app).
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl && `https://${vercelUrl}`);

export const siteUrl = configuredUrl || "http://localhost:3000";
// Индексируется только продакшен с известным адресом: превью-деплои и локальный запуск закрыты.
export const indexable = Boolean(configuredUrl) && (process.env.VERCEL_ENV ?? "production") === "production";

export const whatsappUrl = (text: string) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
