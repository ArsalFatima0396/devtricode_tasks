function showToast(message, type = "success") {
  const toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) return;
  const wrapper = document.createElement("div");
  wrapper.innerHTML = `
    <div class="toast align-items-center text-bg-${type} border-0 show mb-2" role="alert">
      <div class="d-flex">
        <div class="toast-body">${message}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
    </div>`;
  toastContainer.appendChild(wrapper);
  setTimeout(() => wrapper.remove(), 3000);
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    const users = JSON.parse(localStorage.getItem("jobPortalUsers")) || [];

    const matchedUser = users.find(user => user.email === email && user.password === password);

    if (matchedUser) {

      localStorage.setItem("loggedInUserId", matchedUser.id);
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("loggedInUserEmail", matchedUser.email);

      localStorage.setItem("loggedInUserRole", matchedUser.role);

      showToast("Login successful! 🎉", "success");

      setTimeout(() => {

        if (matchedUser.role !== "Job Seeker") {
         window.location.href = "index.html";
        } 
        if (matchedUser.role === "employee" || matchedUser.role === "admin") {
          window.location.href = "postjob.html";
        }
        else {
           window.location.href = "jobs.html";  
        }

      }, 1500);

    } else {
      showToast("Invalid email or password ❌", "danger");
    }
  });
}
