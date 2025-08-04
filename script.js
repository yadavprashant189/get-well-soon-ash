let progress = 0; // Initial progress

function updateProgress() {
    if (progress < 100) {
        progress += 10; // Increase progress by 10%
        const progressBarFill = document.getElementById('progress-bar-fill');
        const progressText = document.getElementById('progress-text');
        progressBarFill.style.width = progress + '%';
        progressText.textContent = progress + '%';
    }
}
