const texminInput = document.getElementById("texminInput");
const checkBtn = document.getElementById("checkBtn");
const komputerinEdedi = document.getElementById("komputerinEdedi");
const Pointstext = document.getElementById("Points");
const HealthPointstext = document.getElementById("HealthPoints");
const restartBtn = document.getElementById("restartBtn");
const gizliEded = Math.floor(Math.random() * 11) + 10;
let can = 3;
let xal = 0;
checkBtn.addEventListener("click", function () {
  let istifadeciTexmini = Number(texminInput.value);
  if (istifadeciTexmini === gizliEded) {
    xal += 100;
    Pointstext.textContent = xal;
    komputerinEdedi.textContent = gizliEded;
    alert("Təbriklər! Düz tapdınız!");
    checkBtn.disabled = true;
    restartBtn.style.display = "block";
  } else {
    can--;
    HealthPointstext.textContent = can;

    if (can === 0) {
      komputerinEdedi.textContent = gizliEded;
      alert("Uduzdunuz! Canınız bitdi.");
      checkBtn.disabled = true;
      restartBtn.style.display = "block";
    } else {
      alert("Səhv təxmin! Yenidən yoxlayın.");
    }
  }
  texminInput.value = "";
});
restartBtn.addEventListener("click", function () {
    can = 3;
    HealthPointstext.textContent = can;
    gizliEded = Math.floor(Math.random() * 11) + 10;
    komputerinEdedi.textContent = "?";
    checkBtn.disabled = false;
    restartBtn.style.display = "none";
});