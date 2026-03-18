// Elementos principais
const overlay = document.querySelector('.overlay');
const btnFechar = document.querySelector('.fechar');
const checkbox = document.getElementById('passos');
const areaPassos = document.querySelector('.passos');
const btnCancelar = document.querySelector('.cancelar');
const btnSalvar = document.querySelector('.salvar');
const btnUrgente = document.querySelector('.urgente');
const btnModerado = document.querySelector('.moderado');
const btnEsperar = document.querySelector('.esperar');
const inputTitulo = document.querySelector('input[type="text"]:first-of-type');

let prioridadeSelecionada = '';

// Botão fechar
btnFechar.addEventListener('click', () => {
  overlay.style.display = 'none';
});

// Checkbox para mostrar/ocultar passos
checkbox.addEventListener('change', () => {
  if (checkbox.checked) {
    areaPassos.style.display = 'block';
  } else {
    areaPassos.style.display = 'none';
  }
});

// Botões de prioridade
btnUrgente.addEventListener('click', () => {
  marcarPrioridade(btnUrgente, 'Urgente');
});

btnModerado.addEventListener('click', () => {
  marcarPrioridade(btnModerado, 'Moderado');
});

btnEsperar.addEventListener('click', () => {
  marcarPrioridade(btnEsperar, 'Pode esperar');
});

function marcarPrioridade(btn, prioridade) {
  document.querySelectorAll('.prioridades button').forEach(b => {
    b.style.background = '';
    b.style.color = '';
  });
  btn.style.background = '#333';
  btn.style.color = 'white';
  prioridadeSelecionada = prioridade;
}

// Botão Cancelar
btnCancelar.addEventListener('click', () => {
  overlay.style.display = 'none';
});

// Botão Salvar
btnSalvar.addEventListener('click', () => {
  const titulo = inputTitulo.value.trim();
  
  if (titulo === '') {
    alert('Por favor, digite um título para a tarefa!');
    return;
  }

  if (prioridadeSelecionada === '') {
    alert('Por favor, selecione uma prioridade!');
    return;
  }

  // Coletar dados da tarefa
  const tarefa = {
    id: Date.now(),
    titulo: titulo,
    temPassos: checkbox.checked,
    passos: [],
    prioridade: prioridadeSelecionada,
    dataCriacao: new Date().toLocaleString('pt-BR')
  };

  // Se tem passos, coletar todos
  if (checkbox.checked) {
    const inputsPassos = areaPassos.querySelectorAll('input');
    inputsPassos.forEach(input => {
      if (input.value.trim() !== '') {
        tarefa.passos.push(input.value.trim());
      }
    });
  }

  // Salvar no localStorage
  let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
  tarefas.push(tarefa);
  localStorage.setItem('tarefas', JSON.stringify(tarefas));

  console.log('Tarefa salva:', tarefa);
  alert(`✓ Tarefa "${titulo}" salva com sucesso!\nPrioridade: ${prioridadeSelecionada}`);

  // Limpar formulário
  inputTitulo.value = '';
  checkbox.checked = false;
  areaPassos.style.display = 'none';
  areaPassos.innerHTML = `
    <div class="passo">
      <span>+</span>
      <input type="text" placeholder="Novo passo...">
      <button class="play">▶</button>
    </div>
    <div class="passo">
      <span>+</span>
      <input type="text" placeholder="Novo passo...">
      <button class="play">▶</button>
    </div>
  `;
  prioridadeSelecionada = '';
  document.querySelectorAll('.prioridades button').forEach(b => {
    b.style.background = '';
    b.style.color = '';
  });

  // Fechar modal
  overlay.style.display = 'none';
});

// Delegação para botões + (adicionar passos) e play (executar passos)
areaPassos.addEventListener('click', (e) => {
  // Botão +
  if (e.target.tagName === 'SPAN') {
    const novoPasso = document.createElement('div');
    novoPasso.className = 'passo';
    novoPasso.innerHTML = `
      <span>+</span>
      <input type="text" placeholder="Novo passo...">
      <button class="play">▶</button>
    `;
    areaPassos.appendChild(novoPasso);
  }
  
  // Botão play
  if (e.target.classList.contains('play')) {
    const inputPasso = e.target.parentElement.querySelector('input');
    console.log('Executando passo:', inputPasso.value);
  }
});
