function updateGreeting() {
  const greetingBox = document.getElementById('visitor-greeting-box');
  const visitorName = document.getElementById('visitor-name');

  if (!greetingBox || !visitorName) return;

  const savedName = localStorage.getItem('portfolioVisitorName') || 'bạn';
  visitorName.textContent = savedName;
  greetingBox.style.display = 'inline-flex';
}

function changeVisitorName() {
  const nextName = prompt('Bạn muốn mình gọi bạn là gì?', localStorage.getItem('portfolioVisitorName') || '');
  if (!nextName) return;

  const trimmedName = nextName.trim();
  if (!trimmedName) return;

  localStorage.setItem('portfolioVisitorName', trimmedName);
  updateGreeting();
}

function closeLightbox() {
  const lightbox = document.getElementById('welcome-lightbox');
  if (lightbox) {
    lightbox.classList.remove('show');
  }
}

function handleSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('input-name')?.value.trim() || 'bạn';
  const email = document.getElementById('input-email')?.value.trim() || '(không nhập)';
  const message = document.getElementById('input-message')?.value.trim() || '(không nhập)';

  console.log('Tin nhắn mới:', { name, email, message });
  alert(`Cảm ơn ${name}! Tin nhắn của bạn đã được ghi nhận.`);
}

function countUp(elementId, target, duration) {
  const element = document.getElementById(elementId);
  if (!element) return;

  const startTime = performance.now();

  function step(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const value = Math.floor(progress * target);
    element.textContent = value;

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

document.addEventListener('DOMContentLoaded', () => {
  updateGreeting();

  const lightbox = document.getElementById('welcome-lightbox');
  if (lightbox) {
    setTimeout(() => lightbox.classList.add('show'), 700);
  }

  const foodButton = document.getElementById('food-spin-btn');
  const foodResult = document.getElementById('food-result');
  const foodStatus = document.getElementById('food-status');

  if (foodButton && foodResult && foodStatus) {
    const foodList = [
      'Pizza 🍕',
      'Gà rán 🍗',
      'Mì Ý 🍝',
      'Phở bò 🍜',
      'Sushi 🍣',
      'Bánh mì 🥖',
      'Trà sữa 🧋',
      'Kem dâu 🍦',
      'Cơm tấm 🍚'
    ];

    const colorList = ['#e74c3c', '#e67e22', '#f1c40f', '#2ecc71', '#3498db', '#9b59b6', '#e91e63', '#00bcd4', '#ff5722'];
    let spinning = false;

    foodButton.addEventListener('click', () => {
      if (spinning) return;
      spinning = true;

      foodButton.textContent = '⏳ Đang quay...';
      foodButton.style.opacity = '0.7';
      foodStatus.textContent = 'Đang chọn món ngon nhất...';

      const intervalId = setInterval(() => {
        const randomIndex = Math.floor(Math.random() * foodList.length);
        foodResult.textContent = foodList[randomIndex];
        const randomColor = colorList[Math.floor(Math.random() * colorList.length)];
        foodResult.style.color = randomColor;
        foodResult.style.borderColor = randomColor;
        foodResult.style.boxShadow = `0 0 30px ${randomColor}66`;
      }, 80);

      setTimeout(() => {
        clearInterval(intervalId);
        const finalIndex = Math.floor(Math.random() * foodList.length);
        const chosenFood = foodList[finalIndex];
        const chosenColor = colorList[finalIndex];

        foodResult.textContent = `🎉 ${chosenFood} 🎉`;
        foodResult.style.color = chosenColor;
        foodResult.style.borderColor = chosenColor;
        foodResult.style.boxShadow = `0 0 50px ${chosenColor}88`;
        foodStatus.textContent = 'Món này thật hợp lý đấy!';
        foodButton.textContent = '🎰 Quay lại!';
        foodButton.style.opacity = '1';
        spinning = false;
      }, 2500);
    });
  }

  countUp('stat-projects', 5, 1500);
  countUp('stat-skills', 8, 1500);
  countUp('stat-lego', 12, 1500);
});