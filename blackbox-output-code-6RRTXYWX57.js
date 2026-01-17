document.getElementById('music-toggle').addEventListener('click', function() {
    const audio = document.getElementById('study-music');
    if (audio.paused) {
        audio.play();
        this.innerHTML = '<i class="fas fa-pause"></i> Pause Music';
    } else {
        audio.pause();
        this.innerHTML = '<i class="fas fa-music"></i> Toggle Study Music';
    }
});
// Optional: Auto-pause on page unload
window.addEventListener('beforeunload', function() {
    document.getElementById('study-music').pause();
});