// Lista dos mangás do site.
// Para adicionar páginas: coloque as imagens na pasta do capítulo
// com nomes 001.jpg, 002.jpg, ... e ajuste "paginas" com o total.
window.MANGAS = [
  {
    id: "casa-vazia",
    titulo: "A Casa Vazia",
    genero: "Fantasia · Drama",
    sinopse:
      "Ravi acorda como peão num tabuleiro de xadrez acima das nuvens, sem lembrar quem é. O trono da Rainha está vazio, e ninguém diz por quê. Cada casa que ele avança devolve uma lembrança, mas escurece quem o protege.",
    capa: "paginas/casa-vazia/capa.jpg",
    cor: "#d9b46a",
    video: {
      titulo: "Trailer",
      arquivo: "https://d8j0ntlcm91z4.cloudfront.net/user_3JSHiv4S2HAnIW5YvCClZbJvJTu/hf_20261229_181833_043b2e55-79e1-4b09-81f1-5d1e2ac4aa2e.mp4"
    },
    capitulos: [
      { numero: 1, titulo: "Capítulo único", pasta: "paginas/casa-vazia/cap-01", paginas: 14, ext: "jpg", comCapa: true }
    ]
  },
  {
    id: "forsaken",
    titulo: "Forsaken",
    genero: "Fantasia sombria",
    sinopse:
      "Uma história de gelo, cinza e sal, com deuses antigos, seus filhos e segredos escondidos debaixo da neve.",
    capa: "paginas/forsaken/capa.jpg",
    cor: "#9cc8e8",
    video: {
      titulo: "Trailer",
      arquivo: "videos/trailer-forsaken.mp4",
      imagem: "videos/trailer-forsaken.jpg"
    },
    // Livros: "de" e "ate" são o primeiro e o último capítulo.
    // "novo: true" coloca o aviso de lançamento; deixe só no livro mais recente.
    livros: [
      { numero: 1, titulo: "O Gelo", de: 1, ate: 8, capa: "paginas/forsaken/capa.jpg" },
      { numero: 2, titulo: "A Mão Aberta", de: 9, ate: 16, capa: "paginas/forsaken/cap-09/001.jpg", novo: true }
    ],
    // Livro 1: O Gelo
    capitulos: [
      { numero: 1, titulo: "Capítulo 1: Lagoa Branca", pasta: "paginas/forsaken/cap-01", paginas: 20, ext: "jpg" },
      { numero: 2, titulo: "Capítulo 2: Doze moedas", pasta: "paginas/forsaken/cap-02", paginas: 25, ext: "jpg" },
      { numero: 3, titulo: "Capítulo 3: Nível um", pasta: "paginas/forsaken/cap-03", paginas: 17, ext: "jpg" },
      { numero: 4, titulo: "Capítulo 4: Ninguém escolhe gelo", pasta: "paginas/forsaken/cap-04", paginas: 19, ext: "jpg" },
      { numero: 5, titulo: "Capítulo 5: O baile", pasta: "paginas/forsaken/cap-05", paginas: 21, ext: "jpg" },
      { numero: 6, titulo: "Capítulo 6: Cada cristal, um buraco", pasta: "paginas/forsaken/cap-06", paginas: 22, ext: "jpg" },
      { numero: 7, titulo: "Capítulo 7: O ceifador", pasta: "paginas/forsaken/cap-07", paginas: 17, ext: "jpg" },
      { numero: 8, titulo: "Capítulo 8: Eu consegui", pasta: "paginas/forsaken/cap-08", paginas: 26, ext: "jpg" },
      // Livro 2: A Mão Aberta
      { numero: 9, titulo: "Capítulo 9: A Costurada", pasta: "paginas/forsaken/cap-09", paginas: 24, ext: "jpg" },
      { numero: 10, titulo: "Capítulo 10: Nair", pasta: "paginas/forsaken/cap-10", paginas: 17, ext: "jpg" },
      { numero: 11, titulo: "Capítulo 11: Seis contra seis", pasta: "paginas/forsaken/cap-11", paginas: 17, ext: "jpg" },
      { numero: 12, titulo: "Capítulo 12: A cidade do ceifador", pasta: "paginas/forsaken/cap-12", paginas: 17, ext: "jpg" },
      { numero: 13, titulo: "Capítulo 13: O peso", pasta: "paginas/forsaken/cap-13", paginas: 16, ext: "jpg" },
      { numero: 14, titulo: "Capítulo 14: Vai, amigo", pasta: "paginas/forsaken/cap-14", paginas: 21, ext: "jpg" },
      { numero: 15, titulo: "Capítulo 15: A linha", pasta: "paginas/forsaken/cap-15", paginas: 26, ext: "jpg" },
      { numero: 16, titulo: "Capítulo 16: Fica", pasta: "paginas/forsaken/cap-16", paginas: 22, ext: "jpg" }
    ]
  }
];
