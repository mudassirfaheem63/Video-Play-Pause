const playDiv = document.querySelector('#playDiv');
const pauseDiv = document.querySelector('#pauseDiv');

const media = document.querySelector('.background-video');

function toggleMedia() {

    if (media.paused) {
        media.play();

        // video is now playing -> blue indicator on Play side,
        // "Pause" label visible/clickable on the white side
        playDiv.classList.add('blue-section');
        pauseDiv.classList.remove('blue-section');

    } else {
        media.pause();

        // video is now paused -> blue indicator on Pause side,
        // "Play" label visible/clickable on the white side
        playDiv.classList.remove('blue-section');
        pauseDiv.classList.add('blue-section');
    }
}