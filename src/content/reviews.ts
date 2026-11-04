// Только настоящие отзывы клиентов. Пока массив пуст, на сайте блока нет.
export type Review = {
  author: string;
  text: string;
  source: string;
  sourceUrl?: string;
};

export const reviews: Review[] = [];
