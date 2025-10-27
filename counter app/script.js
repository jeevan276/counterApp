let currentNum = document.getElementById("count-num");
let incrBtn = document.getElementById("I-btn");
let resetBtn = document.getElementById("R-btn");
let dcrBtn = document.getElementById("D-btn");

let count = parseInt(localStorage.getItem("count") || 0);
currentNum.innerText = count;
incrBtn.addEventListener("click", () => {
  count += 1;
  currentNum.innerText = count;
  localStorage.setItem("count", count);
});

resetBtn.addEventListener("click", () => {
  count = 0;
  currentNum.innerText = count;
  localStorage.setItem("count", count);
});

dcrBtn.addEventListener("click", () => {
  count -= 1;
  currentNum.innerText = count;
  localStorage.setItem("count", count);
});
