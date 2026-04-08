// --- Завдання 1: Зміна фону ---
    const colorForm = document.querySelector('#color-form');
    colorForm.addEventListener('change', (event) => {
      document.body.style.backgroundColor = event.target.value;
    });

    // --- Завдання 2.1: Ім'я ---
    const nameInput = document.querySelector('#name-input');
    const nameOutput = document.querySelector('#name-output');

    nameInput.addEventListener('input', (event) => {
      const value = event.target.value.trim();
      nameOutput.textContent = value === "" ? 'незнайомець' : value;
    });

    // --- Завдання 2.2: Валідація ---
    const valInput = document.querySelector('#validation-input');
    valInput.addEventListener('blur', () => {
      const requiredLength = Number(valInput.dataset.length);
      const currentLength = valInput.value.length;

      if (currentLength === requiredLength) {
        valInput.classList.add('valid');
        valInput.classList.remove('invalid');
      } else {
        valInput.classList.add('invalid');
        valInput.classList.remove('valid');
      }
    });

    // --- Завдання 3: Повзунок ---
    const fontSizeControl = document.querySelector('#font-size-control');
    const textSpan = document.querySelector('#text');

    fontSizeControl.addEventListener('input', (event) => {
      textSpan.style.fontSize = `${event.target.value}px`;
    });