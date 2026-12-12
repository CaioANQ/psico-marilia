import PaginaAtendimentoView, {
  metadataDaPagina,
} from "@/components/PaginaAtendimento";
import { dependenciaEmocional } from "@/lib/paginas";

export const metadata = metadataDaPagina(dependenciaEmocional);

export default function Page() {
  return <PaginaAtendimentoView pagina={dependenciaEmocional} />;
}
