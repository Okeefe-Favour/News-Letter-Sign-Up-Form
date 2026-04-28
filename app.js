"use strict";
const firstDiv = document.querySelector(".first-box");
console.log(firstDiv);
const forDiv = document.getElementById("form");
console.log(forDiv);
const secDiv = document.querySelector(".second-box");
console.log(secDiv);
const emailInput = document.getElementById("emailInput");
console.log(emailInput);
const firstBtn = document.getElementById("sub");
console.log(firstBtn);
const thankDiv = document.querySelector(".thanks");
console.log(thankDiv);
const emailSpan = document.getElementById("emailSpan");
const secBtn = document.getElementById("sup");
console.log(secBtn);
const errorSpan = document.getElementById("error");
console.log(errorSpan);

function signUp(e) {
  e.preventDefault();
  console.log(e);
  const signIn = emailInput.value;

  if (signIn === "") {
    errorSpan.textContent = "fill the field";
    return;
  } else if (!signIn.includes("@gmail.com")) {
    errorSpan.textContent = "valid email required";
    return;
  } else {
    errorSpan.textContent = "";
    emailSpan.textContent = signIn;
    firstDiv.style.display = "none";
    thankDiv.style.display = "block";
    return;
  }
}
forDiv.addEventListener("submit", signUp);
function handleInput() {
  if (emailInput.value.trim().length > 0) {
    errorSpan.textContent = "";
  }
}
emailInput.addEventListener("input", handleInput);
function reset() {
  emailInput.value = "";
  emailSpan.textContent = "";
  thankDiv.style.display = "none";
  firstDiv.style.display = "flex";
}
secBtn.addEventListener("click", reset);
