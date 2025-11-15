const loggedInUserEmail = localStorage.getItem("loggedInUserEmail");

let appliedJobs = JSON.parse(localStorage.getItem("appliedJobs")) || {};

const defaultJobs = [
      {id:1, title:"Senior Software Engineer", company:"TechNova Solutions", location:"San Francisco, USA", salary:6000, jobType:"Full-Time", category:"Engineering", date:"2025-07-05"},
      {id:2, title:"UI/UX Designer", company:"BlueGrid Technologies", location:"Berlin, Germany", salary:6500, jobType:"Full-Time", category:"Design", date:"2025-07-05"},
      {id:3, title:"Digital Marketing Specialist", company:"MediaLoop", location:"Remote", salary:3200, jobType:"Remote", category:"Marketing", date:"2025-06-20"},
      {id:4, title:"Frontend Developer", company:"PixelWave", location:"Lahore, Pakistan", salary:2800, jobType:"Contract", category:"Engineering", date:"2025-05-15"},
      {id:5, title:"Product Manager", company:"Orbit Labs", location:"New York, USA", salary:7200, jobType:"Full-Time", category:"Product", date:"2025-06-01"},
      {id:6, title:"Sales Manager", company:"GrowthHackers", location:"Dubai, UAE", salary:4200, jobType:"Full-Time", category:"Sales", date:"2025-04-28"},
      {id:7, title:"Graphic Designer", company:"StudioCraft", location:"Remote", salary:2100, jobType:"Part-Time", category:"Design", date:"2025-07-02"},
      {id:8, title:"Backend Engineer (Go)", company:"DataForge", location:"Toronto, Canada", salary:5400, jobType:"Full-Time", category:"Engineering", date:"2025-06-30"},
      {id:9, title:"Content Strategist", company:"WriteRight", location:"Karachi, Pakistan", salary:2000, jobType:"Part-Time", category:"Marketing", date:"2025-06-10"},
      {id:10, title:"UX Researcher", company:"HumanFirst", location:"London, UK", salary:4700, jobType:"Contract", category:"Design", date:"2025-05-22"}

];

let jobs = JSON.parse(localStorage.getItem("allJobs"));

if (!jobs || jobs.length === 0) {
  jobs = [...defaultJobs];
  localStorage.setItem("allJobs", JSON.stringify(jobs));
}

    const jobsContainer = document.getElementById('jobsContainer');
    const resultsCount = document.getElementById('resultsCount');
    const txtSearch = document.getElementById('txtSearch');
    const txtLocation = document.getElementById('txtLocation');
    const salaryMin = document.getElementById('salaryMin');
    const salaryMax = document.getElementById('salaryMax');


    function renderJobs(list){
  jobsContainer.innerHTML = '';
  resultsCount.textContent = `Showing ${list.length} job${list.length!==1?'s':''}`;
  if(list.length===0){
    jobsContainer.innerHTML = `<div class="col-12"><div class="job-card text-center muted">No jobs found.</div></div>`;
    return;
  }

  list.forEach(j=>{
    const col = document.createElement('div');
    col.className = 'col-md-6';

    const card = document.createElement('div');
    card.className = 'job-card';

    const logoText = j.company.split(' ').map(s=>s[0]).slice(0,2).join('');

    card.innerHTML = `
      <div class="job-header">
        <div class="job-logo">${logoText}</div>
        <div class="job-info">
          <div class="job-title">${j.title}</div>
          <div class="job-company">${j.company} • ${j.location}</div>
          <div class="badges">
            <div class="badge-job-type badge-${j.jobType.replace(' ','-')}">${j.jobType}</div>
            <div class="badge-category">${j.category}</div>
          </div>
        </div>
      </div>
      <div class="job-bottom">
        <div class="salary">$${j.salary ? j.salary.toLocaleString() : "N/A"}/m</div>
        <button class="apply-btn applynow">Apply Now</button>
      </div>
    `;

   const applyBtn = card.querySelector('.applynow');

if (appliedJobs[loggedInUserEmail]?.includes(j.id)) {
  applyBtn.textContent = "Applied";
  applyBtn.disabled = true;
  card.classList.add('applied'); 
}

applyBtn.addEventListener('click', () => {
  alert(`✅ You applied for "${j.title}" at ${j.company}!`);

  applyBtn.textContent = "Applied";
  applyBtn.disabled = true;
  card.classList.add('applied');

  if (!appliedJobs[loggedInUserEmail]) appliedJobs[loggedInUserEmail] = [];
  appliedJobs[loggedInUserEmail].push(j.id);

  localStorage.setItem('appliedJobs', JSON.stringify(appliedJobs));
});

    col.appendChild(card);
    jobsContainer.appendChild(col);
  });
}

    function getFilteredJobs(){
      const q=txtSearch.value.trim().toLowerCase();
      const loc=txtLocation.value.trim().toLowerCase();
      const selTypes=Array.from(document.querySelectorAll('.job-type:checked')).map(i=>i.value);
      const selCats=Array.from(document.querySelectorAll('.category:checked')).map(i=>i.value);
      const min=parseFloat(salaryMin.value)||null;
      const max=parseFloat(salaryMax.value)||null;
      return jobs.filter(j=>{
        if(q && !(j.title+' '+j.company+' '+j.category).toLowerCase().includes(q)) return false;
        if(loc && !j.location.toLowerCase().includes(loc)) return false;
        if(selTypes.length && !selTypes.includes(j.jobType)) return false;
        if(selCats.length && !selCats.includes(j.category)) return false;
        if(min!==null && j.salary<min) return false;
        if(max!==null && j.salary>max) return false;
        return true;
      });
    }

    function applyAndRender(){ renderJobs(getFilteredJobs()); }

      renderJobs(jobs);

      document.getElementById('applyFilters').addEventListener('click',applyAndRender);
      document.getElementById('btnSearch').addEventListener('click',applyAndRender);
      txtSearch.addEventListener('keydown',e=>{if(e.key==='Enter') applyAndRender();});
      txtLocation.addEventListener('keydown',e=>{if(e.key==='Enter') applyAndRender();});
      document.getElementById('clearFilters').addEventListener('click',e=>{
        e.preventDefault();
        document.querySelectorAll('.job-type, .category').forEach(cb=>cb.checked=false);
        salaryMin.value='';
        salaryMax.value='';
        txtSearch.value='';
        txtLocation.value='';
        applyAndRender();
      });
      document.getElementById('listView').addEventListener('click',()=>{document.querySelectorAll('#jobsContainer > div').forEach(c=>c.className='col-12');});
      document.getElementById('gridView').addEventListener('click', () => {
        document.querySelectorAll('#jobsContainer > div').forEach(c => c.className = 'col-md-6');
      });

  const navActions = document.querySelectorAll('.nav-action, .btn');
  navActions.forEach(btn => {
    btn.addEventListener('mouseenter', () => btn.style.backgroundColor = '#e6e6e6');
    btn.addEventListener('mouseleave', () => btn.style.backgroundColor = '');
  });

  document.getElementById('profileBtn').addEventListener('click', () => {
    window.location.href = 'profile.html';
  });

  document.getElementById('logoutBtn').addEventListener('click', () => {
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("loggedInUserEmail");
  window.location.href = "index.html";
});
