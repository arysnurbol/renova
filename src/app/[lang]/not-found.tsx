import { kk } from "@/i18n/kk";
import { ru } from "@/i18n/ru";

export default function NotFound() {
  return (
    <main className="page-x flex min-h-svh flex-col justify-center gap-4 py-16">
      <h1 className="font-display text-5xl font-medium">{ru.notFound.title}</h1>
      <p lang="kk">{kk.notFound.title}</p>
      <div className="flex gap-6">
        <a href="/ru" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{ru.notFound.back}</a>
        <a href="/kk" lang="kk" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{kk.notFound.back}</a>
      </div>
    </main>
  );
}
