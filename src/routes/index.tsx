import { useRef } from "react";
import { createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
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
  const navigate = useNavigate({ from: "/" });
  const router = useRouter();
  const abertaAqui = useRef(false);
  // A ficha mora no endereço: o "voltar" do celular volta para as hipóteses, sem perder o texto.
  return (
    <Plantao
      aberta={ficha ?? null}
      onAbrir={(id) => {
        abertaAqui.current = true;
        void navigate({ search: { ficha: id }, resetScroll: false });
      }}
      onFechar={() => {
        if (abertaAqui.current) router.history.back();
        else void navigate({ search: {}, resetScroll: false });
        abertaAqui.current = false;
      }}
    />
  );
}
