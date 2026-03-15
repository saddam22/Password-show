// Dark / Light Mode Toggle
const toggleMode = document.getElementById('toggleMode');
toggleMode.addEventListener('click', () => {
	document.documentElement.classList.toggle('dark');
});


//Show/Hide Password
const password = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
togglePassword.addEventListener('click', () => {
	const type = password.type === 'password' ? 'text' : 'password';
	password.type = type;
	togglePassword.textContent = type ==== 'password' ? '👁️' : '🙈';
});


//Show/Hide Confirm Password
const confirmPassword = document.getElementById('confirmPassword');
const toggleConfirmedPassword = document.getElementById('toggleConfirmedPassword');
toggleConfirmedPassword.addEventListener('click', () => {
	const type = confirmPassword.type === 'password' ? 'text' : 'password';
	confirmPassword.type = type;
	toggleConfirmedPassword.textContent = type === 'password' ? '👁️' : '🙈';
});


//Simple Form Validation
const form = document.getElementById('signupForm');
form.addEventListener('submit', (e) =>{
	e.preventDefault();
	if(password.value !== confirmPassword.value){
		alert("Passwords do not match!");
		return;
	}
	alert("Account Created Successfully!");
	form.reset();
	password.type = 'password';
	confirmPassword.type = 'password';
	togglePassword.textContent = '👁️';
	toggleConfirmedPassword.textContent = '👁️';
});

