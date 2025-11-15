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

let selectedRole = "";
const jobSeeker = document.getElementById("jobSeeker");
const employer = document.getElementById("employer");

if (jobSeeker && employer) {
  jobSeeker.addEventListener("click", () => {
    selectedRole = "jobseeker";
    jobSeeker.classList.add("active");
    employer.classList.remove("active");
  });

  employer.addEventListener("click", () => {
    selectedRole = "employee";
    employer.classList.add("active");
    jobSeeker.classList.remove("active");
  });
}

function fileToBase64(file, callback) {
  if (!file) return callback(null);
  const reader = new FileReader();
  reader.onload = () => callback(reader.result);
  reader.readAsDataURL(file);
}

const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const profilePic = document.getElementById("profilePic")?.files[0];
    const resume = document.getElementById("resume")?.files[0];

    if (!selectedRole) {
      showToast("Please select a role ❌", "danger");
      return;
    }

    fileToBase64(profilePic, (picData) => {
      fileToBase64(resume, (resumeData) => {

        const users = JSON.parse(localStorage.getItem("jobPortalUsers")) || [];

        // Create new user object
        const newUser = {
          id: Date.now(),
          name,
          email,
          password,
          role: selectedRole,
          profilePic: picData,
          resume: resumeData
        };

        users.push(newUser);

        localStorage.setItem("jobPortalUsers", JSON.stringify(users));

        showToast("Account created successfully! 🎉", "success");

        setTimeout(() => {
          window.location.href = "login.html";
        }, 1500);
      });
    });
  });
}
