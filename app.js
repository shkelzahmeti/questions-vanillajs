"use strict";

import { data } from "./data.js";

const sectionDataEl = document.querySelector(".section-center");

const questionHTML = function (q) {
  return `
  <article class="question">
  <div class="question-title">
  <p>${q.question}</p>
  <button type="button" class="question-btn">
  <span class="plus-icon"><i class="far fa-plus-square"></i></span>
  <span class="minus-icon"
  ><i class="far fa-minus-square"></i
  ></span>
  </button>
  </div>
  <div class="question-text">
  <p>
  ${q.answer}
  </p>
  </div>
  </article>
  `;
};

const renderQuestions = function () {
  const quest = data.map((q) => questionHTML(q));
  sectionDataEl.innerHTML = quest.join("");
};

renderQuestions();

//////////////////////////////////////////////

// Traversing the DOM
// const btnsEl = document.querySelectorAll(".question-btn");

// btnsEl.forEach((btn) => {
//   btn.addEventListener("click", function (e) {
//     const closestParent = e.currentTarget.closest(".question");
//     closestParent.classList.toggle("show-text");
//   });
// });

// Using selectors inside the element
const questions = document.querySelectorAll(".question");

questions.forEach((question) => {
  const btn = question.querySelector(".question-btn");
  console.log(btn);
  btn.addEventListener("click", function () {
    questions.forEach((q) => {
      if (q !== question) q.classList.remove("show-text");
    });
    question.classList.toggle("show-text");
  });
});
