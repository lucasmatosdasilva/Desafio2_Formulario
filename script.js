const form = document.querySelector("#registrationForm");
const formStatus = document.querySelector("#formStatus");

const fields = {
    fullName: {
        input: document.querySelector("#fullName"),
        error: document.querySelector("#fullNameError")
    },
    birthDate: {
        input: document.querySelector("#birthDate"),
        error: document.querySelector("#birthDateError")
    },
    gender: {
        input: document.querySelector("#gender"),
        error: document.querySelector("#genderError")
    },
    cpf: {
        input: document.querySelector("#cpf"),
        error: document.querySelector("#cpfError")
    },
    phone: {
        input: document.querySelector("#phone"),
        error: document.querySelector("#phoneError")
    },
    email: {
        input: document.querySelector("#email"),
        error: document.querySelector("#emailError")
    }
};

const terms = document.querySelector("#terms");
const termsError = document.querySelector("#termsError");
const touchedFields = new Set();

function onlyNumbers(value) {
    return value.replace(/\D/g, "");
}

function formatCpf(value) {
    const numbers = onlyNumbers(value).slice(0, 11);

    return numbers
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function formatPhone(value) {
    const numbers = onlyNumbers(value).slice(0, 11);

    if (numbers.length <= 2) {
        return numbers ? `(${numbers}` : "";
    }

    const ddd = numbers.slice(0, 2);
    const subscriber = numbers.slice(2);

    if (subscriber.length <= 4) {
        return `(${ddd}) ${subscriber}`;
    }

    if (numbers.length <= 10) {
        return `(${ddd}) ${subscriber.slice(0, 4)}-${subscriber.slice(4)}`;
    }

    return `(${ddd}) ${subscriber.slice(0, 5)}-${subscriber.slice(5)}`;
}

function validateFullName(value) {
    const name = value.trim().replace(/\s+/g, " ");
    const namePattern = /^[\p{L}][\p{L}\s'-]*$/u;
    const parts = name.split(" ").filter(Boolean);

    if (!name) {
        return "Informe seu nome completo.";
    }

    if (parts.length < 2 || !namePattern.test(name)) {
        return "Digite nome e sobrenome, utilizando apenas letras.";
    }

    return "";
}

function isValidDate(value) {
    if (!value) return false;

    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return false;

    const [year, month, day] = value.split("-").map(Number);

    return date.getFullYear() === year
        && date.getMonth() === month - 1
        && date.getDate() === day;
}

function validateBirthDate(value) {
    if (!value) {
        return "Informe sua data de nascimento.";
    }

    if (!isValidDate(value)) {
        return "Informe uma data válida.";
    }

    const selectedDate = new Date(`${value}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate > today) {
        return "A data de nascimento não pode ser futura.";
    }

    return "";
}

function validateGender(value) {
    return value ? "" : "Selecione uma opção.";
}

function validateCpf(value) {
    const cpf = onlyNumbers(value);

    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
        return "Informe um CPF válido.";
    }

    let sum = 0;

    for (let index = 0; index < 9; index++) {
        sum += Number(cpf[index]) * (10 - index);
    }

    let firstDigit = (sum * 10) % 11;
    firstDigit = firstDigit === 10 ? 0 : firstDigit;

    if (firstDigit !== Number(cpf[9])) {
        return "Informe um CPF válido.";
    }

    sum = 0;

    for (let index = 0; index < 10; index++) {
        sum += Number(cpf[index]) * (11 - index);
    }

    let secondDigit = (sum * 10) % 11;
    secondDigit = secondDigit === 10 ? 0 : secondDigit;

    if (secondDigit !== Number(cpf[10])) {
        return "Informe um CPF válido.";
    }

    return "";
}

function validatePhone(value) {
    const phone = onlyNumbers(value);

    if (phone.length !== 10 && phone.length !== 11) {
        return "Informe um telefone com DDD (10 ou 11 números).";
    }

    const ddd = Number(phone.slice(0, 2));
    const validAreaCodes = new Set([
        11, 12, 13, 14, 15, 16, 17, 18, 19,
        21, 22, 24, 27, 28,
        31, 32, 33, 34, 35, 37, 38,
        41, 42, 43, 44, 45, 46, 47, 48, 49,
        51, 53, 54, 55,
        61, 62, 63, 64, 65, 66, 67, 68, 69,
        71, 73, 74, 75, 77, 79,
        81, 82, 83, 84, 85, 86, 87, 88, 89,
        91, 92, 93, 94, 95, 96, 97, 98, 99
    ]);

    if (!validAreaCodes.has(ddd)) {
        return "Informe um DDD válido.";
    }

    const subscriber = phone.slice(2);

    if (/^(\d)\1+$/.test(subscriber)) {
        return "Informe um número de telefone válido.";
    }

    if (subscriber.length === 9 && subscriber[0] !== "9") {
        return "Confira o número do celular informado.";
    }

    return "";
}

function validateEmail(value) {
    const email = value.trim();
    const emailPattern = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)+$/;

    if (!email) {
        return "Informe seu e-mail.";
    }

    if (email.length > 254 || !emailPattern.test(email)) {
        return "Informe um endereço de e-mail válido.";
    }

    return "";
}

const validators = {
    fullName: validateFullName,
    birthDate: validateBirthDate,
    gender: validateGender,
    cpf: validateCpf,
    phone: validatePhone,
    email: validateEmail
};

function validateField(fieldName) {
    const field = fields[fieldName];
    const message = validators[fieldName](field.input.value);
    const hasError = Boolean(message);

    field.error.textContent = message;
    field.input.classList.toggle("is-invalid", hasError);
    field.input.classList.toggle("is-valid", !hasError && field.input.value.trim() !== "");
    field.input.setAttribute("aria-invalid", String(hasError));

    return !hasError;
}

function validateTerms() {
    const hasError = !terms.checked;
    termsError.textContent = hasError ? "É necessário aceitar os termos para continuar." : "";
    terms.setAttribute("aria-invalid", String(hasError));
    return !hasError;
}

Object.entries(fields).forEach(([fieldName, field]) => {
    field.input.addEventListener("blur", () => {
        touchedFields.add(fieldName);
        validateField(fieldName);
    });

    field.input.addEventListener("input", () => {
        if (fieldName === "cpf") {
            field.input.value = formatCpf(field.input.value);
        }

        if (fieldName === "phone") {
            field.input.value = formatPhone(field.input.value);
        }

        if (touchedFields.has(fieldName)) {
            validateField(fieldName);
        }

        formStatus.textContent = "";
        formStatus.className = "form-status";
    });

    field.input.addEventListener("change", () => {
        if (touchedFields.has(fieldName)) {
            validateField(fieldName);
        }
    });
});

terms.addEventListener("change", () => {
    validateTerms();
    formStatus.textContent = "";
    formStatus.className = "form-status";
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    Object.keys(fields).forEach((fieldName) => touchedFields.add(fieldName));

    const fieldResults = Object.keys(fields).map(validateField);
    const termsIsValid = validateTerms();
    const isFormValid = fieldResults.every(Boolean) && termsIsValid;

    if (!isFormValid) {
        formStatus.textContent = "Revise os campos destacados antes de continuar.";
        formStatus.className = "form-status error";

        const firstInvalidField = Object.values(fields).find((field) =>
            field.input.classList.contains("is-invalid")
        );

        if (firstInvalidField) {
            firstInvalidField.input.focus();
        } else {
            terms.focus();
        }

        return;
    }

    formStatus.textContent = "Tudo certo! Os dados foram validados com sucesso. Este formulário é demonstrativo e não envia informações para um servidor.";
    formStatus.className = "form-status success";
});

form.addEventListener("reset", () => {
    window.setTimeout(() => {
        touchedFields.clear();

        Object.values(fields).forEach((field) => {
            field.error.textContent = "";
            field.input.classList.remove("is-invalid", "is-valid");
            field.input.setAttribute("aria-invalid", "false");
        });

        termsError.textContent = "";
        terms.setAttribute("aria-invalid", "false");
        formStatus.textContent = "";
        formStatus.className = "form-status";
    }, 0);
});
