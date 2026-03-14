const togglePassword = document.getElementById('togglePassword');
const password = document.getElementById('password');

togglePassword.addEventListener('click', () => {
	const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
	password.setAttribute('type', type);

	//Optional: Change eye icon
	togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
});