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
  // O vídeo precisa ser curto, sem som e leve (até uns 5 MB). "capa" é a imagem mostrada enquanto ele carrega.
  fundo: {
    video: "imagens/fundo.mp4",
    capa: "imagens/fundo.jpg",
  },

  perfil: {
    nome: "Kitto",
    cargo: "Editor de vídeo",
    bio: "Eu gosto de editar video de gameplay mas eu tambem edito uns video diferenciado.",
    foto: "", // ex: "imagens/eu.jpg" (coloque a foto na pasta imagens). Deixe vazio para usar a inicial do nome.
    email: "",
    discord: "matchsticxx",
  },

  // Links da categoria Contato (YouTube, Instagram, LinkedIn...). Adicione ou remova à vontade.
  links: [
   
  ],

  // Cada item vira uma entrada na categoria Sobre.
  // Pode ser só o texto, ou { titulo: "Título", texto: "Texto" } para escolher o título.
sobre: [
  "Edito vídeo desde 2022. Nesse tempo trabalhei com gameplay, documentário e vídeos chill, e cada estilo me ensinou algo diferente sobre ritmo e atmosfera.",
  { titulo: "O que eu edito", texto: "Gameplay com ritmo e cortes dinâmicos, documentários que contam uma história com calma e vídeos chill com visual e trilha que combinam." },
  { titulo: "Meu estilo", texto: "Gosto de edição limpa, que deixa o vídeo fluir sem chamar atenção para o corte. Cuido do ritmo, da trilha e da cor para o vídeo ter clima do começo ao fim." },
],

  // Cada item vira uma entrada na categoria Habilidades.
  // Pode ser só o nome, ou { nome: "Nome", descricao: "Detalhe que aparece ao selecionar" }.
  habilidades: [
    "Premiere Pro",
    "DaVinci Resolve",
    "Correção de cor",
    "Edição de áudio",
  ],

  projetos: [
    {
      titulo: "DESMASCARANDO INEX (A verdade sobre o caso Matbit",
      descricao: "Editor principal",
      tags: ["Edição", "Motion", "Audio"],
      // Cole o link do vídeo (YouTube ou Vimeo). Aparece uma prévia com botão de play ao lado do item.
      // O link abaixo é só um exemplo: troque pelo seu. Deixe "" se não tiver vídeo.
      video: "https://www.youtube.com/watch?v=eCs32TJLbeM&t=3224s",
      link: "", // outro link, por exemplo página do cliente (deixe "" se não tiver)
      codigo: "", // não precisa para vídeo (deixe "")
      imagem: "", // opcional: capa própria, ex: "imagens/projeto1.jpg". Sem isso usa a miniatura do YouTube.
    },
    {
      titulo: "Dieta do Subsolo (Diário Solitário)#157",
      descricao: "Editor Principal",
      tags: ["Vlog", "Áudio", "Chill"],
      video: "https://youtu.be/upiYj3clrt8?si=CFn0nXanFiAT00Cq",
      link: "",
      codigo: "",
      imagem: "",
    },
   {
    titulo: "A MAIOR PARTIDA DE UNO (resumida em 6,7 minutos)",
    descricao: "Editor Principal",
    tags: ["Gameplay", "humor"],
    video: "https://youtu.be/Hy-FTyoDRLk?si=p-l_hjo8pqhoNYR3",
    link: "",
    codigo: "",
    imagem: "",
  },

  // Opcional: deixe [] se não quiser essa categoria
experiencia: [
  {
    cargo: "Editor de vídeo independente",
    empresa: "Freelance e projetos próprios",
    periodo: "2022 – atual",
    descricao: "Edição de gameplay, documentário e vídeos chill.",
  },
],
};
