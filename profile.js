// profile.js

// Get logged in user ID
const loggedInUserId = localStorage.getItem("loggedInUserId");

if (!loggedInUserId) {
  alert("Please login first");
  window.location.href = "login.html";
}

// Load all users
const users = JSON.parse(localStorage.getItem("jobPortalUsers")) || [];

// Find the logged-in user
let userData = users.find(u => u.id == loggedInUserId);

if (!userData) {
  alert("User not found!");
  window.location.href = "login.html";
}

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const profilePicInput = document.getElementById("profilePic");
const profilePicPreview = document.getElementById("profilePicPreview");
const deletePicBtn = document.getElementById("deletePic");
const resumeInput = document.getElementById("resume");
const resumeLink = document.getElementById("resumeLink");
const deleteResumeBtn = document.getElementById("deleteResume");
const profileForm = document.getElementById("profileForm");

const defaultPlaceholder =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAB4CAYAAAA5eThVAAA...";

nameInput.value = userData.name;
emailInput.value = userData.email;
passwordInput.value = userData.password;

if (userData.profilePic) {
  profilePicPreview.src = userData.profilePic;
  deletePicBtn.style.display = "inline-block";
} else {
  profilePicPreview.src = defaultPlaceholder;
}

// Resume
if (userData.resume) {
  resumeLink.href = userData.resume;
  resumeLink.textContent = "View Resume";
  resumeLink.style.display = "inline-block";
  deleteResumeBtn.style.display = "inline-block";
}

function fileToBase64(file, callback) {
  if (!file) return callback(null);
  const reader = new FileReader();
  reader.onload = () => callback(reader.result);
  reader.readAsDataURL(file);
}

deletePicBtn.addEventListener("click", () => {
  userData.profilePic = null;
  profilePicPreview.src = defaultPlaceholder;
  deletePicBtn.style.display = "none";
});

deleteResumeBtn.addEventListener("click", () => {
  userData.resume = null;
  resumeLink.style.display = "none";
  deleteResumeBtn.style.display = "none";
});

profileForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const picFile = profilePicInput.files[0];
  const resumeFile = resumeInput.files[0];

  fileToBase64(picFile, (picData) => {
    fileToBase64(resumeFile, (resumeData) => {
      // Update user object
      userData.name = nameInput.value.trim();
      userData.email = emailInput.value.trim();
      userData.password = passwordInput.value.trim();
      userData.role = selectedRole;
      userData.profilePic = picData || userData.profilePic;
      userData.resume = resumeData || userData.resume;

      // Save back to users array
      const updatedUsers = users.map(u => 
        u.id == loggedInUserId ? userData : u
      );

      localStorage.setItem("jobPortalUsers", JSON.stringify(updatedUsers));

      alert("Profile Updated Successfully!");

      location.reload();
    });
  });
});
