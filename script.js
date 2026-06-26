const button = document.getElementById("startButton");
const music = document.getElementById("music");
const topSongAudio = document.getElementById("topSongAudio");

const intro = document.querySelector(".intro");
const loadingScreen = document.querySelector(".loading-screen");
const musicScreen = document.querySelector(".music-screen");
const photoScreen = document.querySelector(".photo-screen");
const statsScreen = document.querySelector(".stats-screen");

const galleryScreen = document.querySelector(".gallery-screen");
const galleryImage = document.getElementById("galleryImage");
const galleryCounter = document.getElementById("galleryCounter");
const galleryText = document.getElementById("galleryText");

const cinemaScreen = document.querySelector(".cinema-screen");

const badMoviesIntroScreen = document.querySelector(".badmovies-intro-screen");
const badMovieScreen = document.querySelector(".badmovie-screen");

const goodMoviesIntroScreen = document.querySelector(".goodmovies-intro-screen");
const goodMovieScreen = document.querySelector(".goodmovie-screen");

const movieYearScreen = document.querySelector(".movie-year-screen");
const dragonScreen = document.querySelector(".dragon-screen");

const topSongsIntroScreen = document.querySelector(".top-songs-intro-screen");
const topSongScreen = document.querySelector(".top-song-screen");

const finalMessageScreen = document.querySelector(".final-message-screen");
const finalThanksScreen = document.querySelector(".final-thanks-screen");
const finalEndScreen = document.querySelector(".final-end-screen");

const restartButton = document.getElementById("restartButton");

const songRank = document.getElementById("songRank");
const songCover = document.getElementById("songCover");
const songTitle = document.getElementById("songTitle");
const songArtist = document.getElementById("songArtist");
const songPhrase = document.getElementById("songPhrase");

const badMovieRank = document.getElementById("badMovieRank");
const badMoviePoster = document.getElementById("badMoviePoster");
const badMovieTitle = document.getElementById("badMovieTitle");
const badMovieComment = document.getElementById("badMovieComment");

const goodMovieRank = document.getElementById("goodMovieRank");
const goodMoviePoster = document.getElementById("goodMoviePoster");
const goodMovieTitle = document.getElementById("goodMovieTitle");
const goodMovieComment = document.getElementById("goodMovieComment");

const dragonTitle = document.getElementById("dragonTitle");
const dragonPoster = document.getElementById("dragonPoster");
const dragonMainText = document.getElementById("dragonMainText");
const dragonSubText = document.getElementById("dragonSubText");

const photos = [
    "fotos/foto1.jpg",
    "fotos/foto2.jpg",
    "fotos/foto3.jpg",
    "fotos/foto4.jpg",
    "fotos/foto5.jpg",
    "fotos/foto6.jpg",
    "fotos/foto7.jpg",
    "fotos/foto8.jpg",
    "fotos/foto9.jpg",
    "fotos/foto10.jpg",
    "fotos/foto11.jpg",
    "fotos/foto12.jpg",
    "fotos/foto13.jpg",
    "fotos/foto14.jpg",
    "fotos/foto15.jpg",
    "fotos/foto16.jpg",
    "fotos/foto17.jpg"
];

const phrases = [
    "Um momento que eu guardaria para sempre ❤️",
    "Você deixa qualquer dia melhor ❤️",
    "Uma foto, mil lembranças 📸",
    "Esse dia merece estar aqui ❤️",
    "Um dos nossos momentos favoritos ✨",
    "Ainda sorrio quando lembro desse dia 😊",
    "Você sempre faz tudo valer a pena ❤️",
    "Mais uma lembrança incrível 📷",
    "Impossível escolher só uma foto favorita ❤️",
    "Momentos simples que significam tudo ✨",
    "Eu viveria esse dia de novo ❤️",
    "Você é minha parte favorita dessa foto 🥰",
    "Uma lembrança para guardar para sempre ❤️",
    "Cada foto conta uma história 📸",
    "Mais um motivo para sorrir ❤️",
    "Ainda temos muitas fotos para criar juntos ✨",
    "E eu escolheria você de novo ❤️"
];

const badMovies = [
    {
        rank: "#5",
        title: "Eu Sei o Que Vocês Fizeram no Verão Passado",
        poster: "fotos/filmes/verao-passado.jpg",
        comment: "Começamos com um que ainda dava para sobreviver 😂"
    },
    {
        rank: "#4",
        title: "Telefone Preto 2",
        poster: "fotos/filmes/telefone-preto-2.jpg",
        comment: "A gente tentou gostar... tentou mesmo 😭"
    },
    {
        rank: "#3",
        title: "O Som da Morte",
        poster: "fotos/filmes/som-da-morte.jpg",
        comment: "Esse fez a gente questionar nossas escolhas no cinema 🍿"
    },
    {
        rank: "#2",
        title: "O Primata",
        poster: "fotos/filmes/primata.jpg",
        comment: "Quase campeão dos piores 😂"
    },
    {
        rank: "#1",
        title: "Megan 2.0",
        poster: "fotos/filmes/megan-2.jpg",
        comment: "🏆 O pior filme do ano. Inesquecível pelos motivos errados 😭"
    }
];

