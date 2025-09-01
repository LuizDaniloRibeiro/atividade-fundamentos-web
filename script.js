// Script aprimorado de interação com o formulário
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const submitBtn = form.querySelector("button[type='submit']");

  // Cria um container para mensagens
  const messageBox = document.createElement("div");
  messageBox.id = "form-message";
  messageBox.style.position = "fixed";
  messageBox.style.top = "20px";
  messageBox.style.right = "20px";
  messageBox.style.padding = "12px 18px";
  messageBox.style.borderRadius = "8px";
  messageBox.style.fontSize = "14px";
  messageBox.style.fontWeight = "500";
  messageBox.style.color = "#fff";
  messageBox.style.display = "none";
  messageBox.style.zIndex = "9999";
  document.body.appendChild(messageBox);

  function showMessage(text, type = "success") {
    messageBox.textContent = text;
    messageBox.style.background = type === "success" ? "#28a745" : "#dc3545";
    messageBox.style.display = "block";
    messageBox.style.opacity = "0";
    messageBox.style.transition = "opacity 0.5s ease";

    setTimeout(() => {
      messageBox.style.opacity = "1";
    }, 50);

    setTimeout(() => {
      messageBox.style.opacity = "0";
      setTimeout(() => {
        messageBox.style.display = "none";
      }, 500);
    }, 3000);
  }

  // Validação simples
  function validateForm() {
    const inputs = form.querySelectorAll("input[required], textarea[required]");
    for (let input of inputs) {
      if (!input.value.trim()) {
        input.classList.add("input-error");
        return false;
      }
      input.classList.remove("input-error");

      if (input.type === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value)) {
          showMessage("Digite um e-mail válido.", "error");
          return false;
        }
      }
    }
    return true;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validateForm()) {
      showMessage("Preencha todos os campos corretamente!", "error");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando...";

    // Simula envio (poderia integrar com backend via fetch)
    setTimeout(() => {
      showMessage("Mensagem enviada com sucesso!", "success");
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = "Enviar";
    }, 2000);
  });
});
