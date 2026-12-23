import { createFileRoute } from "@tanstack/react-router";
import { Plantao } from "@/components/plantao";

type Busca = { ficha?: string };

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): Busca => {
    const ficha = search.ficha;
    if (typeof ficha !== "string" || ficha.length < 1 || ficha.length > 80) return {};
    return { ficha };
  },
  component: Home,
});

function Home() {
  const { ficha } = Route.useSearch();
  return <Plantao abrirId={ficha ?? null} />;
}
