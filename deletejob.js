document.addEventListener("DOMContentLoaded", () => {
    initializeJobs();
    loadAndRenderJobs();
});

const defaultJobs = [
    {id:1, title:"Senior Software Engineer", company:"TechNova Solutions", location:"San Francisco, USA", salary:6000, jobType:"Full-Time", category:"Engineering", date:"2025-07-05", description:"Develop enterprise software."},
    {id:2, title:"UI/UX Designer", company:"BlueGrid Technologies", location:"Berlin, Germany", salary:6500, jobType:"Full-Time", category:"Design", date:"2025-07-05", description:"Design beautiful UI/UX."},
    {id:3, title:"Digital Marketing Specialist", company:"MediaLoop", location:"Remote", salary:3200, jobType:"Remote", category:"Marketing", date:"2025-06-20", description:"Run online marketing campaigns."},
    {id:4, title:"Frontend Developer", company:"PixelWave", location:"Lahore, Pakistan", salary:2800, jobType:"Contract", category:"Engineering", date:"2025-05-15", description:"Build UI components."},
    {id:5, title:"Product Manager", company:"Orbit Labs", location:"New York, USA", salary:7200, jobType:"Full-Time", category:"Product", date:"2025-06-01", description:"Manage product lifecycle."},
    {id:6, title:"Sales Manager", company:"GrowthHackers", location:"Dubai, UAE", salary:4200, jobType:"Full-Time", category:"Sales", date:"2025-04-28", description:"Lead sales teams."},
    {id:7, title:"Graphic Designer", company:"StudioCraft", location:"Remote", salary:2100, jobType:"Part-Time", category:"Design", date:"2025-07-02", description:"Create graphics and visuals."},
    {id:8, title:"Backend Engineer (Go)", company:"DataForge", location:"Toronto, Canada", salary:5400, jobType:"Full-Time", category:"Engineering", date:"2025-06-30", description:"Develop backend services."},
    {id:9, title:"Content Strategist", company:"WriteRight", location:"Karachi, Pakistan", salary:2000, jobType:"Part-Time", category:"Marketing", date:"2025-06-10", description:"Plan and create content."},
    {id:10, title:"UX Researcher", company:"HumanFirst", location:"London, UK", salary:4700, jobType:"Contract", category:"Design", date:"2025-05-22", description:"Conduct UX research."}
];

function initializeJobs() {
    let allJobs = JSON.parse(localStorage.getItem("allJobs")) || [];
    let postedJobs = JSON.parse(localStorage.getItem("jobPosts")) || [];

    defaultJobs.forEach(defJob => {
        if (!allJobs.some(j => j.id === defJob.id)) {
            allJobs.push(defJob);
        }
    });

    postedJobs.forEach(postJob => {
        if (!allJobs.some(j => j.id === postJob.id)) {
            allJobs.push(postJob);
        }
    });

    localStorage.setItem("allJobs", JSON.stringify(allJobs));
}

let mergedJobs = [];

function loadAndRenderJobs() {
    mergedJobs = JSON.parse(localStorage.getItem("allJobs")) || [];
    renderJobs();
}

function renderJobs() {
    const box = document.getElementById("deleteJobsList");
    box.innerHTML = "";

    if (mergedJobs.length === 0) {
        box.innerHTML = `<p class="text-center text-muted">No jobs available.</p>`;
        return;
    }

    mergedJobs.forEach(job => {
        const card = document.createElement("div");
        card.className = "job-card";

        card.innerHTML = `
            <div class="job-title">${job.title}</div>
            <div class="job-company">${job.company} • ${job.location}</div>
            <div class="mt-2"><strong>Category:</strong> ${job.category}</div>
            <div><strong>Type:</strong> ${job.jobType}</div>
            <div><strong>Salary:</strong> $${job.salary}/month</div>
            <div class="mt-2"><strong>Description:</strong> ${job.description || "N/A"}</div>
            <button class="delete-btn" data-id="${job.id}">Delete</button>
        `;

        card.querySelector(".delete-btn").addEventListener("click", () => {
            if(confirm(`Are you sure you want to delete "${job.title}"?`)) {
                deleteJob(job.id);
            }
        });

        box.appendChild(card);
    });
}

function deleteJob(id) {
  let userJobs = JSON.parse(localStorage.getItem("jobPosts")) || [];
  userJobs = userJobs.filter(j => j.id !== id);
  localStorage.setItem("jobPosts", JSON.stringify(userJobs));

  let allJobs = JSON.parse(localStorage.getItem("allJobs")) || [];
  allJobs = allJobs.filter(j => j.id !== id);
  localStorage.setItem("allJobs", JSON.stringify(allJobs));

  loadAndRenderJobs();

  alert("Job deleted permanently!");
}

