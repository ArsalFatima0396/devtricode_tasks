document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("postJobForm");
  const msgBox = document.getElementById("jobMessage");

  const showMsg = (text, color = "red") => {
    msgBox.textContent = text;
    msgBox.style.color = color;
    msgBox.style.fontWeight = "600";
    msgBox.style.display = "block";
    msgBox.style.opacity = "1";
    setTimeout(() => (msgBox.style.opacity = "0"), 2500);
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("jobTitle").value.trim();
    const company = document.getElementById("companyName").value.trim();
    const category = document.getElementById("category").value.trim();  
    const salary = document.getElementById("salary").value.trim();     
    const location = document.getElementById("jobLocation").value.trim();
    const jobType = document.getElementById("jobType").value;
    const description = document.getElementById("jobDescription").value.trim();

    if (!title || !company || !category || !salary || !location || !jobType || !description) {
      showMsg("Please fill all fields!", "red");
      return;
    }

    const existingJobs = JSON.parse(localStorage.getItem("jobPosts")) || [];

    const newJob = {
      id: Date.now(),
      title,
      company,
      category,     
      salary,     
      location,
      jobType,
      description,
      postedBy: localStorage.getItem("loggedInUserEmail") || "Unknown",
      postedAt: new Date().toLocaleString()
    };

    existingJobs.push(newJob);

    localStorage.setItem("jobPosts", JSON.stringify(existingJobs));

    showMsg("✅ Job posted successfully!", "green");
    form.reset();
  });

});
