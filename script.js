
const questionData = {
  "Semester 1": {
    "Calculus": "https://example.com/sem1-math.pdf",
    "Engineering Physics": "https://example.com/sem1-physics.pdf",
    "Basic Civil Engineering": "https://example.com/sem1-physics.pdf",
    "Basic Mechanical Engineering": "https://example.com/sem1-physics.pdf",
    "Engineering Mechanics": "https://example.com/sem1-physics.pdf"

  },
  "Semester 2": {
    "Engineering Chemistry": "https://example.com/sem2-chem.pdf",
    "Computer Programming": "https://example.com/sem2-mech.pdf",
    "Engineering Graphics": "https://example.com/sem1-physics.pdf",
    "Basic Electronics Engineering": ["papers/sem2-bec.jpg","papers/sem2-bec2.jpg"],
    "Basic Electrical Engineering": "https://example.com/sem1-physics.pdf",
    "Environmental Studies": "https://example.com/sem1-physics.pdf"
  },
  "Semester 3":{
    "Linear Algebra and Transform Techniques": ["papers/sem3-la.jpg","papers/sem3-la2.jpg","papers/sem3-la3.jpg","papers/sem3-la4.jpg","papers/sem3-la5.jpg"],
    "Digital Electronics": "https://example.com/sem1-physics.pdf",
    "Discrete Computational Structures": "https://example.com/sem1-physics.pdf",
    "Data Base Management Systems": ["papers/sem3-dbms.jpg","papers/sem3-dbms2.jpg"],
    "Data Structures and Algorithms in C": "https://example.com/sem1-physics.pdf",
    "Computer Organization and Architecture": "https://example.com/sem1-physics.pdf"
  },
  "Semester 4": {
    "Complex Variables and Partial Differential Equations": "https://example.com/sem1-physics.pdf",
    "Data Communication & Networking": ["papers/sem4-dcn.jpg"],
    "Operating Systems": "https://example.com/sem1-physics.pdf",
    "Software Engineering": "https://example.com/sem1-physics.pdf",
    "Internet Programming": "https://example.com/sem1-physics.pdf",
    "Object Oriented Programming in C++": "https://example.com/sem1-physics.pdf"
  },
  "Semester 5": {
    "Numerical and Statistical Methods":"",
    "Object oriented Modeling & Design": "https://example.com/sem1-physics.pdf",
    "Design and Analysis of Algorithms": ["papers/sem5-daa.jpg","papers/sem5-daa2.jpg","papers/sem5-daa3.jpg"],
    "Big data Analytics": "https://example.com/sem1-physics.pdf",
    "Formal Languages and Automata Theory": "https://example.com/sem1-physics.pdf"
  },
  "Semester 6":{
    "Internet of Things": "https://example.com/sem1-physics.pdf",
    "Compiler Design": "https://example.com/sem1-physics.pdf",
    "Deep Learning": "https://example.com/sem1-physics.pdf",
    "Cloud Computing": "https://example.com/sem1-physics.pdf",
    "Android Programming": "https://example.com/sem1-physics.pdf",
    "Recommender System": "https://example.com/sem1-physics.pdf"

  },
  "Semester 7":{
    "Principles of Management": "https://example.com/sem1-physics.pdf",
    "Data Security and Cryptography": "https://example.com/sem1-physics.pdf",
    "Computer Graphics and Visual Computing": "https://example.com/sem1-physics.pdf",
    "Mobile computing Technology": "https://example.com/sem1-physics.pdf",
    "Cyber Law and Ethics": "https://example.com/sem1-physics.pdf"
  },
  "Semester 8":{
    "Financial Management and E-banking": ["papers/sem8-fm.jpg","papers/sem8-fm2.jpg","papers/sem8-fm3.jpg"],
    "Cyber Laws and Information Security": ["papers/sem8-cy.jpg","papers/sem8-cy2.jpg","papers/sem8-cy3.jpg"],
    "Software Quality and Testing": ["papers/sem8-sq.jpg","papers/sem8-sq2.jpg","papers/sem8-sq3.jpg"],
    "Research Methodology": ["papers/sem8-rs.jpg","papers/sem8-rs2.jpg"]

  }
};

const semesterSelect = document.getElementById("semester");
const subjectSelect = document.getElementById("subject");
const displaySection = document.getElementById("display-section");

// Populate semesters
Object.keys(questionData).forEach(sem => {
  const opt = document.createElement("option");
  opt.value = sem;
  opt.textContent = sem;
  semesterSelect.appendChild(opt);
});

semesterSelect.addEventListener("change", () => {
  const selectedSem = semesterSelect.value;
  subjectSelect.innerHTML = '<option value="">-- Choose Subject --</option>';
  displaySection.innerHTML = "";

  if (selectedSem && questionData[selectedSem]) {
    subjectSelect.disabled = false;
    Object.keys(questionData[selectedSem]).forEach(subject => {
      const opt = document.createElement("option");
      opt.value = subject;
      opt.textContent = subject;
      subjectSelect.appendChild(opt);
    });
  } else {
    subjectSelect.disabled = true;
  }
});

subjectSelect.addEventListener("change", () => {
  const sem = semesterSelect.value;
  const subj = subjectSelect.value;
  const resource = questionData[sem][subj];

  displaySection.innerHTML = `<h2>📄 Question Paper Preview</h2>`;

  if (Array.isArray(resource)) {
    // Multiple images
    resource.forEach(img => {
      const imageElem = document.createElement("img");
      imageElem.src = img;
      imageElem.alt = subj + " question paper";
      imageElem.className = "qn-image fade-in";

      // Click to open in full screen
      imageElem.addEventListener("click", () => {
        document.getElementById("lightbox-img").src = img;
        document.getElementById("lightbox").style.display = "flex";
      });

      displaySection.appendChild(imageElem);
    });
  } else if (typeof resource === "string" && resource.endsWith(".pdf")) {
    // Single PDF
    displaySection.innerHTML += `
      <iframe src="${resource}" frameborder="0"></iframe>
    `;
  } else {
    displaySection.innerHTML += "<p>No paper found.</p>";
  }
});

// Close lightbox
document.querySelector(".close").addEventListener("click", () => {
  document.getElementById("lightbox").style.display = "none";
});

// Close lightbox on background click
document.getElementById("lightbox").addEventListener("click", (e) => {
  if (e.target.id === "lightbox") {
    document.getElementById("lightbox").style.display = "none";
  }
});
