const form = document.getElementById("formulario-inscricao");

// input de validacao obrigatoria 
const nascimentoInput = document.getElementById("nascimento");
const cpfInput = document.getElementById("cpf");
const emailInput = document.getElementById("email");
const telefoneInput = document.getElementById("telefone");

// elementos de erro
const erroNascimento = document.getElementById("erro-nascimento");
const erroCpf = document.getElementById("erro-cpf");
const erroEmail = document.getElementById("erro-email");
const erroTelefone = document.getElementById("erro-telefone");

// função para exibir mensagem de erro, para não ter que repetir o mesmo codigo
function definirErro(input, elementoErro, mensagem) {
  if(mensagem) {
    elementoErro.textContent = mensagem;
    input.classList.add("input-erro");
    return false;
  }else{
    elementoErro.textContent = "";
    input.classList.remove("input-erro");
    return true;
  }
}

function validarTelefone() {
  const valor = telefoneInput.value.trim();

  if (/[a-zA-Z]/.test(valor)) {
    return definirErro(telefoneInput, erroTelefone, "Insira um número de telefone válido (não pode conter letras)");
  }

  const apenasNumeros = valor.replace(/\D/g, "");

  if (apenasNumeros.length !== 10 && apenasNumeros.length !== 11) {
    return definirErro(telefoneInput, erroTelefone, "Insira um número de telefone válido");
  }

  return definirErro(telefoneInput, erroTelefone, "");
}

function validarEmail() {
  const email = emailInput.value.trim();
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!regexEmail.test(email)) {
    return definirErro(
      emailInput,
      erroEmail,
      "Insira um e-mail válido (exemplo: nome@email.com)"
    );
  }

  return definirErro(emailInput, erroEmail, "");
}

function validarCPF() {
  const cpf = cpfInput.value.replace(/\D/g, "");

  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
    return definirErro(cpfInput, erroCpf, "Insira um CPF válido");
  }

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += Number(cpf[i]) * (10 - i);
  }

  let resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;
  if (resto !== Number(cpf[9])) {
    return definirErro(cpfInput, erroCpf, "Insira um CPF válido");
  }

  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += Number(cpf[i]) * (11 - i);
  }
  resto = (soma * 10) % 11;

  if (resto === 10) resto = 0;
  if (resto !== Number(cpf[10])) {
    return definirErro(cpfInput, erroCpf, "Insira um CPF válido");
  }

  return definirErro(cpfInput, erroCpf, "");
}

function validarNascimento() {
  const valor = nascimentoInput.value.trim();

  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(valor)) {
    return definirErro(nascimentoInput, erroNascimento, "Insira uma data de nascimento válida (DD/MM/AAAA)");
  }

  const [diaStr, mesStr, anoStr] = valor.split("/");
  const dia = Number(diaStr);
  const mes = Number(mesStr);
  const ano = Number(anoStr);

 
  const dataInformada = new Date(ano, mes - 1, dia);
  const dataExiste =
    dataInformada.getFullYear() === ano &&
    dataInformada.getMonth() === mes - 1 &&
    dataInformada.getDate() === dia;

  if (!dataExiste || ano < 1900) {
    return definirErro(nascimentoInput, erroNascimento, "Insira uma data de nascimento existente");
  }

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  dataInformada.setHours(0, 0, 0, 0);

  if (dataInformada > hoje) {
    return definirErro(nascimentoInput, erroNascimento, "A data de nascimento não pode ser no futuro");
  }
  return definirErro(nascimentoInput, erroNascimento, "");
}

// Valida assim que a pessoa termina de digitar e sai do campo (evento blur)
telefoneInput.addEventListener("blur", validarTelefone);
emailInput.addEventListener("blur", validarEmail);
cpfInput.addEventListener("blur", validarCPF);
nascimentoInput.addEventListener("blur", validarNascimento);


form.addEventListener("submit", function (event) {
  event.preventDefault();

  const telefoneValido = validarTelefone();
  const emailValido = validarEmail();
  const cpfValido = validarCPF();
  const nascimentoValido = validarNascimento();

  if (telefoneValido && emailValido && cpfValido && nascimentoValido) {
    console.log("Formulário validado com sucesso!");
  }
});


form.addEventListener("reset", function () {
  definirErro(telefoneInput, erroTelefone, "");
  definirErro(emailInput, erroEmail, "");
  definirErro(cpfInput, erroCpf, "");
  definirErro(nascimentoInput, erroNascimento, "");
});


function aplicarMascaraNascimento(event) {
  let numeros = event.target.value.replace(/\D/g, "").slice(0, 8);

  if (numeros.length > 4) {
    numeros = `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4)}`;
  } else if (numeros.length > 2) {
    numeros = `${numeros.slice(0, 2)}/${numeros.slice(2)}`;
  }

  event.target.value = numeros;
}

function aplicarMascaraCPF(event) {
  let numeros = event.target.value.replace(/\D/g, "").slice(0, 11);

  if (numeros.length > 9) {
    numeros = `${numeros.slice(0, 3)}.${numeros.slice(3, 6)}.${numeros.slice(6, 9)}-${numeros.slice(9)}`;
  } else if (numeros.length > 6) {
    numeros = `${numeros.slice(0, 3)}.${numeros.slice(3, 6)}.${numeros.slice(6)}`;
  } else if (numeros.length > 3) {
    numeros = `${numeros.slice(0, 3)}.${numeros.slice(3)}`;
  }

  event.target.value = numeros;
}


function aplicarMascaraTelefone(event) {
  let numeros = event.target.value.replace(/\D/g, "").slice(0, 11);

  if (numeros.length > 6) {
    
    if (numeros.length > 10) {
      numeros = `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
    } else {
      numeros = `(${numeros.slice(0, 2)}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`;
    }
  } else if (numeros.length > 2) {
    numeros = `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
  } else if (numeros.length > 0) {
    numeros = `(${numeros}`;
  }

  event.target.value = numeros;
}

nascimentoInput.addEventListener("input", aplicarMascaraNascimento);
cpfInput.addEventListener("input", aplicarMascaraCPF);
telefoneInput.addEventListener("input", aplicarMascaraTelefone);
