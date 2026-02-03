const loginForm = document.querySelector('.login-form');
const registerForm = document.querySelector('.register-form');

const switchToRegister = document.querySelector('.switch-to-register');
const switchToLogin = document.querySelector('.switch-to-login');

function showRegister() {
    loginForm.style.display = 'none';
    registerForm.style.display = 'flex';
}

function showLogin() {
    registerForm.style.display = 'none';
    loginForm.style.display = 'flex';
}

//=====switch==============
switchToRegister.addEventListener('click', function (e) {
    e.preventDefault();
    showRegister();
});

switchToLogin.addEventListener('click', function (e) {
    e.preventDefault();
    showLogin();
});

 //validate password
function isValidPassword(password) {
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    return passwordRegex.test(password);
}

//=====register==============
registerForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const username = document.getElementById('registerUsername').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value.trim();

    if (!username || !email || !password) {
        alert("Please fill in all fields");
        return;
    }
    if (!isValidPassword(password)) {
    alert("Password must be at least 8 characters and contain letters and numbers");
    return;
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.some(user => user.email === email)) {
        alert("Email already exists");
        return;
    }

    //===== id ===========
    let UserId = localStorage.getItem('UserId');
    UserId = UserId ? Number(UserId) : 0;

    const newId = UserId + 1;

    const newUser = {
    id: newId,
    username,
    email,
    password
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    localStorage.setItem('UserId', newId);

    alert("Registration successful");
    showLogin();
    registerForm.reset();
});

//=====login==============
loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!email || !password) {
        alert("Please fill in all fields");
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        alert(`Welcome ${user.username}`);
        window.location.href = "../index.html";
    } else {
        alert("Invalid email or password");
    }
});
