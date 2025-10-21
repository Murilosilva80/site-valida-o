// Classe CadastroUsuario que usa validators.js quando disponível
class CadastroUsuario {
  constructor(nome, senha, cpf) {
    this.nome = nome ? String(nome).trim() : '';
    this.senha = senha ? String(senha) : '';
    this.cpf = cpf ? String(cpf).replace(/\D/g, '') : '';
  }

  // valida o nome (usa validateName se disponível)
  validarNome() {
    if (typeof validateName === 'function') return validateName(this.nome);
    return this.nome.length > 0;
  }

  // valida a senha (usa validatePassword se disponível)
  validarSenha() {
    if (typeof validatePassword === 'function') return validatePassword(this.senha);
    if (!this.senha || this.senha.length < 8) return false;
    const hasLetter = /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(this.senha);
    const hasNumber = /[0-9]/.test(this.senha);
    return hasLetter && hasNumber;
  }

  // valida CPF (usa validateCPF se disponível)
  validarCPF() {
    if (typeof validateCPF === 'function') return validateCPF(this.cpf);
    return /^[0-9]{11}$/.test(this.cpf);
  }

  validarTudo() {
    const nome = this.validarNome();
    const senha = this.validarSenha();
    const cpf = this.validarCPF();
    return { nome, senha, cpf, valido: nome && senha && cpf };
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CadastroUsuario;
} else {
  window.CadastroUsuario = CadastroUsuario;
}