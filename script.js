console.log("Welcome to Spotify"); 
// Logs a message in the console when the script runs (for debugging or confirmation)

// --------------------------- Initialize variables ---------------------------

let songIndex = 0; 
// Keeps track of the currently playing song (0 = first song)

let audioElement = new Audio('songs/1.mp3'); 
// Creates a new HTML audio element and loads the first song

let masterPlay = document.getElementById('masterPlay'); 
// Selects the main play/pause button from the DOM

let myProgressBar = document.getElementById('myProgressBar'); 
// Selects the progress bar (seek bar) input element

let gif = document.getElementById('gif'); 
// Selects the GIF element that shows animation while music is playing

let songItems = Array.from(document.getElementsByClassName('songItem')); 
// Selects all the individual song containers and converts HTMLCollection to array

// --------------------------- List of songs ---------------------------

let songs = [
    {songName:"Salam-E-Ishq", filePath:"songs/1.mp3", coverPath:"covers/1.jpg"},
    {songName:"Zihaal E Muskin", filePath:"songs/2.mp3", coverPath:"covers/2.jpg"},
    {songName:"Jiya Re", filePath:"songs/3.mp3", coverPath:"covers/3.jpg"},
    {songName:"Saiyaara", filePath:"songs/4.mp3", coverPath:"covers/4.jpg"},
    {songName:"Walter", filePath:"songs/5.mp3", coverPath:"covers/5.jpg"},
    {songName:"Ishq", filePath:"songs/6.mp3", coverPath:"covers/6.jpg"},
    {songName:"Babe", filePath:"songs/7.mp3", coverPath:"covers/7.jpg"},
    {songName:"Biebar", filePath:"songs/8.mp3", coverPath:"covers/8.jpg"},
    {songName:"Qamar", filePath:"songs/9.mp3", coverPath:"covers/9.jpg"},
    {songName:"Lovable", filePath:"songs/10.mp3", coverPath:"covers/10.jpg"}
];
// Array of song objects, each containing:
// 1. songName: name of the song
// 2. filePath: path to the audio file
// 3. coverPath: path to the cover image

// --------------------------- Set song covers and names ---------------------------

songItems.forEach((element, i) => {
    element.getElementsByTagName("img")[0].src = songs[i].coverPath; 
    // Sets the song cover image in the respective song container

    element.getElementsByClassName("songName")[0].innerText = songs[i].songName; 
    // Sets the song name in the respective song container
});

// --------------------------- Master play/pause button functionality ---------------------------

masterPlay.addEventListener('click', () => {
    if(audioElement.paused || audioElement.currentTime <= 0){ 
        // If the song is paused or hasn't started yet
        audioElement.play(); // Play the audio
        masterPlay.classList.remove('fa-circle-play'); 
        masterPlay.classList.add('fa-circle-pause'); 
        // Change the icon from play to pause

        gif.style.opacity = 1; 
        // Make the GIF visible while music is playing
    } else {
        audioElement.pause(); // Pause the audio
        masterPlay.classList.remove('fa-circle-pause'); 
        masterPlay.classList.add('fa-circle-play'); 
        // Change the icon from pause back to play

        gif.style.opacity = 0; 
        // Hide the GIF when music is paused
    }
});

// --------------------------- Update progress bar as song plays ---------------------------

audioElement.addEventListener('timeupdate', () => {
    let progress = 0;
    if(audioElement.duration){
        // Prevents division by zero if duration is not yet loaded
        progress = parseInt((audioElement.currentTime / audioElement.duration) * 100); 
        // Calculates the progress percentage of the current song
    }
    myProgressBar.value = progress; 
    // Updates the progress bar to reflect the current playback position
});

// --------------------------- Seek functionality ---------------------------

myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = myProgressBar.value * audioElement.duration / 100; 
    // Allows the user to seek to a specific position in the song
    // Example: if slider value = 50, song jumps to 50% of its duration
});

// --------------------------- Function to reset all individual play buttons ---------------------------

const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-circle-pause'); 
        element.classList.add('fa-circle-play'); 
        // Resets all song play buttons to show the play icon
    });
};

// --------------------------- Play individual songs ---------------------------

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element, i) => {
    element.addEventListener('click', (e) => {
        makeAllPlays(); 
        // Reset all play buttons to play icon

        songIndex = i; 
        // Update current song index based on which song was clicked

        audioElement.src = songs[songIndex].filePath; 
        // Change audio source to the selected song

        audioElement.currentTime = 0; 
        // Start song from the beginning

        audioElement.play(); 
        // Play the selected song

        e.target.classList.remove('fa-circle-play'); 
        e.target.classList.add('fa-circle-pause'); 
        // Change clicked song button icon to pause

        masterPlay.classList.remove('fa-circle-play'); 
        masterPlay.classList.add('fa-circle-pause'); 
        // Update the master play button to pause

        gif.style.opacity = 1; 
        // Show GIF while music is playing
    });
});
