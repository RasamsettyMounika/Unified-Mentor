const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");

const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const coverBox = document.querySelector(".cover");

let isPlaying = false;
let songIndex = 0;

const songs = [
    {
        title: "Despacito",
        artist: "Luis Fonsi",
        src: "songs/luis_fonsi_despacito.mp3",
        cover: "cover/despacito.jpg"
    },
    {
        title: "Shape of You",
        artist: "Ed Sheeran",
        src: "songs/shape_of_you (1).mp3",
        cover: "cover/shapeof you.jpg"
    },
    {
        title: "Believer",
        artist: "Imagine Dragons",
        src: "songs/believer.mp3",
        cover: "cover/believer.jpg"
    },
    {
         title: "Bloody Dance",
        artist: "Joe R. Lansdale ",
        src: "songs\\bloody_dance_wednesday.mp3",
        cover: "cover\\bloody dance.jpg"
    }

];

// Load song
function loadSong(index) {
    const song = songs[index];
    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;
    audio.src = song.src;

    console.log("Loaded:", song.src);
}

// Play
function playSong() {
    audio.play().then(() => {
        isPlaying = true;
        playBtn.textContent = "⏸";
        coverBox.classList.add("playing");
    }).catch(err => {
        console.error("Play error:", err);
    });
}

// Pause
function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = "▶";
    coverBox.classList.remove("playing");
}

// Next
function nextSong() {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songIndex);
    playSong();
}

// Prev
function prevSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songIndex);
    playSong();
}

// Progress
audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        progress.value = (audio.currentTime / audio.duration) * 100;
    }
});

// Seek
progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

// Auto next
audio.addEventListener("ended", nextSong);

// Error detect
audio.addEventListener("error", () => {
    console.error("Audio failed to load:", audio.src);
});

// Buttons
playBtn.onclick = () => isPlaying ? pauseSong() : playSong();
nextBtn.onclick = nextSong;
prevBtn.onclick = prevSong;

// Init
loadSong(songIndex);