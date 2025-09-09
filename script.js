const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const fields = [
    { 
      id: "nome", 
      label: "Nome", 
      validador: nameIsValid 
    },
    { 
      id: "sobrenome", 
      label: "Sobrenome", 
      validador: nameIsValid 
    },
    { 
      id: "rg", 
      label: "RG", 
      validador: rgIsValid 
    },
    { 
      id: "cpf", 
      label: "CPF", 
      validador: cpfIsValid 
    },
    { 
      id: "email", 
      label: "Email", 
      validador: emailIsValid 
    },
    { 
      id: "telefone", 
      label: "Telefone", 
      validador: telefoneIsValid 
    },
    { 
      id: "cep", 
      label: "CEP", 
      validador: cepIsValid 
    },
    { 
      id: "endereco", 
      label: "Endereço", 
      validador: genericIsValid 
    },
    { id: "complemento", 
      label: "Complemento", 
      validador: genericIsValid 
    },
    { 
      id: "cidade", 
      label: "Cidade", 
      validador: nameIsValid
     },
    { 
      id: "curso",
      label: "Curso", 
      validador: genericIsValid 
    },
    { 
      id: "anocurso", 
      label: "Ano de Conclusão", 
      validador: dateIsValid 
    },
    { 
      id: "logradouro",
      label:"Logradouro",
      validador: selectIsValid

    },
    {
      id: "estado",
      label:"Estado",
      validador: selectIsValid
    }
  ];

  const iconeErro = '<i class="fa-solid fa-circle-exclamation"></i>';

  fields.forEach(function (field) {
    const input = document.getElementById(field.id);
    const inputValue = input.value.trim();
    const inputBox = input.closest(".input_box");
    const erroSpan = inputBox.querySelector(".erro");

    erroSpan.innerHTML = "";
    inputBox.classList.add("valid");
    inputBox.classList.remove("invalid");

    const fieldValidador = field.validador(inputValue);

    if (!fieldValidador.isValid) {
      erroSpan.innerHTML = `${iconeErro} ${fieldValidador.errorMensagem}`;
      inputBox.classList.add("invalid");
      inputBox.classList.remove("valid");
    }
  });

  const escolaridade = document.getElementsByName("escolaridade");
  const radioContainer = document.querySelector(".radio_container");
  const erroEscolaridade = radioContainer.querySelector(".erro");
  const selecionado = [...escolaridade].find((el) => el.checked);

  radioContainer.classList.remove("invalid", "valid");
  erroEscolaridade.innerHTML = "";

  if (!selecionado) {
    erroEscolaridade.innerHTML = `${iconeErro} Selecione o grau de instrução.`;
    radioContainer.classList.add("invalid");
  } else {
    radioContainer.classList.add("valid");
  }
  

});

function isEmpty(value) {
  return value === "";
}

function selectIsValid (value){ 
  const validador = {
    isValid: true,
    errorMensagem: null, 
  }
    if (isEmpty(value)) {
      validador.isValid = false;
      validador.errorMensagem = "Selecione uma das opções!";
      return validador;
    }
    if(value=="opselecione"){
      validador.isValid = false;
      validador.errorMensagem = "Selecione uma das opções!";
      return validador;
    }
    return validador;
  }

function nameIsValid(value) {
  const validador = {
    isValid: true,
    errorMensagem: null,
  };

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = "O Nome é obrigatório!";
    return validador;
  }

  const min = 3;
  if (value.length < min) {
    validador.isValid = false;
    validador.errorMensagem = `Deve conter ao menos ${min} caracteres.`;
    return validador;
  }

  const regex = /^[a-zA-Z\u00C0-\u00FF\s]+$/;
  if (!regex.test(value)) {
    validador.isValid = false;
    validador.errorMensagem = "Apenas letras são permitidas.";
  }

  return validador;
}

function emailIsValid(value) {
  const validador = { isValid: true, errorMensagem: null };

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = "O e-mail é obrigatório!";
    return validador;
  }

  const regex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
  if (!regex.test(value)) {
    validador.isValid = false;
    validador.errorMensagem = "Digite um e-mail válido!";
  }

  return validador;
}

function telefoneIsValid(value) {
  const validador = { isValid: true, errorMensagem: null };

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = "O telefone é obrigatório!";
    return validador;
  }

  const regex = /^\(?\d{2}\)?\s?\d{4,5}-\d{4}$/;
  if (!regex.test(value)) {
    validador.isValid = false;
    validador.errorMensagem = "Formato de telefone inválido!";
  }

  return validador;
}

function cpfIsValid(value) {
  const validador = { isValid: true, errorMensagem: null };

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = "O CPF é obrigatório!";
    return validador;
  }

  const regex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
  if (!regex.test(value)) {
    validador.isValid = false;
    validador.errorMensagem = "Formato de CPF inválido!";
  }

  return validador;
}

function rgIsValid(value) {
  const validador = { isValid: true, errorMensagem: null };

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = "O RG é obrigatório!";
    return validador;
  }

  const regex = /^\d{2}\.\d{3}\.\d{3}-[0-9Xx]$/;
  if (!regex.test(value)) {
    validador.isValid = false;
    validador.errorMensagem = "Formato de RG inválido!";
  }

  return validador;
}

function cepIsValid(value) {
  const validador = { isValid: true, errorMensagem: null };

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = "O CEP é obrigatório!";
    return validador;
  }

  const regex = /^\d{5}-?\d{3}$/;
  if (!regex.test(value)) {
    validador.isValid = false;
    validador.errorMensagem = "Formato de CEP inválido!";
  }

  return validador;
}

function genericIsValid(value) {
  const validador = { isValid: true, errorMensagem: null };

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = "Campo obrigatório!";
  }

  return validador;
}

function dateIsValid(value) {
  const validador = { isValid: true, errorMensagem: null };

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = "A data é obrigatória!";
    return validador;
  }

  const year = new Date(value).getFullYear();
  const currentYear = new Date().getFullYear();

  if (year < 1920 || year > currentYear) {
    validador.isValid = false;
    validador.errorMensagem = "Ano inválido!";
  }

  return validador;
}
