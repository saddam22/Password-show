//Toast
const toast = document.getElementById('toast');
function showToast(msg, color='bg-gray-800'){
	toast.textContent = msg;
	toast.className = `${color} text-white shadow-lg p-4 rounded-lg`;
	toast.style.display = 'block';
	setTimeout(() =>{
		toast.style.display = 'none';
	}, 3000);
}


// Dark / Light Mode Toggle
const toggleMode = document.getElementById('toggleMode');
if (localStorage.getItem('theme') === 'dark') document.documentElement.classList.add('dark');
toggleMode.addEventListener('click', () => {
	document.documentElement.classList.toggle('dark');
	localStorage.setItem('theme', document.documentElement.classList.contains('dark')?'dark':'light');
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
const nameWrapper = document.getElementById('nameWrapper');

let isSignup = true;

switchBtn.addEventListener('click', () =>{
	isSignup = !isSignup;
	if(isSignup){
		formTitle.textContent = 'Sign Up';
		submitBtn.textContent = 'Sign Up';
		confirmWrapper.style.display = 'block';
		nameWrapper.style.display = 'block';
		confirmPassword.setAttribute('required', true);  
		document.getElementById('name').setAttribute('required', true);
		switchText.textContent = 'Already have a account?';
		switchBtn.textContent = 'Login';
	}else{
		formTitle.textContent = 'Login';
		submitBtn.textContent = 'Login';
		confirmWrapper.style.display = 'none';
		nameWrapper.style.display = 'none';
		confirmPassword.removeAttribute('required');
		document.getElementById('name').removeAttribute('required');
		switchText.textContent = "Don't have an account?";
		switchBtn.textContent = 'Sign Up';
	}
	authForm.reset();
	password.type = 'password';
	confirmPassword.type = 'password';
	togglePassword.textContent = '👁️';
	toggleConfirmedPassword.textContent = '👁️';
});


// Dashboard Elements
const authContainer = document.getElementById('authContainer');
const dashboard = document.getElementById('dashboard');
const userNameDisplay = document.getElementById('userName');
const userEmailDisplay = document.getElementById('userEmailDisplay');
const userAvatar = document.getElementById('userAvatar');
const avatarInput = document.getElementById('avatarInput');
const logoutBtn = document.getElementById('logoutBtn');
const deleteBtn = document.getElementById('deleteBtn');

//Auth Logic
let currentUser = null;

authForm.addEventListener('submit', (e) =>{
	e.preventDefault();

	const emailVal = document.getElementById('email').value;
	const passVal = password.value;
	const confirmVal = confirmPassword.value;
	const nameVal = document.getElementById('name').value;
	const users = JSON.parse(localStorage.getItem('users') || '[]');


	if(isSignup){
		if(passVal !== confirmVal){
			showToast("Passwords do not match!", 'bg-red-500');
			return;
		}
		if(users.find(u => u.email === emailVal)){
			showToast("Email already registered!", 'bg-red-500');
			return;
		}
		users.push({name: nameVal, email: emailVal, password: passVal, avatar: ""});
		localStorage.setItem('users', JSON.stringify(users));
		showToast("Account Created! Please Login.", 'bg-green-500');
		switchBtn.click();
	}else{
		const user = users.find(u => u.email === emailVal && u.password === passVal);
		if(user){
			currentUser  = user;
			showDashboard();
			showToast("Login Successfull!", 'bg-green-500');
		}else{
			showToast("invalid email or password!", 'bg-red-500');
		}
	}

	authForm.reset();
	password.type = 'password';
	confirmPassword.type = 'password';
	togglePassword.textContent = '👁️';
	toggleConfirmedPassword.textContent = '👁️';
});

function showDashboard(){
	authContainer.classList.add('hidden');
	dashboard.classList.remove('hidden');
	userNameDisplay.textContent = currentUser.name;
	userEmailDisplay.textContent = currentUser.email;
	userAvatar.src = currentUser.avatar || 'https://via.placeholder.com/150';	
}

 // Avatar Upload
avatarInput.addEventListener('change', (e) => {
	const file = e.target.files[0];
	if(file){
		const reader = new FileReader();
		reader.onload = () =>{
			userAvatar.src = reader.result;
			//Save to LocalStorage
			const users = JSON.parse(localStorage.getItem('users'));
			const index = users.findIndex(u => u.email === currentUser.email);
			users[index].avatar = reader.result;
			localStorage.setItem('users', JSON.stringify(users));
			currentUser.avatar = reader.result;
			showToast("Avatar updated!", 'bg-blue-500');
		}
		reader.readAsDataURL(file);
	}
});

 // Logout
logoutBtn.addEventListener('click', () =>{
	dashboard.classList.add('hidden');
	authContainer.classList.remove('hidden');
	showToast("Logged out!", 'bg-yellow-500');
});

//Delete Account
deleteBtn.addEventListener('click', () =>{
	if(confirm("Are you sure ! You want to delete your account?")){
		const users = JSON.parse(localStorage.getItem('users'));
		const updatedUsers = users.filter(u => u.email !== currentUser.email);
		localStorage.setItem('users', JSON.stringify(updatedUsers));
		currentUser = null;
		dashboard.classList.remove('hidden');
		authForm.reset();
		showToast("Account deleted successfully!", 'bg-red-500');
	}
});