// App UI glue: conecta o form aos validators / CadastroUsuario
const form = document.getElementById('cadForm');
const nome = document.getElementById('nome');
const senha = document.getElementById('senha');
const cpf = document.getElementById('cpf');
const result = document.getElementById('result');
const senhaStrength = document.getElementById('senhaStrength');
const togglePw = document.getElementById('togglePw');
const resetBtn = document.getElementById('resetBtn');

const setError = (el, msg) => {
  const id = el.id + 'Error';
  const node = document.getElementById(id);
  if (node) node.textContent = msg || '';
  if (msg) el.classList.add('invalid'); else el.classList.remove('invalid');
};

function formatCPFInput(value) {
  const nums = String(value).replace(/\D/g, '').slice(0,11);
  let out = nums;
  if (nums.length > 3) out = nums.slice(0,3) + '.' + nums.slice(3);
  if (nums.length > 6) out = out.slice(0,7) + '.' + nums.slice(7);
  if (nums.length > 9) out = out.slice(0,11) + '-' + nums.slice(11);
  return out;
}

function setStrength(value) {
  // valor de 0 a 100
  const bar = senhaStrength.querySelector('i') || document.createElement('i');
  if (!senhaStrength.contains(bar)) senhaStrength.appendChild(bar);
  bar.style.width = Math.min(100, Math.max(0, value)) + '%';
  if (value < 40) { bar.style.filter = 'hue-rotate(0deg)'; }
  else if (value < 70) { bar.style.filter = 'hue-rotate(40deg)'; }
  else { bar.style.filter = 'hue-rotate(120deg)'; }
}

cpf.addEventListener('input', (e) => {
  const pos = cpf.selectionStart;
  cpf.value = formatCPFInput(cpf.value);
  try { cpf.setSelectionRange(pos, pos); } catch (err) {}
  // valida em tempo real
  setError(cpf, validateCPF(cpf.value) ? '' : 'CPF inválido');
});

senha.addEventListener('input', () => {
  // força mínima + composição
  const val = senha.value || '';
  let score = 0;
  if (val.length >= 8) score += 40;
  if (/[A-Z]/.test(val)) score += 15;
  if (/[a-z]/.test(val)) score += 15;
  if (/[0-9]/.test(val)) score += 20;
  if (/[^A-Za-z0-9]/.test(val)) score += 10;
  setStrength(score);
  setError(senha, validatePassword(val) ? '' : 'Senha inválida (mín 8, letra e número)');
});

nome.addEventListener('input', () => {
  setError(nome, validateName(nome.value) ? '' : 'Nome obrigatório');
});

togglePw.addEventListener('click', () => {
  if (senha.type === 'password') { senha.type = 'text'; togglePw.textContent = 'Ocultar'; }
  else { senha.type = 'password'; togglePw.textContent = 'Mostrar'; }
});

resetBtn.addEventListener('click', () => {
  form.reset();
  setError(nome, ''); setError(senha, ''); setError(cpf, '');
  setStrength(0);
  result.classList.add('hidden');
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  // limpa mensagens
  setError(nome, ''); setError(senha, ''); setError(cpf, ''); result.classList.add('hidden');

  const usuario = new CadastroUsuario(nome.value, senha.value, cpf.value);
  const res = usuario.validarTudo();

  if (!res.nome) setError(nome, 'Informe um nome válido');
  if (!res.senha) setError(senha, 'Senha inválida (mín 8, letra e número)');
  if (!res.cpf) setError(cpf, 'CPF inválido');

  if (res.valido) {
    result.classList.remove('hidden');
    result.textContent = 'Cadastro válido — pronto para enviar.';
    form.reset();
    setStrength(0);
  } else {
    result.classList.remove('hidden');
    result.textContent = 'Corrija os erros acima.';
  }
});