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
    capitulos: [1, 2, 3, 4, 5, 6, 7, 8].map(function (n) {
      var p = String(n).padStart(2, "0");
      return { numero: n, titulo: "Capítulo " + n, pasta: "paginas/forsaken/cap-" + p, paginas: 0, ext: "jpg" };
    })
  }
];
