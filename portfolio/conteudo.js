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
    titulo: "Seu Nome | Editor de Vídeo",
    descricao: "Portfólio de edição de vídeo de Seu Nome: projetos, habilidades e contato.",
  },

  // Papel de parede em vídeo. Deixe video: "" para usar as ondas desenhadas pelo site.
  // O vídeo precisa ser curto, sem som e leve (até uns 5 MB). "capa" é a imagem mostrada enquanto ele carrega.
  fundo: {
    video: "imagens/fundo.mp4",
    capa: "imagens/fundo.jpg",
  },

  perfil: {
    nome: "Seu Nome",
    cargo: "Editor(a) de vídeo",
    bio: "Uma frase curta sobre você e o tipo de vídeo que você mais gosta de editar.",
    foto: "", // ex: "imagens/eu.jpg" (coloque a foto na pasta imagens). Deixe vazio para usar a inicial do nome.
    email: "voce@email.com",
  },

  // Links da categoria Contato (YouTube, Instagram, LinkedIn...). Adicione ou remova à vontade.
  links: [
    { nome: "YouTube", url: "https://youtube.com/@seu-canal" },
    { nome: "Instagram", url: "https://instagram.com/seu-usuario" },
  ],

  // Cada item vira uma entrada na categoria Sobre.
  // Pode ser só o texto, ou { titulo: "Título", texto: "Texto" } para escolher o título.
  sobre: [
    "Escreva aqui sobre a sua história, o que você faz e o que busca.",
    { titulo: "Como eu trabalho", texto: "Conte sobre o seu processo, prazos e tipos de projeto que você aceita." },
  ],

  // Cada item vira uma entrada na categoria Habilidades.
  // Pode ser só o nome, ou { nome: "Nome", descricao: "Detalhe que aparece ao selecionar" }.
  habilidades: [
    "Premiere Pro",
    { nome: "After Effects", descricao: "Motion graphics, títulos animados e efeitos." },
    "DaVinci Resolve",
    "Correção de cor",
    "Edição de áudio",
  ],

  projetos: [
    {
      titulo: "Projeto 1",
      descricao: "Explique em uma ou duas frases o que é o vídeo e o que você fez nele.",
      tags: ["Edição", "Motion"],
      // Cole o link do vídeo (YouTube ou Vimeo). Aparece uma prévia com botão de play ao lado do item.
      // O link abaixo é só um exemplo: troque pelo seu. Deixe "" se não tiver vídeo.
      video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
      link: "", // outro link, por exemplo página do cliente (deixe "" se não tiver)
      codigo: "", // não precisa para vídeo (deixe "")
      imagem: "", // opcional: capa própria, ex: "imagens/projeto1.jpg". Sem isso usa a miniatura do YouTube.
    },
    {
      titulo: "Projeto 2",
      descricao: "Outro vídeo seu. Copie e cole este bloco para adicionar mais.",
      tags: ["Cor", "Áudio"],
      video: "",
      link: "",
      codigo: "",
      imagem: "",
    },
  ],

  // Opcional: deixe [] se não quiser essa categoria
  experiencia: [
    {
      cargo: "Seu cargo",
      empresa: "Empresa, canal ou cliente",
      periodo: "2024 – atual",
      descricao: "O que você fez ou aprendeu lá.",
    },
  ],
};
