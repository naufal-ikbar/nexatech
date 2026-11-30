export default function registerUser() {
  const registerForm = document.getElementById('register-form');

  registerForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    try {
      const response = await fetch('api/register.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password,
        }),
      });

      const result = await response.json();

      alert(result.message);

      if (result.success) {
        showPage('login');
      }
    } catch (error) {
      alert('Terjadi kesalahan pada server');
      console.error(error);
    }
  });
}
