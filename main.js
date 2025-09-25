const generosDeFilme = [
  "Ação",
  "Comédia",
  "Drama",
  "Terror",
  "Ficção Científica",
  "Romance",
  "Animação",
  "Suspense",
  "Documentário",
  "Fantasia",
  "Aventura",
  "Musical"
];

function setFilmes(){
    const container =  document.getElementById("containerGenero");
    container.innerHTML = "";

    const listaGeneros = generosDeFilme.map(genero => `
        <li class="generoBtn">
            <button>
                ${genero}
            </button>
        </li>`).join("")

        container.innerHTML = listaGeneros;
}


window.onload = setFilmes;