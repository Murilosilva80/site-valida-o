// Validators utilitários para nome, senha e CPF
// validateName(nome) -> boolean
// validatePassword(senha) -> boolean
// validateCPF(cpf) -> boolean (inclui verificação dos dígitos)

function validateName(name) {
  return typeof name === 'string' && name.trim().length > 0;
}

function validatePassword(password) {
  if (typeof password !== 'string') return false;
  if (password.length < 8) return false;
  const hasLetter = /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(password);
  const hasDigit = /[0-9]/.test(password);
  return hasLetter && hasDigit;
}

function validateCPF(cpf) {
  if (!cpf) return false;
  // remove não numéricos
  const onlyNums = String(cpf).replace(/\D/g, '');
  if (!/^[0-9]{11}$/.test(onlyNums)) return false;
  // rejeita sequências repetidas
  if (/^(\d)\1{10}$/.test(onlyNums)) return false;

  const calcDigit = (nums, factor) => {
    let total = 0;
    for (let i = 0; i < nums.length; i++) {
      total += parseInt(nums.charAt(i), 10) * (factor - i);
    }
    const remainder = total % 11;
    return remainder < 2 ? 0 : 11 - remainder;
  };

  const base = onlyNums.substring(0, 9);
  const dv1 = calcDigit(base, 10);
  const dv2 = calcDigit(base + dv1, 11);
  return (dv1 === parseInt(onlyNums.charAt(9), 10)) && (dv2 === parseInt(onlyNums.charAt(10), 10));
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { validateName, validatePassword, validateCPF };
} else {
  window.validateName = validateName;
  window.validatePassword = validatePassword;
  window.validateCPF = validateCPF;
}