# Meu portfólio (menu estilo XMB)

Site estático (HTML + CSS + JavaScript puro), sem instalar nada e sem build. Funciona direto no GitHub Pages.

O visual imita o menu do PlayStation 3 com o papel de parede preto: categorias na barra de cima, lista de itens embaixo e ondas de seda ao fundo.

## Como navegar

- Celular: toque nos ícones e itens, ou arraste (para os lados troca de categoria, para cima e para baixo troca de item).
- Computador: setas do teclado, roda do mouse ou clique. `Enter` abre o link do item selecionado.
- Para abrir um link, toque no botão que aparece no item selecionado (ou toque de novo no item).

## Como editar (o jeito fácil)

**Todo o conteúdo fica em um único arquivo: `conteudo.js`.**

- Trocar nome, bio, e-mail e links: edite os textos entre aspas.
- Adicionar um projeto: copie um bloco `{ ... }` da lista `projetos` e cole logo abaixo (com vírgula no final).
- Adicionar um vídeo a um projeto: cole o link do YouTube ou do Vimeo no campo `video`. Ao selecionar o projeto, aparece uma prévia com botão de play (ao lado do texto no computador, embaixo dele no celular). Toque no play para assistir ali mesmo. Links de outros sites (Google Drive, Instagram...) viram um botão "Assistir".
- Adicionar uma foto ou imagem de projeto: coloque o arquivo na pasta `imagens/` e escreva o caminho, por exemplo `"imagens/projeto1.png"`. Ela vira o ícone do item.
- Uma categoria com lista vazia (`[]`) some do menu.
- Trocar o papel de parede: coloque outro vídeo curto, sem som e leve (até uns 5 MB) em `imagens/` e mude `fundo.video` no `conteudo.js`. Deixe `video: ""` para usar as ondas desenhadas pelo próprio site. Se o vídeo não carregar, as ondas aparecem sozinhas.

### Editando direto no navegador (sem programa nenhum)

1. Abra o repositório no GitHub (site ou app).
2. Toque em `conteudo.js` e depois no ícone de lápis.
3. Edite e confirme em **Commit changes**.
4. Em 1 a 2 minutos o site atualiza sozinho.

## Como publicar no GitHub Pages

1. Crie um repositório novo no GitHub. Para ter o endereço `https://SEU-USUARIO.github.io`, o nome do repositório precisa ser exatamente `SEU-USUARIO.github.io`.
2. Envie todos os arquivos desta pasta (**Add file → Upload files** funciona).
3. Vá em **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`. Salve.
5. Aguarde alguns minutos e acesse o endereço mostrado na página.

## Estrutura

```
index.html     estrutura da página
style.css      visual do menu
menu.js        monta o menu a partir do conteudo.js
onda.js        papel de parede (vídeo, ou ondas se não houver vídeo)
conteudo.js    SEU CONTEÚDO (edite este)
imagens/       suas fotos, imagens e o vídeo de fundo (fundo.mp4)
```

Para testar no computador, dê dois cliques no `index.html`.
