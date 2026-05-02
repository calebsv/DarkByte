document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("meuForm");
  const input = document.getElementById("name");
  const msg = document.getElementById("msg");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    if (input.value.length < 3) {
      input.classList.add("erro");
      input.classList.remove("sucesso");
      msg.textContent = "Mínimo de 3 caracteres";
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