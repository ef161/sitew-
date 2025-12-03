const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const pauseBtn = document.getElementById('pause');
const rewindBtn = document.getElementById('rewind');
const forwardBtn = document.getElementById('forward');
const progress = document.getElementById('progress');
const speed = document.getElementById('speed');

playBtn.addEventListener('click', () => audio.play());
pauseBtn.addEventListener('click', () => audio.pause());
rewindBtn.addEventListener('click', () => audio.currentTime -= 5);
forwardBtn.addEventListener('click', () => audio.currentTime += 5);

speed.addEventListener('change', () => {
    audio.playbackRate = speed.value;
});

// Progress bar güncelleme
audio.addEventListener('timeupdate', () => {
    const value = (audio.currentTime / audio.duration) * 100;
    progress.value = value || 0;
});

// Progress bar sürükleme
progress.addEventListener('input', () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});
