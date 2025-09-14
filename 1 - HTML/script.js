const elemBotaoLight = document.querySelector(".botao-light");
const elemBotaoDark = document.querySelector(".botao-dark");
const elemInformacoes = document.querySelector(".informacoes");
const elemBotaoInformacoes = document.querySelector(".botao-informacoes");

elemBotaoInformacoes.addEventListener("click", function () {
  elemInformacoes.classList.toggle("visivel");

  console.log(elemInformacoes.classList.contains("visivel"));

  if (elemInformacoes.classList.contains("visivel")) {
    elemBotaoInformacoes.textContent = "Ocultar informações";
  } else {
    elemBotaoInformacoes.textContent = "Exibir informações";
  }
});

elemBotaoLight.addEventListener("click", function () {
  document.body.classList.add("light");
});

elemBotaoDark.addEventListener("click", function () {
  document.body.classList.remove("light");
});
