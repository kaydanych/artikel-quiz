'use strict';

const nounHeading = document.querySelector('#noun');
const levelLabel = document.querySelector('#level');
const deckLabel = document.querySelector('#deck-label');
const translationButton = document.querySelector('.translation-button');
const translation = document.querySelector('#translation');
const answerButtons = [...document.querySelectorAll('[data-article]')];
const feedback = document.querySelector('#feedback');
const explanation = document.querySelector('#explanation');
const nextButton = document.querySelector('#next');

let deck = [];
let current;
let answered = false;

function nextNoun({ moveFocus = false } = {}) {
  if (deck.length === 0) {
    deck = [...nouns];
    for (let index = deck.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [deck[index], deck[other]] = [deck[other], deck[index]];
    }

    const last = deck.length - 1;
    if (deck[last] === current) {
      const other = Math.floor(Math.random() * last);
      [deck[last], deck[other]] = [deck[other], deck[last]];
    }
  }

  current = deck.pop();
  answered = false;
  nounHeading.textContent = current.word;
  levelLabel.textContent = current.level;
  translation.textContent = '';
  translation.hidden = true;
  translationButton.textContent = 'Show translation';
  translationButton.setAttribute('aria-expanded', 'false');
  feedback.replaceChildren();
  explanation.hidden = true;
  explanation.textContent = '';
  nextButton.hidden = true;

  for (const button of answerButtons) {
    button.removeAttribute('aria-disabled');
    button.classList.remove('is-correct', 'is-wrong');
  }

  if (moveFocus) nounHeading.focus();
}

function checkAnswer(article) {
  if (answered) return;
  answered = true;

  for (const button of answerButtons) {
    button.setAttribute('aria-disabled', 'true');
    const choice = button.dataset.article;
    button.classList.toggle('is-correct', choice === current.article);
    button.classList.toggle('is-wrong', choice === article && choice !== current.article);
  }

  const solution = document.createElement('strong');
  solution.lang = 'de';
  solution.textContent = current.article + ' ' + current.word;
  feedback.replaceChildren(article === current.article ? 'Correct! ' : 'The answer is ', solution, '.');
  explanation.textContent = current.explanation;
  explanation.hidden = false;
  nextButton.hidden = false;
  nextButton.focus({ preventScroll: true });
}

translationButton.addEventListener('click', () => {
  const show = translation.hidden;
  translation.hidden = !show;
  translation.textContent = show ? current.english : '';
  translationButton.textContent = show ? 'Hide translation' : 'Show translation';
  translationButton.setAttribute('aria-expanded', String(show));
});

for (const button of answerButtons) {
  button.addEventListener('click', () => checkAnswer(button.dataset.article));
}
nextButton.addEventListener('click', () => nextNoun({ moveFocus: true }));

document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

  if (event.key === ' ') {
    event.preventDefault();
    if (!event.repeat) translationButton.click();
    return;
  }

  if (event.repeat) return;

  if (answered && event.key === 'ArrowRight') {
    event.preventDefault();
    nextButton.click();
  }

  if (!answered && ['1', '2', '3'].includes(event.key)) {
    event.preventDefault();
    answerButtons[Number(event.key) - 1].click();
  }
});

deckLabel.textContent = 'A1–B2 · ' + nouns.length + ' nouns';
nextNoun();
