# Ariel Gioranelli Surf School — React + Vite + Tailwind

Landing page responsiva da Ariel Gioranelli Surf School, migrada para React sem alterar a identidade visual, o conteúdo ou os comportamentos do projeto original.

## Stack

- React 19 para componentes, estado e interações
- Vite para desenvolvimento e build de produção
- Tailwind CSS para utilitários e evolução do design system
- CSS existente preservado como camada visual de compatibilidade

## Executar localmente

O vídeo incorporado do YouTube exige que a página seja servida por HTTP. Não abra `index.html` diretamente como `file://`.

No Windows, dê dois cliques em `abrir-site.cmd` ou execute:

```powershell
npm.cmd install
npm.cmd run dev
```

Depois acesse [http://localhost:4173](http://localhost:4173).

## Build de produção

```powershell
npm.cmd run build
npm.cmd run preview
```

O build é gerado em `dist/` e inclui os arquivos de `assets/`.

## Estrutura principal

- `src/App.jsx`: composição da landing page
- `src/components/`: seções e componentes de interface
- `src/context/LocaleContext.jsx`: idiomas e preferências do visitante
- `src/lib/content.js`: conteúdo estruturado, equipe e galeria
- `script.js`: base de dados legada exportada para serviços, avaliações e traduções
- `styles.css` e `service-dialog.css`: estilos visuais preservados
- `tailwind.config.js`: tokens e configuração do Tailwind

## Fontes do conteúdo

- Site oficial: https://auladesurfnoriodejaneiro.com.br/
- Instagram: https://www.instagram.com/ariel_gioranelli/
- Avaliações: https://maps.app.goo.gl/H8mTkWN8EZuXkv8K6
