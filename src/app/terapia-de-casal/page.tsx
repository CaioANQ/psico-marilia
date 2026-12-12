import PaginaAtendimentoView, {
  metadataDaPagina,
} from "@/components/PaginaAtendimento";
import { terapiaDeCasal } from "@/lib/paginas";

export const metadata = metadataDaPagina(terapiaDeCasal);

export default function Page() {
  return <PaginaAtendimentoView pagina={terapiaDeCasal} />;
}
