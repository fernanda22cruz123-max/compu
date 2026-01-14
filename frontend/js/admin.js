document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const pass = document.getElementById('password');
  const toggle = document.querySelector('.toggle-pass');
  const errorEl = document.getElementById('error');
  const forgotLink = document.getElementById('forgotLink');
  const createLink = document.getElementById('createLink');

  // Toggle show/hide password
  toggle?.addEventListener('click', () => {
    if (!pass) return;
    if (pass.type === 'password') {
      pass.type = 'text';
      toggle.textContent = '';
      toggle.setAttribute('aria-label', 'Ocultar contraseña');
    } else {
      pass.type = 'password';
      toggle.textContent = '';
      toggle.setAttribute('aria-label', 'Mostrar contraseña');
    }
  }); 

  // Envío del formulario (demo)
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorEl.textContent = '';

    const user = document.getElementById('username').value.trim();
    const pwd = pass ? pass.value.trim() : '';

    if (!user || !pwd) {
      errorEl.textContent = 'Por favor completa ambos campos.';
      return;
    }

    // Credenciales demo futura contaceña CompuPlay@48$rP o Cplay#72!
    
    if (user === 'admin' && pwd === 'admin123') {
      window.location.href = 'adminpanel.html';
    } else {
      errorEl.textContent = 'Usuario o contraseña incorrectos.';
    }
  });

  
});