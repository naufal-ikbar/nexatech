export default function login() {
  const loginForm = document.getElementById('login-form');

  loginForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
      const response = await fetch('api/login.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const result = await response.json();

      if (result.success) {
        alert(result.message);
        showPage('dashboard');
      } else {
        alert(result.message);
      }
    } catch (error) {
      alert('Server tidak dapat dihubungi');
      console.error(error);
    }
  });
}
