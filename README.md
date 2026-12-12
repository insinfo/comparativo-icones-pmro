# Comparativo de ícones do portal de Rio das Ostras

**[Abrir o comparador no GitHub Pages](https://insinfo.github.io/comparativo-icones-pmro/)**

Compare 12 famílias em 72 serviços do Portal 2026. Nove famílias usam SVGs locais e três exibem automaticamente miniaturas em PNG do Flaticon. As miniaturas precisam de internet. Para consultar os vetores offline, baixe e descompacte o projeto ou clone o repositório e abra [index.html](index.html) no navegador. Mantenha a estrutura de pastas.

## Como comparar

1. Escolha uma família em **Acesso rápido** para testar os nove atalhos. Cada aba tem duas opções, **A** e **B**.
2. Em **Comparação por serviço**, clique no nome para destacar uma família ou use **A** e **B** para trocar seus 72 ícones. As duas seções compartilham a escolha de cada família. Combine a busca com os filtros de origem e semelhança.
3. Ajuste o tamanho para 28, 45, 64 ou 96 px. Use **Ampliar** para comparar a referência lado a lado com qualquer opção e navegar pelos serviços filtrados. As trocas na ampliação preservam as escolhas da lista.
4. Clique nos nomes sublinhados para baixar os SVGs individuais. O [mapeamento em CSV](mapeamento.csv) conserva os nomes dos arquivos originais e as avaliações.

As classificações refletem a semelhança visual avaliada para o portal. As contagens, os filtros, a busca e os downloads acompanham a alternativa selecionada em cada família.

## Totais das famílias

Os seletores mostram o acervo gratuito e o tamanho do plano pago. Eles podem se sobrepor. O sinal + indica um mínimo e zero indica ausência de uma coleção paga separada. As três famílias do Flaticon exibem o tamanho do catálogo e os formatos oferecidos por plano. As fontes e os critérios estão em [Totais gratuitos e pagos](https://insinfo.github.io/comparativo-icones-pmro/#totais).

Para atualizar os dados, revise `inventories` em `app.js` e `collections` em `flaticon.js`. As contagens de semelhança continuam restritas aos 72 serviços.

## Arquivos

Nas nove famílias vetoriais, cada serviço tem 19 SVGs em [icones](icones), incluindo uma referência e 18 sugestões. Cada família possui uma pasta para A e outra com sufixo -b para B. A referência é um dos 61 vetores municipais ou um dos 11 redesenhos feitos a partir de PNGs. O filtro **Redesenhos em SVG** identifica essas aproximações. Todos os ícones usam coordenadas vetoriais e escala proporcional.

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

## Prévias do Flaticon

Selecione [Detailed Rounded Lineal](https://insinfo.github.io/comparativo-icones-pmro/?familia=dr&opcao=B), [Nhor Phai Lineal](https://insinfo.github.io/comparativo-icones-pmro/?familia=nh) ou [Detailed Straight Lineal](https://insinfo.github.io/comparativo-icones-pmro/?familia=ds) em qualquer seção. O acesso rápido mostra os nove ícones da alternativa selecionada. Cada serviço exibe as três famílias lado a lado. A página carrega as prévias diretamente do Flaticon, sem incluir os PNGs no repositório. Clique em uma imagem para abrir a página do ícone. Alguns serviços compartilham a mesma referência. O CSV inclui os links A e B.

Em **Ampliar**, clique em **Usar PNG local** para conferir um arquivo no navegador. Cada serviço, família e alternativa tem sua própria prévia. O arquivo permanece na memória da aba, sem envio ao servidor. Ao recarregar a página, as prévias locais são descartadas. As classificações visuais abrangem apenas as famílias em SVG.

No plano gratuito do Flaticon, inclua no rodapé os créditos dos autores e os links de atribuição ao usar os ícones no site. Não redistribua os arquivos originais e editáveis. Os SVGs dessas três coleções não estão disponíveis para download gratuito. Consulte [uso em sites](https://support.flaticon.com/articles/en_US/Knowledge/Blogs-and-websites-FI), [planos](https://www.flaticon.com/pricing) e [termos](https://www.flaticon.com/legal/).

## Créditos e uso

Recomendamos [Lucide](https://lucide.dev/license) ou [Tabler Icons](https://github.com/tabler/tabler-icons/blob/main/LICENSE) para o portal, preservando os avisos de licença. No [BlendIcons](https://blendicons.com/faq), o crédito é opcional, inclusive no rodapé.

Consulte [os avisos das famílias](licencas) e a seção **Fontes e licenças** antes de reutilizar um ícone. Cada família conserva sua licença. As prévias do Icons Mind usam contornos selecionados da fonte do Portal2018. O arquivo TTF completo não faz parte do projeto.

## Publicação no GitHub Pages

A cada envio para a branch `main`, o [fluxo de publicação](https://github.com/insinfo/comparativo-icones-pmro/actions/workflows/pages.yml) valida os SVGs e testa o comparador no Chrome. Se os testes passarem, publica os arquivos da aplicação, o CSV e as pastas `icones` e `licencas`.

Para republicar a versão atual, abra o fluxo, escolha **Run workflow** e selecione `main`. A origem configurada em **Settings → Pages** é **GitHub Actions**.

## Verificação

Com Python 3.10+ e Chrome ou Chromium, execute `python testes/verificar.py`. Se necessário, indique o executável na variável de ambiente `CHROME`. A rotina confere os 1.368 vetores, os links de download, as abas, a busca, os filtros e a ampliação nas larguras de 390 e 1440 px.
