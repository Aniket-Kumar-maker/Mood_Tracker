// --- Configuration & State ---
// Added 'value' to calculate average (1 = Very Sad, 5 = Very Happy)
const moods = {
    'Very Happy': { count: 0, value: 5, msg: "That's the spirit! Keep shining! ✨" },
    'Happy':      { count: 0, value: 4, msg: "Glad to hear you're feeling good! 😊" },
    'Neutral':    { count: 0, value: 3, msg: "Staying balanced is calm and cool. 🧘" },
    'Sad':        { count: 0, value: 2, msg: "It's okay to feel low sometimes. Take care. 💙" },
    'Very Sad':   { count: 0, value: 1, msg: "Sending you a virtual hug. Tomorrow is a new day. 🫂" }
};

// --- DOM Elements ---
const moodGrid = document.getElementById('moodGrid');
const feedbackArea = document.getElementById('feedbackArea');
const messageText = document.getElementById('messageText');
const timeText = document.getElementById('timeText');
const resetBtn = document.getElementById('resetBtn');
const moodButtons = document.querySelectorAll('.mood-btn');
const meterMarker = document.getElementById('moodMeterMarker'); // New element

moodGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.mood-btn'); 
    if (!btn) return;

    const selectedMood = btn.getAttribute('data-mood');
    handleMoodSelection(btn, selectedMood);
});


resetBtn.addEventListener('click', () => {
    if(confirm('Are you sure you want to clear your session data?')) {
        resetApp();
    }
});



function handleMoodSelection(activeBtn, moodKey) {
    // Update Visuals
    moodButtons.forEach(btn => btn.classList.remove('active'));
    activeBtn.classList.add('active');

    // Update Data
    moods[moodKey].count++;
    updateStatsDisplay(moodKey);

    // Update Meter (NEW)
    updateMeter();

    // Show Feedback
    feedbackArea.hidden = false;
    messageText.textContent = moods[moodKey].msg;
    
    const now = new Date();
    timeText.textContent = `Last update: ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
}

function updateStatsDisplay(moodKey) {
    const statSpan = document.getElementById(`count-${moodKey}`);
    if (statSpan) {
        statSpan.textContent = moods[moodKey].count;
        statSpan.parentElement.style.transform = "scale(1.1)";
        setTimeout(() => {
            statSpan.parentElement.style.transform = "scale(1)";
        }, 200);
    }
}

function updateMeter() {
    let totalScore = 0;
    let totalClicks = 0;

    for (let key in moods) {
        totalScore += moods[key].count * moods[key].value;
        totalClicks += moods[key].count;
    }

   
    let percent = 50; 
    
    if (totalClicks > 0) {
        const average = totalScore / totalClicks;
        percent = ((average - 1) / 4) * 100;
    }

    // Move the marker
    meterMarker.style.left = `${percent}%`;
}

function resetApp() {
    for (let key in moods) {
        moods[key].count = 0;
        updateStatsDisplay(key);
    }
    moodButtons.forEach(btn => btn.classList.remove('active'));
    feedbackArea.hidden = true;
    messageText.textContent = '';
    timeText.textContent = '';
    

    meterMarker.style.left = '50%';
}