// Мобильное меню
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');

if (menu && nav) {
  menu.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

// Вопросы викторины
const questions = [
  {
    q: 'В каком году был основан Екатеринбург?',
    a: ['1598', '1723', '1934'],
    c: 1,
    n: 'Верно! Датой основания Екатеринбурга считается 1723 год.'
  },
  {
    q: 'Какой город был важным русским форпостом на пути в Сибирь?',
    a: ['Верхотурье', 'Каменск-Уральский', 'Первоуральск'],
    c: 0,
    n: 'Правильно! Верхотурье стало важным пунктом на пути в Сибирь.'
  },
  {
    q: 'В каком году была образована Свердловская область?',
    a: ['1917', '1923', '1934'],
    c: 2,
    n: 'Верно! Свердловская область образована 17 января 1934 года.'
  }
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
  nextButton.textContent = current === questions.length - 1
    ? 'Завершить тест →'
    : 'Следующий вопрос →';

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
    score += 1;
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
    ? 'Прекрасный результат!'
    : 'Хорошая попытка! Изучи хронологию и попробуй ещё раз.';
  countElement.textContent = 'РЕЗУЛЬТАТ';
  nextButton.disabled = false;
  nextButton.textContent = 'Пройти ещё раз ↻';
}

function restartQuiz() {
  current = 0;
  score = 0;
  renderQuestion();
}

if (questionElement && answersElement && feedbackElement && nextButton &&
    countElement && scoreElement) {
  nextButton.addEventListener('click', () => {
    if (finished) {
      restartQuiz();
      return;
    }
    if (!answered) return;
    if (current < questions.length - 1) {
      current += 1;
      renderQuestion();
    } else {
      showResult();
    }
  });

  renderQuestion();
}
