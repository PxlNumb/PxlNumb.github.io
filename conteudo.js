// ============================================================
//  ✏️  ESTE É O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR
//  Troque os textos entre aspas. Para adicionar um projeto,
//  copie um bloco { ... } da lista e cole logo abaixo, com vírgula.
//
//  No menu, cada seção vira uma categoria na barra de cima
//  (Perfil, Sobre, Habilidades, Projetos, Experiência, Contato).
//  Uma categoria sem itens (lista vazia []) some do menu.
// ============================================================

const CONTEUDO = {
  // Aparece na aba do navegador e no Google
  site: {
    titulo: "Kitto | Editor de Vídeo",
    descricao: "Portfólio de edição de vídeo do Kitto: projetos, habilidades e contato.",
  },

  // Papel de parede em vídeo. Deixe video: "" para usar as ondas desenhadas pelo site.
  fundo: {
    video: "imagens/fundo.mp4",
    capa: "imagens/fundo.jpg",
  },

  perfil: {
    nome: "Kitto",
    cargo: "Editor de vídeo",
    bio: "Eu gosto de editar vídeo de gameplay, mas também edito uns vídeos diferenciados.",
    foto: "",
    email: "",
    discord: "matchsticxx",
  },

  // Links da categoria Contato (YouTube, Instagram...). Lista vazia = só aparece o Discord.
  links: [],

  sobre: [
    "Edito vídeo desde 2022. Nesse tempo trabalhei com gameplay, documentário e vídeos chill, e cada estilo me ensinou algo diferente sobre ritmo e atmosfera.",
    { titulo: "O que eu edito", texto: "Gameplay com ritmo e cortes dinâmicos, documentários que contam uma história com calma e vídeos chill com visual e trilha que combinam." },
    { titulo: "Meu estilo", texto: "Gosto de edição limpa, que deixa o vídeo fluir sem chamar atenção para o corte. Cuido do ritmo, da trilha e da cor para o vídeo ter clima do começo ao fim." },
  ],

  habilidades: [
    "Premiere Pro",
    "DaVinci Resolve",
    "Correção de cor",
    "Edição de áudio",
  ],

  projetos: [
    {
      titulo: "DESMASCARANDO INEX (A verdade sobre o caso Matbit)",
      descricao: "Editor principal",
      tags: ["Edição", "Motion", "Áudio"],
      video: "https://www.youtube.com/watch?v=eCs32TJLbeM&t=3224s",
      link: "",
