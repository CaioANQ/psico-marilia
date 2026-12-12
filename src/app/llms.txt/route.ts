/**
 * /llms.txt — resumo em texto simples para assistentes de IA (ChatGPT,
 * Claude, Perplexity, Gemini…) entenderem rapidamente quem é a Marília e
 * quais páginas indicar. Gerado a partir dos mesmos dados do site.
 */
import { google } from "@/lib/avaliacoes";
import { paginas } from "@/lib/paginas";
import { evento, site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const linhas = [
    "# Marília Santos · Psicóloga",
    "",
    `> Marília Santos é psicóloga clínica (CRP ${site.crp}) com mais de ${site.anosExperiencia} anos de experiência. Atende presencialmente no Ipiranga, em São Paulo (SP), e online para todo o Brasil. Trabalha com terapia individual, terapia de casal e grupos terapêuticos, com foco em relacionamentos e dependência emocional.`,
    "",
    "## Dados principais",
    "",
    `- Profissão: psicóloga clínica, registrada no Conselho Regional de Psicologia de São Paulo (CRP ${site.crp})`,
    `- Consultório: ${site.endereco.rua}, ${site.endereco.bairro}, São Paulo/SP, CEP ${site.endereco.cep} — perto das estações de Metrô ${site.endereco.metro}`,
    "- Atendimento online: por videochamada, para pessoas de todo o Brasil",
    "- Sessões: 50 minutos (individual) e 1h20 (casal), em geral semanais",
    `- Agendamento: WhatsApp ${site.telefoneDisplay} (https://wa.me/${site.telefoneE164})`,
    "- Valores: informados no primeiro contato pelo WhatsApp",
    `- Avaliações no Google: nota ${google.nota} com ${google.total} avaliações (${google.perfilUrl})`,
    "- Formação: Psicologia pela Universidade São Marcos (2010); especialização em Psicologia da Saúde e Hospitalar pela PUC-SP; pós-graduação em Terapia Cognitivo-Comportamental pela PUC-RS",
    "- Temas: relacionamentos, dependência emocional, terapia de casal, ciúme e insegurança, términos, padrões que se repetem no amor, dificuldade de colocar limites",
    "",
    "## Páginas",
    "",
    `- [Página inicial](${site.url}/): visão geral dos atendimentos, sobre a Marília, avaliações e dúvidas frequentes`,
    ...paginas.map((p) => `- [${p.nome}](${site.url}${p.path}): ${p.metaDescription}`),
    `- [${evento.nome}](${site.url}/evento): grupo terapêutico sobre relacionamentos, com encontros presenciais no Kiki Café, no Ipiranga`,
    "",
    "## Observações",
    "",
    "- Não é um serviço de emergência. Em crise, ligue 188 (CVV) ou procure o serviço de saúde mais próximo.",
  ];
  return new Response(linhas.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
