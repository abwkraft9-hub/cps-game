let cps = 0;
let multiplier = 1;
let rewards = [
  {threshold: 50, prize: "Small Reward 🎁"},
  {threshold: 100, prize: "Medium Reward 🏆"},
  {threshold: 200, prize: "Grand Reward 🎉"}
];

const cpsDisplay = document.getElementById('cps');
const multiplierDisplay = document.getElementById('multiplier');
const clickContainer = document.getElementById('clickContainer');
const clickImage = document.getElementById('clickImage');
const placeholderText = document.getElementById('placeholderText');
const rewardDiv = document.getElementById('reward');
const uploadInput = document.getElementById('upload');

// كل ضغطة تضيف النقاط
clickContainer.addEventListener('click', () => {
  cps += multiplier;
  cpsDisplay.textContent = cps;

  // زيادة المضاعف حسب النقاط
  if (cps >= 100 && multiplier === 1) multiplier = 2;
  else if (cps >= 200 && multiplier === 2) multiplier = 3;
  multiplierDisplay.textContent = multiplier;

  // تحقق الجوائز
  rewards.forEach(r => {
    if (cps >= r.threshold && !r.claimed) {
      rewardDiv.textContent = `Congratulations! You earned: ${r.prize}`;
      r.claimed = true;
    }
  });
});

// رفع صورة جديدة
uploadInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(event) {
    clickImage.src = event.target.result;
    clickImage.style.display = "block"; // إظهار الصورة
    placeholderText.style.display = "none"; // إخفاء النص
  }
  reader.readAsDataURL(file);
});
