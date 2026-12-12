import PaginaAtendimentoView, {
  metadataDaPagina,
} from "@/components/PaginaAtendimento";
import { terapiaOnline } from "@/lib/paginas";

export const metadata = metadataDaPagina(terapiaOnline);

export default function Page() {
  return <PaginaAtendimentoView pagina={terapiaOnline} />;
}
