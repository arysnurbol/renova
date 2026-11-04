import { notFound } from "next/navigation";

// Любой неизвестный путь внутри локали показывает not-found этой локали.
export default function CatchAll() {
  notFound();
}
