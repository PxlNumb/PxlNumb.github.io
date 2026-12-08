// ============================================================
//  ESTE É O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR
//  Troque os textos entre aspas. Para adicionar um projeto,
//  copie um bloco { ... } da lista e cole logo abaixo, com vírgula.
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
      codigo: "",
      imagem: "",
    },
    {
      titulo: "Dieta do Subsolo (Diário Solitário) #157",
      descricao: "Editor principal",
      tags: ["Vlog", "Áudio", "Chill"],
      video: "https://youtu.be/upiYj3clrt8?si=CFn0nXanFiAT00Cq",
      link: "",
      codigo: "",
      imagem: "",
    },
    {
      titulo: "A MAIOR PARTIDA DE UNO (resumida em 6,7 minutos)",
      descricao: "Editor principal",
      tags: ["Gameplay", "Humor"],
      video: "https://youtu.be/Hy-FTyoDRLk?si=p-l_hjo8pqhoNYR3",
      link: "",
      codigo: "",
      imagem: "",
    },
  ],

  // Sons do menu (um "tic" ao navegar, só depois do primeiro toque). true = ligado, false = desligado.
  // O visitante também pode silenciar pelo botão no canto da tela.
  som: true,

  // Disponibilidade, aparece no Perfil. Use "aberto", "ocupado" ou "" (para não mostrar).
  disponibilidade: "aberto",

  // Serviços e preços. A tabela é por tempo de vídeo.
  servicos: {
    intro: "Edição de gameplay, documentário e vídeos chill.",
    nota: "Valores por tempo de vídeo.",
    precos: [
      { tempo: "até 10 min", preco: "R$ 20" },
      { tempo: "10-20 min", preco: "R$ 30" },
      { tempo: "20-30 min", preco: "R$ 45" },
      { tempo: "30-45 min", preco: "R$ 60" },
      { tempo: "45-60 min", preco: "R$ 80" },
      { tempo: "60-75 min", preco: "R$ 100" },
      { tempo: "75-90 min", preco: "R$ 120" },
    ],
  },

  // Como funciona o pedido. Troque os "A combinar" pelas suas regras (prazo, revisões, entrega, pagamento).
  pedido: [
    { titulo: "Como pedir", texto: "Me chame no Discord e conte o que você precisa." },
    { titulo: "Prazo", texto: "A combinar, conforme o tamanho do vídeo." },
    { titulo: "Revisões", texto: "A combinar." },
    { titulo: "Entrega", texto: "A combinar." },
    { titulo: "Pagamento", texto: "A combinar." },
  ],

  // Troféus: marcos da sua jornada. nivel: "bronze", "prata", "ouro" ou "platina".
  // Só coloque o que for verdade. Exemplo para adicionar depois:
  // { titulo: "Primeiro vídeo com 100 mil views", descricao: "Detalhe aqui.", nivel: "ouro" },
  trofeus: [
    { titulo: "Começou a editar", descricao: "Edita vídeos desde 2022.", nivel: "bronze" },
    { titulo: "Três estilos", descricao: "Já editou gameplay, documentário e vídeo chill.", nivel: "prata" },
    { titulo: "Portfólio no ar", descricao: "Publicou o próprio portfólio.", nivel: "bronze" },
  ],

  experiencia: [
    {
      cargo: "Editor de vídeo independente",
      empresa: "Freelance e projetos próprios",
      periodo: "2022 – atual",
      descricao: "Edição de gameplay, documentário e vídeos chill.",
    },
  ],
};