const goodMovies = [
    {
        rank: "#5",
        title: "Para Sempre Medo",
        poster: "fotos/filmes/para-sempre-medo.jpg",
        comment: "Esse já começou a salvar nossas idas ao cinema 🍿"
    },
    {
        rank: "#4",
        title: "Terror em Shelby Oaks",
        poster: "fotos/filmes/terror-shelby-oaks.jpg",
        comment: "Terror bom é melhor ainda com você do lado ❤️"
    },
    {
        rank: "#3",
        title: "Bom Menino",
        poster: "fotos/filmes/bom-menino.jpg",
        comment: "Esse realmente mereceu estar entre os melhores ✨"
    },
    {
        rank: "#2",
        title: "Juntos",
        poster: "fotos/filmes/juntos.jpg",
        comment: "Um dos filmes que mais valeram o ingresso ❤️"
    },
    {
        rank: "#1",
        title: "Faça Ela Voltar",
        poster: "fotos/filmes/faca-ela-voltar.jpg",
        comment: "🏆 O melhor da categoria. Esse marcou demais."
    }
];

const dragonSlides = [
    {
        title: "🐉 Há 1 Ano Eu Estava Com Você",
        main: "Como Treinar o Seu Dragão",
        sub: "Dia dos Namorados ❤️",
        showPoster: true
    },
    {
        title: "🐉 Há exatamente um ano",
        main: "Eu estava no cinema com você.",
        sub: "",
        showPoster: false
    },
    {
        title: "❤️ E se eu pudesse voltar",
        main: "para aquele dia...",
        sub: "",
        showPoster: false
    },
    {
        title: "❤️ Eu escolheria você",
        main: "de novo.",
        sub: "",
        showPoster: false
    }
];

const topSongs = [
    {
        rank: "#10",
        title: "Dreams",
        artist: "Fleetwood Mac",
        cover: "fotos/musicas/dreams.jpg",
        file: "musicas/musicas top 10/dreams.mp3",
        start: 70,
        phrase: "Essa eu ja te dei"
    },
    {
        rank: "#9",
        title: "Borboletas",
        artist: "Victor & Leo",
        cover: "fotos/musicas/borboletas.jpg",
        file: "musicas/musicas top 10/borboletas.mp3",
        start: 125,
        phrase: "O seu jardim sou eu"
    },
    {
        rank: "#8",
        title: "Ninguém Me Ensinou",
        artist: "Lagum",
        cover: "fotos/musicas/ninguem-me-ensinou.jpg",
        file: "musicas/musicas top 10/ninguem-me-ensinou.mp3",
        start: 0,
        phrase: "Me viviou, aff"
    },
    {
        rank: "#7",
        title: "Don't Smile",
        artist: "Sabrina Carpenter",
        cover: "fotos/musicas/dont-smile.jpg",
        file: "musicas/musicas top 10/dont-smile.mp3",
        start: 87,
        phrase: "Nasty, ksksksksk"
    },
    {
        rank: "#6",
        title: "Fine Line",
        artist: "Harry Styles",
        cover: "fotos/musicas/fine-line.jpg",
        file: "musicas/musicas top 10/fine-line.mp3",
        start: 150,
        phrase: "Tá em você essa, não podia deixar de fora"
    },
    {
        rank: "#5",
        title: "Attention",
        artist: "Charlie Puth",
        cover: "fotos/musicas/attention.jpg",
        file: "musicas/musicas top 10/attention.mp3",
        start: 164,
        phrase: "Já sabe oq fazer"
    },
    {
        rank: "#4",
        title: "Não Precisa",
        artist: "Paula Fernandes",
        cover: "fotos/musicas/nao-precisa.jpg",
        file: "musicas/musicas top 10/nao-precisa.mp3",
        start: 170,
        phrase: "Não diga"
    },
    {
        rank: "#3",
        title: "Boyfriend",
        artist: "Ariana Grande",
        cover: "fotos/musicas/boyfriend.jpg",
        file: "musicas/musicas top 10/boyfriend.mp3",
        start: 140,
        phrase: "Nós antes"
    },
    {
        rank: "#2",
        title: "Best Friend",
        artist: "Rex Orange County",
        cover: "fotos/musicas/best-friend.jpg",
        file: "musicas/musicas top 10/best-friend.mp3",
        start: 180,
        phrase: "2x"
    },
    {
        rank: "#1",
        title: "Velha Infância",
        artist: "Tribalistas",
        cover: "fotos/musicas/velha-infancia.jpg",
        file: "musicas/musicas top 10/velha-infancia.mp3",
        start: 194,
        phrase: "Vc é um sonho pra mim"
    }
];

let currentPhoto = 0;
let currentBadMovie = 0;
let currentGoodMovie = 0;
let currentDragonSlide = 0;
let currentTopSong = 0;

button.addEventListener("click", () => {
    music.play();

    intro.style.display = "none";
    loadingScreen.classList.remove("hidden");

    setTimeout(() => {
        loadingScreen.style.display = "none";
        musicScreen.classList.remove("hidden");
    }, 4000);
});

