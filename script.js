const steps = {
  step1: document.getElementById('step-1'),
  step2: document.getElementById('step-2'),
  step3: document.getElementById('step-3'),
  final: document.getElementById('final')
};

const codeInput = document.getElementById('codeInput');
const codeFeedback = document.getElementById('codeFeedback');
const starFeedback = document.getElementById('starFeedback');
const stars = document.querySelectorAll('.star');

function showStep(target) {
  Object.values(steps).forEach((step) => step.classList.remove('active'));
  target.classList.add('active');
}

document.addEventListener('click', (event) => {
  const action = event.target.dataset.action;

  if (action === 'check-code') {
    const value = codeInput.value.trim().toLowerCase();
    if (value === 'mario') {
      codeFeedback.textContent = '¡Correcto! Pasas al siguiente nivel 🕹️';
      showStep(steps.step2);
    } else {
      codeFeedback.textContent = 'Mmm... intenta otra vez ❤️';
    }
  }

  if (event.target.classList.contains('star')) {
    stars.forEach((star) => star.classList.remove('selected'));
    event.target.classList.add('selected');
    starFeedback.textContent = '¡Buena elección! Último paso...';
    setTimeout(() => showStep(steps.step3), 600);
  }

  if (action === 'final') {
    showStep(steps.final);
  }

  if (action === 'restart') {
    codeInput.value = '';
    codeFeedback.textContent = '';
    starFeedback.textContent = '';
    stars.forEach((star) => star.classList.remove('selected'));
    showStep(steps.step1);
  }
});
