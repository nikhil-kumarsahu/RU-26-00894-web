// Practical 5 - Unit 5: Personal Portfolio Website
// Loads student details from student.json and displays them on the page.

const fallbackStudentData = {
    fullName: "Nikhil Kumar Sahu",
    erpNumber: "RU-26-00894",
    githubRepoUrl: "",
    githubPagesUrl: "",
    college: "Rungta International Skills University, Bhilai",
    program: "B.Tech in Computer Science and Engineering (AI/ML)",
    currentSemester: "1st Semester",
    academicSession: "2026–2027",
    collegeEmail: "nikhil.kumar.sahu@rungta.org",
    contactEmail: "nikhilkumarsahu0501@gmail.com",
    linkedin: "",
    city: "Bhilai, Chhattisgarh",
    currentDegreeYear: "1st Year – 1st Semester",
    education: [
        {
            title: "Current Degree Year",
            detail: "1st Year – 1st Semester",
            institution: "Rungta International Skills University, Bhilai",
            extra: "B.Tech in Computer Science and Engineering (AI/ML) | Session: 2026–2027"
        },
        {
            title: "Class 12",
            detail: "PM SHRI SAGES Kumhari",
            institution: "Board: CGBSE",
            extra: "Passing Year: 2026 | Percentage: 83.4%"
        },
        {
            title: "Class 10",
            detail: "SAGES Kumhari",
            institution: "Board: CGBSE",
            extra: "Passing Year: 2024 | Percentage: 92.1%"
        }
    ],
    aboutMe: [
        "Hello! I'm Nikhil Kumar Sahu, a passionate and enthusiastic first-year B.Tech student pursuing Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning (AI/ML) at Rungta International Skills University, Bhilai.",
        "I have a keen interest in technology, programming, and exploring how Artificial Intelligence can solve real-world problems. I enjoy learning new technologies, developing my coding skills, and working on creative projects.",
        "Currently, I am building my foundation in Python, Web Development, and Problem Solving while exploring the world of AI and Machine Learning.",
        "My goal is to continuously learn, grow as a developer, and turn innovative ideas into meaningful digital solutions."
    ],
    motto: "Learn, Build, Innovate, and Grow.",
    skills: [
        "Python Programming (Basics)",
        "HTML",
        "CSS",
        "JavaScript (Basics)",
        "Problem Solving",
        "Git and GitHub (Basics)"
    ],
    events: [
        "Techfest 2026",
        "Coding Competitions",
        "Hackathons",
        "Seminars and Webinars"
    ],
    categories: [
        "Artificial Intelligence",
        "Machine Learning",
        "Web Development",
        "Programming",
        "Technology"
    ]
};

function displayStudent(data) {
    document.getElementById("fullName").textContent = data.fullName;
    document.getElementById("subHeading").textContent = `${data.program} | ${data.currentDegreeYear}`;
    document.getElementById("collegeLine").textContent = `${data.college} | ERP Number: ${data.erpNumber}`;

    // About Me (4 exact paragraphs)
    const aboutDiv = document.getElementById("aboutContent");
    aboutDiv.innerHTML = "";
    data.aboutMe.forEach(function (text) {
        const p = document.createElement("p");
        p.textContent = text;
        aboutDiv.appendChild(p);
    });
    document.getElementById("mottoText").textContent = `"${data.motto}"`;

    // Education
    const eduDiv = document.getElementById("educationContent");
    eduDiv.innerHTML = "";
    data.education.forEach(function (item) {
        const card = document.createElement("div");
        card.className = "edu-item";

        const h3 = document.createElement("h3");
        h3.textContent = item.title;

        const p1 = document.createElement("p");
        p1.textContent = item.detail;

        const p2 = document.createElement("p");
        p2.textContent = item.institution;

        const p3 = document.createElement("p");
        p3.textContent = item.extra;

        card.appendChild(h3);
        card.appendChild(p1);
        card.appendChild(p2);
        card.appendChild(p3);
        eduDiv.appendChild(card);
    });

    // Skills
    const skillsList = document.getElementById("skillsList");
    skillsList.innerHTML = "";
    data.skills.forEach(function (skill) {
        const li = document.createElement("li");
        li.textContent = skill;
        skillsList.appendChild(li);
    });

    // Events
    const eventsList = document.getElementById("eventsList");
    eventsList.innerHTML = "";
    data.events.forEach(function (ev) {
        const li = document.createElement("li");
        li.textContent = ev;
        eventsList.appendChild(li);
    });

    // Categories
    const categoriesList = document.getElementById("categoriesList");
    categoriesList.innerHTML = "";
    data.categories.forEach(function (cat) {
        const li = document.createElement("li");
        li.textContent = cat;
        categoriesList.appendChild(li);
    });

    // Contact
    const contactDiv = document.getElementById("contactContent");
    contactDiv.innerHTML = "";

    const fields = [
        { label: "Full Name", value: data.fullName },
        { label: "ERP Number", value: data.erpNumber },
        { label: "College", value: data.college },
        { label: "Program", value: data.program },
        { label: "Current Semester", value: data.currentSemester },
        { label: "Academic Session", value: data.academicSession },
        { label: "College Email", value: data.collegeEmail, mailto: true },
        { label: "Contact Email", value: data.contactEmail, mailto: true },
        { label: "City", value: data.city }
    ];

    if (data.githubRepoUrl) {
        fields.push({ label: "GitHub Repo URL", value: data.githubRepoUrl, link: true });
    }
    if (data.githubPagesUrl) {
        fields.push({ label: "GitHub Pages URL", value: data.githubPagesUrl, link: true });
    }
    if (data.linkedin) {
        fields.push({ label: "LinkedIn", value: data.linkedin, link: true });
    }

    fields.forEach(function (field) {
        const p = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = field.label + ": ";
        p.appendChild(strong);

        if (field.mailto) {
            const a = document.createElement("a");
            a.href = "mailto:" + field.value;
            a.textContent = field.value;
            p.appendChild(a);
        } else if (field.link) {
            const a = document.createElement("a");
            a.href = field.value;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.textContent = field.value;
            p.appendChild(a);
        } else {
            p.appendChild(document.createTextNode(field.value));
        }

        contactDiv.appendChild(p);
    });
}

// Fetch student.json (falls back if opened directly as file://)
fetch("./student.json")
    .then(function (response) {
        if (!response.ok) {
            throw new Error("Could not load student.json");
        }
        return response.json();
    })
    .then(function (data) {
        displayStudent(data);
    })
    .catch(function () {
        displayStudent(fallbackStudentData);
    });
