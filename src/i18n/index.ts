import { kk } from "./kk";
import { ru } from "./ru";

export const locales = ["ru", "kk"] as const;
export type Locale = (typeof locales)[number];

export const hasLocale = (value: string): value is Locale => locales.includes(value as Locale);

const dictionaries = { ru, kk };
export const getDict = (locale: Locale) => dictionaries[locale];
