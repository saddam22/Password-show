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
	togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
});


//Show/Hide Confirm Password
const confirmPassword = document.getElementById('confirmPassword');
const toggleConfirmedPassword = document.getElementById('toggleConfirmedPassword');
toggleConfirmedPassword.addEventListener('click', () => {
	const type = confirmPassword.type === 'password' ? 'text' : 'password';
	confirmPassword.type = type;
	toggleConfirmedPassword.textContent = type === 'password' ? '👁️' : '🙈';
});


//Form Switch
const formTitle = document.getElementById('formTitle');
const authForm = document.getElementById('authForm');
const confirmWrapper = document.getElementById('confirmWrapper');
const submitBtn = document.getElementById('submitBtn');
const switchBtn = document.getElementById('switchBtn');
const switchText = document.getElementById('switchText');

let isSignup = true;

switchBtn.addEventListener('click', () =>{
	isSignup = !isSignup;
	if(isSignup){
		formTitle.textContent = 'Sign Up';
		submitBtn.textContent = 'Sign Up';
		confirmWrapper.style.display = 'block';
		switchText.textContent = 'Already have a account?';
		switchBtn.textContent = 'Login';
	}else{
		formTitle.textContent = 'Login';
		submitBtn.textContent = 'Login';
		confirmWrapper.style.display = 'none';
		switchText.textContent = "Don't have an account?";
		switchBtn.textContent = 'Sign Up';
	}
	authForm.reset();
	password.type = 'password';
	confirmPassword.type = 'password';
	togglePassword.textContent = '👁️';
	toggleConfirmedPassword.textContent = '👁️';
});


// Auth + Dashboard Logic
const authContainer = document.getElementById('authContainer');
const dashboard = document.getElementById('dashboard');
const userEmailDisplay = document.getElementById('userEmail');
const logoutBtn = document.getElementById('logoutBtn');

authForm.addEventListener('submit', (e) =>{
	e.preventDefault();

	const emailVal = document.getElementById('email').value;
	const passVal = password.value;
	const confirmVal = confirmPassword.value;

if(isSignup){
	if(passVal !== confirmVal){
		alert("Passwords do not match!");
		return;
	}

	const users = JSON.parse(localStorage.getItem('users') || '[]');
	if(users.find(u => u.email === emailVal)){
		alert("Email already registered!");
		return;
	}
	users.push({email: emailVal, password:passVal});
	localStorage.setItem('users', JSON.stringify(users));
	alert("Account Created Successfully! Please Login.");
	switchBtn.click(); //Switch to Login
}else{
	const users = JSON.parse(localStorage.getItem('users') || '[]');
	const user = users.find(u => u.email === emailVal && u.password === passVal);
	if(user){
		
		// Show Dashboard
		authContainer.classList.add('hidden');
		dashboard.classList.remove('hidden');
		userEmailDisplay.textContent = `Logged in as: ${emailVal}`;
	}else{
		alert("Invalid email or password!");
	}
  }

authForm.reset();
password.type = 'password';
confirmPassword.type = 'password';
togglePassword.textContent = '👁️';
toggleConfirmedPassword.textContent = '👁️';	
});

//Logout
logoutBtn.addEventListener('click', () => {
	dashboard.classList.add('hidden');
	authContainer.classList.remove('hidden');
});
