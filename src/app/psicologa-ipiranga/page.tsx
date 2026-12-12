import PaginaAtendimentoView, {
  metadataDaPagina,
} from "@/components/PaginaAtendimento";
import { psicologaIpiranga } from "@/lib/paginas";

export const metadata = metadataDaPagina(psicologaIpiranga);

export default function Page() {
  return <PaginaAtendimentoView pagina={psicologaIpiranga} />;
}
