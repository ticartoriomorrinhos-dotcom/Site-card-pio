# Cardápio da Confraternização 2026

Página em português que reproduz o cardápio fornecido. Os ornamentos e os ícones foram extraídos da referência original. O logotipo foi restaurado em alta resolução com fundo transparente a partir da marca presente na referência. Títulos, informações do evento e pratos são texto HTML. Fontes locais: Bodoni Moda e Times New Roman, escolhidas por semelhança visual; a imagem não informa o nome das fontes originais.

Em telas a partir de 481 px, o cardápio mantém as duas colunas da imagem. Em celulares menores, as seções ficam em uma coluna para facilitar a leitura. O texto foi revisado, e azeitona sem caroço e torresmo aparecem uma única vez na seção de frios.

## Desenvolvimento

```powershell
npm install
npm run dev -- --host 127.0.0.1 --port 4173
```

## Compilação

```powershell
npm run build
npm run test:sites
```

Os arquivos estáticos para hospedagem são gerados em `dist/client`. A pasta também inclui o empacotamento compatível com Sites. A prévia local não publica o conteúdo na internet.

## Vercel

Importe este repositório mantendo a raiz do projeto no diretório principal. O arquivo `vercel.json` define o framework Vite, o comando `npm run build` e a pasta de publicação `dist/client`.

A pasta `dist` contém os empacotamentos de diferentes plataformas; o HTML da página está em `dist/client/index.html`. Publicar somente `dist` causa erro 404 na página inicial. Novos commits na branch de produção acionam uma nova publicação quando a integração com o GitHub está habilitada.

Para alterar textos, edite `src/App.jsx`. O layout e os estilos ficam em `src/styles.css`. As imagens e fontes estão em `public/assets/`.

Os ícones de categoria, calendário e localização são arquivos SVG da biblioteca Tabler Icons, adaptados à paleta do cardápio. Os SVGs e a licença MIT ficam em `public/assets/icons/`. Todos os cartões exibem um ícone à esquerda do título, incluindo churrasco e frios.

Fonte Bodoni Moda: https://fonts.google.com/specimen/Bodoni+Moda (SIL Open Font License).
