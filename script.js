// Save user info on signup
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;

    localStorage.setItem('user', JSON.stringify({ name, email, password }));
    showToast('Your info is saved successfully! ✅', 'success');
    setTimeout(() => window.location.href = 'login.html', 1500);
  });
}

// Login validation
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const user = JSON.parse(localStorage.getItem('user'));

    if (user && user.email === email && user.password === password) {
      showToast('Login successful! 🎉', 'success');
      localStorage.setItem('loggedIn', 'true');
      setTimeout(() => window.location.href = 'jobs.html', 1500);
    } else {
      showToast('Invalid credentials ❌', 'danger');
    }
  });
}

const findBtn = document.getElementById('findJobBtn');
const postBtn = document.getElementById('postJobBtn');

if (findBtn || postBtn) {
  
  const checkLogin = () => {
    const loggedIn = localStorage.getItem('login-btn');
    if (loggedIn === 'true') {
      window.location.href = 'jobs.html';
    } else {
      window.location.href = 'login.html';
    }
  };
  if (findBtn) findBtn.addEventListener('click', checkLogin);
  if (postBtn) postBtn.addEventListener('click', checkLogin);
}

function showToast(message, type) {
  const toastContainer = document.querySelector('.toast-container');
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <div class="toast align-items-center text-bg-${type} border-0 show mb-2" role="alert">
      <div class="d-flex">
        <div class="toast-body">${message}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
    </div>`;
  toastContainer.append(wrapper);
  setTimeout(() => wrapper.remove(), 3000);
}

