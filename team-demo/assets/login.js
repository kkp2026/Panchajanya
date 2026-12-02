'use strict';

(function () {
  const form = document.getElementById('loginForm');
  const errorBox = document.getElementById('loginError');
  const button = document.getElementById('loginBtn');
  const password = document.getElementById('password');
  const toggle = document.getElementById('pwToggle');
  let csrf = document.querySelector('meta[name="csrf"]').content;

  toggle.addEventListener('click', () => {
    const show = password.type === 'password';
    password.type = show ? 'text' : 'password';
    toggle.textContent = show ? 'Hide' : 'Show';
    toggle.setAttribute('aria-pressed', String(show));
    toggle.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  });

  function fail(message) {
    errorBox.textContent = message;
    errorBox.hidden = false;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    errorBox.hidden = true;
    const username = form.username.value.trim();
    if (!username || !password.value) return fail('Enter your username and password.');

    button.disabled = true;
    button.textContent = 'Signing in…';
    try {
      const response = await fetch('api/login.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf },
        credentials: 'same-origin',
        body: JSON.stringify({ username, password: password.value }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.ok) {
        window.location.replace('dashboard.html');
        return;
      }
      if (data.code === 'csrf') window.location.reload();
      fail(data.error || 'Sign in failed. Please try again.');
    } catch (error) {
      fail('Could not reach the server. Check your connection and try again.');
    } finally {
      button.disabled = false;
      button.textContent = 'Sign in';
      password.value = '';
    }
  });
})();
