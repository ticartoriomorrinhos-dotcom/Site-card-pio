# Cardápio da Confraternização 2026

Página em português que reproduz o cardápio fornecido. O logotipo, os ornamentos e os ícones foram extraídos da referência original. Títulos, informações do evento e pratos são texto HTML. Fontes locais: Bodoni Moda e Times New Roman, escolhidas por semelhança visual; a imagem não informa o nome das fontes originais.

Em telas a partir de 481 px, o cardápio mantém as duas colunas da imagem. Em celulares menores, as seções ficam em uma coluna para facilitar a leitura. As repetições de azeitona e torresmo presentes na referência foram preservadas.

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

Para alterar textos, edite `src/App.jsx`. O layout e os estilos ficam em `src/styles.css`. As imagens e fontes estão em `public/assets/`.

Fonte Bodoni Moda: https://fonts.google.com/specimen/Bodoni+Moda (SIL Open Font License).
