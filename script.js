// Мобильное меню
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
if (menu && nav) {
  menu.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => nav.classList.remove('open'))
  );
}

// Викторина: семь вопросов по истории Урала
const questions = [
  { q: 'В каком году был основан Екатеринбург?', a: ['1598', '1723', '1934'], c: 1, n: 'Верно! Датой основания Екатеринбурга считается 1723 год.' },
  { q: 'Какой город был важным русским форпостом на пути в Сибирь?', a: ['Верхотурье', 'Каменск-Уральский', 'Первоуральск'], c: 0, n: 'Правильно! Верхотурье стало важным пунктом на пути в Сибирь.' },
  { q: 'В каком году была образована Свердловская область?', a: ['1917', '1923', '1934'], c: 2, n: 'Верно! Свердловская область образована 17 января 1934 года.' },
  { q: 'Как назывался Екатеринбург в советский период?', a: ['Молотов', 'Свердловск', 'Ленинград'], c: 1, n: 'Верно! С 1924 по 1991 год город назывался Свердловском.' },
  { q: 'Какая отрасль сыграла ключевую роль в развитии промышленного Урала?', a: ['Судостроение', 'Металлургия', 'Рыболовство'], c: 1, n: 'Правильно! Горное дело и металлургия стали основой промышленного развития региона.' },
  { q: 'Кто вместе с Василием Татищевым связан с основанием Екатеринбурга?', a: ['Вильгельм де Геннин', 'Михаил Ломоносов', 'Александр Суворов'], c: 0, n: 'Верно! Вильгельм де Геннин руководил строительством Екатеринбургского завода.' },
  { q: 'Какую роль Урал сыграл во время Великой Отечественной войны?', a: ['Стал важным тыловым промышленным центром', 'Был главным морским портом', 'Оставался вне промышленного производства'], c: 0, n: 'Правильно! Урал принимал эвакуированные заводы и выпускал продукцию для фронта.' }
];

let current = 0;
let score = 0;
let answered = false;
let finished = false;

const questionElement = document.getElementById('question');
const answersElement = document.getElementById('answers');
const feedbackElement = document.getElementById('feedback');
const nextButton = document.getElementById('next');
const countElement = document.getElementById('count');
const scoreElement = document.getElementById('score');

function renderQuestion() {
  if (!questionElement || !answersElement || !nextButton) return;
  answered = false;
  finished = false;
  countElement.textContent = `ВОПРОС ${current + 1} ИЗ ${questions.length}`;
  scoreElement.textContent = `СЧЁТ: ${score}`;
  questionElement.textContent = questions[current].q;
  feedbackElement.textContent = '';
  nextButton.disabled = true;
  nextButton.textContent = current === questions.length - 1 ? 'Завершить тест →' : 'Следующий вопрос →';
  answersElement.replaceChildren();

  questions[current].a.forEach((answer, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.textContent = answer;
    button.addEventListener('click', () => chooseAnswer(index, button));
    answersElement.appendChild(button);
  });
}

function chooseAnswer(selectedIndex, selectedButton) {
  if (answered || finished) return;
  answered = true;
  const item = questions[current];

  Array.from(answersElement.children).forEach((button, index) => {
    button.disabled = true;
    if (index === item.c) button.classList.add('correct');
  });

  if (selectedIndex === item.c) {
    score++;
    feedbackElement.textContent = item.n;
  } else {
    selectedButton.classList.add('wrong');
    feedbackElement.textContent = `Пока неверно. ${item.n}`;
  }
  scoreElement.textContent = `СЧЁТ: ${score}`;
  nextButton.disabled = false;
}

function showResult() {
  finished = true;
  questionElement.textContent = `Тест завершён: ${score} из ${questions.length}`;
  answersElement.replaceChildren();
  feedbackElement.textContent = score === questions.length
    ? 'Прекрасный результат! Ты отлично знаешь историю Урала.'
    : 'Хорошая попытка! Изучи материалы сайта и попробуй ещё раз.';
  countElement.textContent = 'РЕЗУЛЬТАТ';
  nextButton.disabled = false;
  nextButton.textContent = 'Пройти ещё раз ↻';
}

function restartQuiz() {
  current = 0;
  score = 0;
  renderQuestion();
}

if (questionElement && answersElement && feedbackElement && nextButton && countElement && scoreElement) {
  nextButton.addEventListener('click', () => {
    if (finished) return restartQuiz();
    if (!answered) return;
    if (current < questions.length - 1) {
      current++;
      renderQuestion();
    } else {
      showResult();
    }
  });
  renderQuestion();
}

// Галерея с увеличением фотографий
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeLightbox = document.querySelector('.lightbox-close');

function hideLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('visible');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
}

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const image = item.querySelector('img');
    lightboxImage.src = item.dataset.full || image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = item.querySelector('b').textContent;
    lightbox.classList.add('visible');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});
if (closeLightbox) closeLightbox.addEventListener('click', hideLightbox);
if (lightbox) {
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) hideLightbox();
  });
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') hideLightbox();
});
