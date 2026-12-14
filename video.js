
/* Video Collection & assets */

const videos = [
    {
        title: "Video One",
        file: "assets/assets/Videos/Video1.mp4"
    },
    {
        title: "Video Two",
        file: "assets/assets/Videos/Video2.mp4"
    },
    {
        title: "Video Three",
        file: "assets/assets/Videos/Video3.mp4"
    }
];

// Current video
let currentVideo = 0;

// HTML elements
const videoPlayer = document.getElementById("portfolio-video");
const videoTitle = document.getElementById("video-title");
const videoNumber = document.getElementById("video-number");
const videoTotal = document.getElementById("video-total");

const nextButton = document.getElementById("next-video");
const previousButton = document.getElementById("previous-video");

// Display the selected video
function showVideo(index) {

    // Pause previous video
    videoPlayer.pause();

    // Update current video
    currentVideo = index;

    // Change video file
    videoPlayer.src = videos[currentVideo].file;

    // Update title
    videoTitle.textContent = videos[currentVideo].title;

    // Update video number
    videoNumber.textContent = String(currentVideo + 1).padStart(2, "0");

    // Update total number of videos
    videoTotal.textContent = String(videos.length).padStart(2, "0");

    // Go to new video without playing it
    videoPlayer.load();
}

// Next video
function nextVideo() {
    currentVideo++;

    // Return to the first video at the end
    if (currentVideo >= videos.length) {
        currentVideo = 0;
    }

    showVideo(currentVideo);
}

// previous vid
function previousVideo() {
    currentVideo--;

    // Go to the last video if we're at the beginning
    if (currentVideo < 0) {
        currentVideo = videos.length - 1;
    }

    showVideo(currentVideo);
}

// buttons
nextButton.addEventListener("click", nextVideo);
previousButton.addEventListener("click", previousVideo);

// load the vids when clicking to page
videoTotal.textContent = String(videos.length).padStart(2, "0");
showVideo(0);
