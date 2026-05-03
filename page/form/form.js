document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("meuForm");
  const input = document.getElementById("name");
  const msg = document.getElementById("msg");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (input.value.length < 3) {
      input.classList.add("erro");
      input.classList.remove("sucesso");
      msg.textContent = "Nome com mínimo de 3 caracteres";
      msg.style.color = "red";
    } else {
      input.classList.remove("erro");
      input.classList.add("sucesso");
      msg.textContent = "Tudo certo!";
      msg.style.color = "green";

      setTimeout(() => {
        form.reset();
        input.classList.remove("erro", "sucesso");
      }, 1000);
    }
  });
  console.log("Formulário com dados enviados para uso");
});

window.addEventListener('load', function () {
  document.body.classList.add('loaded');
});

const dropdown = document.getElementById("dropdown");
const btn = document.getElementById("dropdownBtn");
const list = document.getElementById("dropdownList");
const options = document.querySelectorAll(".option");
const selected = document.getElementById("selected");
const input = document.getElementById("servico");


btn.addEventListener("click", () => {
  dropdown.classList.toggle("active");
});

options.forEach(option => {
  option.addEventListener("click", () => {
    const value = option.textContent;

    selected.textContent = value;
    input.value = value;

    dropdown.classList.remove("active");
  });
});

document.addEventListener("click", (e) => {
  if (!dropdown.contains(e.target)) {
    dropdown.classList.remove("active");
  }
});