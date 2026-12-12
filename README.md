# Comparativo de ícones do portal de Rio das Ostras

Ferramenta interna para comparar nove famílias em 72 serviços do Portal 2026. Funciona offline. Baixe e descompacte o projeto ou clone o repositório e abra [index.html](index.html) no navegador. Mantenha a estrutura de pastas.

## Como comparar

1. Escolha uma família em **Acesso rápido** para testar os nove atalhos. No Tabler, alterne entre A e B.
2. Clique no resumo de uma família para destacá-la. Combine a busca com os filtros de origem e semelhança.
3. Ajuste o tamanho para 28, 45, 64 ou 96 px. Use **Ampliar** para comparar a referência lado a lado com qualquer opção e navegar pelos serviços filtrados.
4. Clique nos nomes sublinhados para baixar os SVGs individuais. O [mapeamento em CSV](mapeamento.csv) conserva os nomes dos arquivos originais e as avaliações.

As classificações refletem a semelhança visual avaliada para o portal. A contagem do Tabler considera a alternativa A.

## Arquivos

Cada serviço tem 11 SVGs em [icones](icones), um por pasta. A referência é um dos 61 vetores municipais ou um dos 11 redesenhos feitos a partir de PNGs. O filtro **Redesenhos em SVG** identifica essas aproximações. Todos os ícones usam coordenadas vetoriais e escala proporcional.

| Pasta | Conteúdo |
| --- | --- |
| referencias | Referências do novo portal |
| lu | Lucide |
| im | Icons Mind Line do Portal2018, família principal do portal anterior |
| bl | BlendIcons Regular |
| ti e ti-b | Tabler Outline, alternativas A e B |
| fa | Font Awesome Free Solid |
| sl | Streamline Core Line Free |
| ph | Phosphor Regular |
| ms | Material Symbols Outlined |
| ui | Unicons Line |

O arquivo `catalogo.js` define serviços, nomes, avaliações e créditos. Os nomes dos SVGs correspondem ao campo `key` de cada serviço. A coluna de origem do CSV identifica o arquivo que serviu de referência, inclusive quando era PNG.

## Créditos e uso

Consulte [os avisos das famílias](licencas) e a seção **Fontes e licenças** antes de incorporar um ícone ao site ou compartilhar os arquivos. Este repositório é privado e destinado à avaliação interna. Os contornos selecionados de Icons Mind foram extraídos da fonte do Portal2018. O arquivo TTF completo não faz parte do projeto. Confirme a autorização antes de publicar esses desenhos.

## Verificação

Com Python 3.10+ e Chrome ou Chromium, execute `python testes/verificar.py`. Se necessário, indique o executável na variável de ambiente `CHROME`. A rotina confere os 792 vetores, os links de download, as abas, a busca, os filtros e a ampliação nas larguras de 390 e 1440 px.
