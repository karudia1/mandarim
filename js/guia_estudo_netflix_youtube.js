const checkboxes = document.querySelectorAll('#checklist input[type="checkbox"]');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const quickNotes = document.getElementById('quickNotes');
const saveStatus = document.getElementById('saveStatus');
const clearNotes = document.getElementById('clearNotes');

function updateProgress() {
  const total = checkboxes.length;
  const checked = Array.from(checkboxes).filter((cb) => cb.checked).length;
  const pct = Math.round((checked / total) * 100);
  progressBar.style.width = pct + '%';
  progressText.textContent = `${checked} de ${total} itens concluídos (${pct}%)`;
}

checkboxes.forEach((cb) => cb.addEventListener('change', updateProgress));
updateProgress();

const STORAGE_KEY = 'lr_chinese_quick_notes_v1';
quickNotes.value = localStorage.getItem(STORAGE_KEY) || '';
if (quickNotes.value) {
  saveStatus.textContent = 'Notas recuperadas do navegador';
}

quickNotes.addEventListener('input', () => {
  localStorage.setItem(STORAGE_KEY, quickNotes.value);
  saveStatus.textContent = 'Salvo automaticamente';
});

clearNotes.addEventListener('click', () => {
  quickNotes.value = '';
  localStorage.removeItem(STORAGE_KEY);
  saveStatus.textContent = 'Notas limpas';
});