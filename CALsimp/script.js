let display = document.getElementById('display');

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = 'Error';
  }
}
// Add to history list
function addToHistory(entry) {
  const li = document.createElement('li');
  li.textContent = entry;
  historyList.prepend(li);

  if (historyList.children.length > 8) {
    historyList.removeChild(historyList.lastChild);
  }
}

// Calculate and add to history
function calculate() {
  try {
    let result = eval(display.value);
    if (result !== undefined) {
      addToHistory(display.value + ' = ' + result);
      display.value = result;
    }
  } catch {
    display.value = 'Error';
  }
}

// Add to history list
function addToHistory(entry) {
  const li = document.createElement('li');
  li.textContent = entry;
  historyList.prepend(li);

  if (historyList.children.length > 8) {
    historyList.removeChild(historyList.lastChild);
  }
}

// Toggle dark/light mode
function toggleMode() {
  document.body.classList.toggle('dark-mode');
  isDark = !isDark;
  document.getElementById('modeToggle').textContent = isDark ? '☀️' : '🌙';
}