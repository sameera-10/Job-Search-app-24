const jobsContainer = document.getElementById("jobs-container");

async function searchJobs() {

    const keyword = document.getElementById("keyword").value.trim();
    const category = document.getElementById("category").value;
    const location = document.getElementById("location").value.trim().toLowerCase();

    jobsContainer.innerHTML = "<p>Loading jobs...</p>";

    try {

        let url = "https://remotive.com/api/remote-jobs";

        // If keyword entered, use API search parameter
        if (keyword !== "") {
            url += `?search=${keyword}`;
        }

        const response = await fetch(url);
        const data = await response.json();
        let jobs = data.jobs;

        // Filter by category
        if (category !== "") {
            jobs = jobs.filter(job =>
                job.category === category
            );
        }

        // Filter by location
        if (location !== "") {
            jobs = jobs.filter(job =>
                job.candidate_required_location
                    .toLowerCase()
                    .includes(location)
            );
        }

        displayJobs(jobs);

    } catch (error) {
        jobsContainer.innerHTML = "<p>Error fetching jobs.</p>";
        console.error(error);
    }
}

function displayJobs(jobs) {

    if (jobs.length === 0) {
        jobsContainer.innerHTML = "<p>No jobs found.</p>";
        return;
    }

    jobsContainer.innerHTML = "";

    jobs.slice(0, 20).forEach(job => {

        const jobCard = document.createElement("div");
        jobCard.classList.add("job-card");

        jobCard.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>Company:</strong> ${job.company_name}</p>
            <p><strong>Location:</strong> ${job.candidate_required_location}</p>
            <p><strong>Category:</strong> ${job.category}</p>
            <a href="${job.url}" target="_blank">Apply Now</a>
        `;

        jobsContainer.appendChild(jobCard);
    });
}

// Load jobs initially
searchJobs();