musicScreen.addEventListener("click", () => {
    musicScreen.style.display = "none";
    photoScreen.classList.remove("hidden");
});

photoScreen.addEventListener("click", () => {
    photoScreen.style.display = "none";
    statsScreen.classList.remove("hidden");
});

statsScreen.addEventListener("click", () => {
    statsScreen.style.display = "none";
    galleryScreen.classList.remove("hidden");

    currentPhoto = 0;

    galleryImage.src = photos[0];
    galleryCounter.textContent = "1 / 17";
    galleryText.textContent = phrases[0];
});

galleryScreen.addEventListener("click", () => {
    currentPhoto++;

    if(currentPhoto < photos.length){
        galleryImage.src = photos[currentPhoto];
        galleryCounter.textContent = `${currentPhoto + 1} / 17`;
        galleryText.textContent = phrases[currentPhoto];
    } else {
        galleryScreen.style.display = "none";
        cinemaScreen.classList.remove("hidden");
    }
});

cinemaScreen.addEventListener("click", () => {
    cinemaScreen.style.display = "none";
    badMoviesIntroScreen.classList.remove("hidden");
});

badMoviesIntroScreen.addEventListener("click", () => {
    badMoviesIntroScreen.style.display = "none";
    badMovieScreen.classList.remove("hidden");

    currentBadMovie = 0;
    showBadMovie();
});

badMovieScreen.addEventListener("click", () => {
    currentBadMovie++;

    if(currentBadMovie < badMovies.length){
        showBadMovie();
    } else {
        badMovieScreen.style.display = "none";
        goodMoviesIntroScreen.classList.remove("hidden");
    }
});

goodMoviesIntroScreen.addEventListener("click", () => {
    goodMoviesIntroScreen.style.display = "none";
    goodMovieScreen.classList.remove("hidden");

    currentGoodMovie = 0;
    showGoodMovie();
});

goodMovieScreen.addEventListener("click", () => {
    currentGoodMovie++;

    if(currentGoodMovie < goodMovies.length){
        showGoodMovie();
    } else {
        goodMovieScreen.style.display = "none";
        movieYearScreen.classList.remove("hidden");
    }
});

movieYearScreen.addEventListener("click", () => {
    movieYearScreen.style.display = "none";
    dragonScreen.classList.remove("hidden");

    currentDragonSlide = 0;
    showDragonSlide();
});

dragonScreen.addEventListener("click", () => {
    currentDragonSlide++;

    if(currentDragonSlide < dragonSlides.length){
        showDragonSlide();
    } else {
        dragonScreen.style.display = "none";
        topSongsIntroScreen.classList.remove("hidden");
    }
});

topSongsIntroScreen.addEventListener("click", () => {
    music.pause();

    topSongsIntroScreen.style.display = "none";
    topSongScreen.classList.remove("hidden");

    currentTopSong = 0;
    showTopSong();
});

topSongScreen.addEventListener("click", () => {
    currentTopSong++;

    if(currentTopSong < topSongs.length){

        showTopSong();

    } else {

        topSongAudio.pause();

        topSongScreen.style.display = "none";

        finalMessageScreen.classList.remove("hidden");

    }
});

/* MENSAGEM FINAL */

finalMessageScreen.addEventListener("click", () => {

    finalMessageScreen.style.display = "none";

    finalThanksScreen.classList.remove("hidden");

});

/* AGRADECIMENTO */

finalThanksScreen.addEventListener("click", () => {

    finalThanksScreen.style.display = "none";

    finalEndScreen.classList.remove("hidden");

});

/* REINICIAR WRAPPED */

restartButton.addEventListener("click", () => {

    location.reload();

});

function showBadMovie(){
    const movie = badMovies[currentBadMovie];

    badMovieRank.textContent = movie.rank;
    badMoviePoster.src = movie.poster;
    badMovieTitle.textContent = movie.title;
    badMovieComment.textContent = movie.comment;
}

function showGoodMovie(){
    const movie = goodMovies[currentGoodMovie];

    goodMovieRank.textContent = movie.rank;
    goodMoviePoster.src = movie.poster;
    goodMovieTitle.textContent = movie.title;
    goodMovieComment.textContent = movie.comment;
}

function showDragonSlide(){
    const slide = dragonSlides[currentDragonSlide];

    dragonTitle.textContent = slide.title;
    dragonMainText.textContent = slide.main;
    dragonSubText.textContent = slide.sub;

    if(slide.showPoster){
        dragonPoster.style.display = "inline-block";
    } else {
        dragonPoster.style.display = "none";
    }
}

function showTopSong(){
    const song = topSongs[currentTopSong];

    songRank.textContent = song.rank;
    songCover.src = song.cover;
    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;
    songPhrase.textContent = song.phrase;

    topSongAudio.pause();
    topSongAudio.src = song.file;

    topSongAudio.addEventListener("loadedmetadata", function playAtTime(){
        topSongAudio.currentTime = song.start;
        topSongAudio.play();
        topSongAudio.removeEventListener("loadedmetadata", playAtTime);
    });
}