const animes = [

    {
        nome: "One Piece",
        genero: "Aventura",
        nota: 9.5,
        censura: 14,
        episodios: 1000,
        linkImagem: "https://cdn.myanimelist.net/images/anime/6/73245.jpg",
        resumo: "Luffy parte em busca do lendário tesouro One Piece.",
        curiosidade: "É um dos animes mais longos da história."
    },

    {
        nome: "Naruto",
        genero: "Ação",
        nota: 8.8,
        censura: 12,
        episodios: 720,
        linkImagem: "https://cdn.myanimelist.net/images/anime/13/17405.jpg",
        resumo: "Naruto sonha em se tornar Hokage.",
        curiosidade: "Popularizou os animes ninja."
    },

    {
        nome: "Death Note",
        genero: "Suspense",
        nota: 9.0,
        censura: 16,
        episodios: 37,
        linkImagem: "https://cdn.myanimelist.net/images/anime/9/9453.jpg",
        resumo: "Light encontra um caderno mortal.",
        curiosidade: "Virou referência em suspense psicológico."
    },

    {
        nome: "Attack on Titan",
        genero: "Ação",
        nota: 9.3,
        censura: 18,
        episodios: 89,
        linkImagem: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
        resumo: "Humanos lutam contra titãs gigantes.",
        curiosidade: "Tem um dos finais mais comentados."
    },

    {
        nome: "Dragon Ball Z",
        genero: "Luta",
        nota: 9.1,
        censura: 10,
        episodios: 291,
        linkImagem: "https://m.media-amazon.com/images/S/pv-target-images/c9295bf92a8c87f865116be60daa6a31509823c8c11da3fcbc5a6dc589ff9da2.jpg",
        resumo: "Goku protege a Terra.",
        curiosidade: "Fez enorme sucesso no Brasil."
    },

    {
        nome: "Demon Slayer",
        genero: "Fantasia",
        nota: 8.9,
        censura: 16,
        episodios: 55,
        linkImagem: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
        resumo: "Tanjiro tenta salvar sua irmã.",
        curiosidade: "Tem uma animação extremamente elogiada."
    },

    {
        nome: "Jujutsu Kaisen",
        genero: "Sobrenatural",
        nota: 8.7,
        censura: 16,
        episodios: 47,
        linkImagem: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg",
        resumo: "Itadori entra no mundo das maldições.",
        curiosidade: "Virou fenômeno mundial rapidamente."
    },

    {
        nome: "Tokyo Ghoul",
        genero: "Terror",
        nota: 8.4,
        censura: 18,
        episodios: 48,
        linkImagem: "https://cdn.myanimelist.net/images/anime/1498/134443.jpg",
        resumo: "Kaneki se torna metade ghoul.",
        curiosidade: "A máscara do protagonista ficou famosa."
    },

    {
        nome: "Fullmetal Alchemist Brotherhood",
        genero: "Aventura",
        nota: 9.4,
        censura: 14,
        episodios: 64,
        linkImagem: "https://cdn.myanimelist.net/images/anime/1223/96541.jpg",
        resumo: "Dois irmãos buscam recuperar seus corpos.",
        curiosidade: "É considerado um dos melhores animes já feitos."
    },

    {
        nome: "Hunter x Hunter",
        genero: "Aventura",
        nota: 9.2,
        censura: 14,
        episodios: 148,
        linkImagem: "https://cdn.myanimelist.net/images/anime/1337/99013.jpg",
        resumo: "Gon deseja encontrar seu pai.",
        curiosidade: "Possui um dos arcos mais elogiados."
    },

    {
        nome: "Bleach",
        genero: "Ação",
        nota: 8.6,
        censura: 14,
        episodios: 366,
        linkImagem: "https://cdn.myanimelist.net/images/anime/3/40451.jpg",
        resumo: "Ichigo ganha poderes espirituais.",
        curiosidade: "Faz parte do famoso Big Three."
    },

    {
        nome: "Chainsaw Man",
        genero: "Ação",
        nota: 8.8,
        censura: 18,
        episodios: 12,
        linkImagem: "https://cdn.myanimelist.net/images/anime/1806/126216.jpg",
        resumo: "Denji vira um demônio motosserra.",
        curiosidade: "Ficou famoso pela violência intensa."
    },

    {
        nome: "Spy x Family",
        genero: "Comédia",
        nota: 8.5,
        censura: 12,
        episodios: 37,
        linkImagem: "https://cdn.myanimelist.net/images/anime/1441/122795.jpg",
        resumo: "Uma família falsa tenta esconder segredos.",
        curiosidade: "Anya virou meme rapidamente."
    },

    {
        nome: "My Hero Academia",
        genero: "Super-herói",
        nota: 8.3,
        censura: 12,
        episodios: 138,
        linkImagem: "https://cdn.myanimelist.net/images/anime/10/78745.jpg",
        resumo: "Midoriya quer ser o maior herói.",
        curiosidade: "Inspirado em quadrinhos americanos."
    },

    {
        nome: "Sword Art Online",
        genero: "Ficção Científica",
        nota: 7.9,
        censura: 14,
        episodios: 96,
        linkImagem: "https://cdn.myanimelist.net/images/anime/11/39717.jpg",
        resumo: "Jogadores ficam presos em um game virtual.",
        curiosidade: "Popularizou animes de realidade virtual."
    }
];

function mostrarAnimes() {

    let idade = Number(document.getElementById("idadeUsuario").value);

    const catalogo = document.getElementById("catalogo");

    catalogo.innerHTML = "";

    animes.forEach(anime => {

        let restrito = idade < anime.censura;

        let classeNota = anime.nota >= 9 ? "notaAlta" : "notaBaixa";

        let premium = anime.nota > 9 && anime.episodios > 100 ? "premium" : "";

        catalogo.innerHTML += `

        <div class="card ${classeNota} ${premium}">

            <img 
                src="${anime.linkImagem}" 
                alt="${anime.nome}"
                class="${restrito ? 'blur' : ''}"
            >

            <h2>${anime.nome}</h2>

            <p><strong>Gênero:</strong> ${anime.genero}</p>

            <p><strong>Nota:</strong> ${anime.nota}</p>

            <p><strong>Censura:</strong> ${anime.censura} anos</p>

            ${
                restrito
                ? `<p class="restrito">Conteúdo Restrito</p>`
                : `
                    <p>${anime.resumo}</p>
                    <p><strong>Você sabia?</strong> ${anime.curiosidade}</p>
                `
            }

        </div>
        `;
    });
}