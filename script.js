const worlds = [
  {
    title: "World 1: Forest of Passion",
    description: "Choose the activities, topics, or experiences that make you feel curious, energized, or fully engaged.",
    type: "choices",
    key: "passions",
    choices: ["Art", "Music", "Gaming", "Sports", "Animals", "Helping Others", "Science", "Technology", "Writing", "Cooking", "Nature", "Working with Kids", "Building Things", "Leadership", "Mental Health", "Business"]
  },
  {
    title: "World 2: Mountain of Strength",
    description: "Choose strengths that describe you or that others have noticed in you.",
    type: "choices",
    key: "strengths",
    choices: ["Listening", "Problem Solving", "Creativity", "Patience", "Leadership", "Organization", "Empathy", "Public Speaking", "Hands-on Skills", "Research", "Teamwork", "Adaptability", "Responsibility", "Curiosity", "Teaching Others", "Persistence"]
  },
  {
    title: "World 3: Village of Purpose",
    description: "What problems or needs in the world, your community, or your school do you care about?",
    type: "choices",
    key: "worldNeeds",
    choices: ["Mental Health", "Animal Welfare", "Poverty", "Education", "Environment", "Healthcare", "Bullying", "Loneliness", "Community Safety", "Technology Access", "Housing", "Food Insecurity", "Disability Support", "Youth Opportunities", "Family Support", "Justice"]
  },
  {
    title: "World 4: Marketplace of Opportunity",
    description: "Which future pathways could connect to your interests and strengths?",
    type: "choices",
    key: "careers",
    choices: ["Teacher", "Counselor", "Nurse", "Veterinarian", "Social Worker", "Psychologist", "Graphic Designer", "Entrepreneur", "Welder", "Electrician", "Marketing Specialist", "Athletic Trainer", "Software Developer", "Chef", "Environmental Scientist", "Construction Manager"]
  },
  {
    title: "World 5: Ikigai Temple",
    description: "Look at your choices so far. What patterns do you notice?",
    type: "reflection",
    key: "patterns",
    prompt: "What do your passions, strengths, concerns, and career ideas seem to have in common?"
  },
  {
    title: "World 6: Future Timeline",
    description: "Imagine how your life could grow over time.",
    type: "timeline",
    key: "timeline"
  },
  {
    title: "World 7: Hall of Reflection",
    description: "Reflect on what success and purpose mean to you now.",
    type: "reflection",
    key: "finalReflection",
    prompt: "Before this activity, I thought success meant... Now I think success means..."
  }
];

const state = {
  currentWorld: 0,
  name: "",
  careerInterest: "",
  passions: [],
  strengths: [],
  worldNeeds: [],
  careers: [],
  patterns: "",
  timeline: {
    age18: "",
    age25: "",
    age40: "",
    semesterStep: ""
  },
  finalReflection: ""
};

const startBtn = document.getElementById("startBtn");
const saveInfoBtn = document.getElementById("saveInfoBtn");
const nextBtn = document.getElementById("nextBtn");
const downloadBtn = document.getElementById("downloadBtn");

startBtn.addEventListener("click", () => {
  document.getElementById("studentInfo").scrollIntoView({ behavior: "smooth" });
});

saveInfoBtn.addEventListener("click", () => {
  state.name = document.getElementById("studentName").value.trim();
  state.careerInterest = document.getElementById("careerInterest").value.trim();

  if (!state.name) {
    alert("Please enter your name before beginning.");
    return;
  }

  document.getElementById("studentInfo").classList.add("hidden");
  document.getElementById("quest").classList.remove("hidden");
  renderWorld();
});

nextBtn.addEventListener("click", () => {
  if (!saveCurrentWorld()) return;

  state.currentWorld++;

  if (state.currentWorld >= worlds.length) {
    showResults();
  } else {
    renderWorld();
  }
});

downloadBtn.addEventListener("click", () => {
  const text = document.getElementById("profileOutput").innerText;
  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "ikigai-profile.txt";
  link.click();
});

function renderWorld() {
  const world = worlds[state.currentWorld];

  document.getElementById("worldTitle").textContent = world.title;
  document.getElementById("worldDescription").textContent = world.description;
  document.getElementById("progressText").textContent = `World ${state.currentWorld + 1} of ${worlds.length}`;
  document.getElementById("progressFill").style.width = `${((state.currentWorld) / worlds.length) * 100}%`;

  const activityArea = document.getElementById("activityArea");
  activityArea.innerHTML = "";

  if (world.type === "choices") {
    activityArea.innerHTML = `<div class="choice-grid">${world.choices.map(choice => `
      <div class="choice-card" data-choice="${choice}">${choice}</div>
    `).join("")}</div>
    <p class="small">Choose at least three.</p>`;

    activityArea.querySelectorAll(".choice-card").forEach(card => {
      card.addEventListener("click", () => card.classList.toggle("selected"));
    });
  }

  if (world.type === "reflection") {
    activityArea.innerHTML = `
      <label>${world.prompt}</label>
      <textarea id="reflectionInput"></textarea>
    `;
  }

  if (world.type === "timeline") {
    activityArea.innerHTML = `
      <label>Age 18: Where are you and what are you learning?</label>
      <textarea id="age18"></textarea>

      <label>Age 25: What work, education, or lifestyle might you be pursuing?</label>
      <textarea id="age25"></textarea>

      <label>Age 40: What impact do you want to have?</label>
      <textarea id="age40"></textarea>

      <label>What can you start doing this semester?</label>
      <textarea id="semesterStep"></textarea>
    `;
  }

  document.getElementById("quest").scrollIntoView({ behavior: "smooth" });
}

function saveCurrentWorld() {
  const world = worlds[state.currentWorld];

  if (world.type === "choices") {
    const selected = [...document.querySelectorAll(".choice-card.selected")].map(card => card.dataset.choice);

    if (selected.length < 3) {
      alert("Please choose at least three options.");
      return false;
    }

    state[world.key] = selected;
  }

  if (world.type === "reflection") {
    const response = document.getElementById("reflectionInput").value.trim();

    if (!response) {
      alert("Please write a reflection before continuing.");
      return false;
    }

    state[world.key] = response;
  }

  if (world.type === "timeline") {
    const fields = ["age18", "age25", "age40", "semesterStep"];

    for (const field of fields) {
      const value = document.getElementById(field).value.trim();

      if (!value) {
        alert("Please complete all timeline questions.");
        return false;
      }

      state.timeline[field] = value;
    }
  }

  return true;
}

function showResults() {
  document.getElementById("quest").classList.add("hidden");
  document.getElementById("results").classList.remove("hidden");
  document.getElementById("progressFill").style.width = "100%";

  const profile = `
    <div class="profile-section">
      <h3>Student</h3>
      <p><strong>Name:</strong> ${state.name}</p>
      <p><strong>Course:</strong> PSY 1010</p>
      <p><strong>Initial Career Interest:</strong> ${state.careerInterest || "Not listed"}</p>
    </div>

    <div class="profile-section">
      <h3>What I Love</h3>
      <div class="badge-list">${state.passions.map(item => `<span>${item}</span>`).join("")}</div>
    </div>

    <div class="profile-section">
      <h3>What I Am Good At</h3>
      <div class="badge-list">${state.strengths.map(item => `<span>${item}</span>`).join("")}</div>
    </div>

    <div class="profile-section">
      <h3>What the World Needs</h3>
      <div class="badge-list">${state.worldNeeds.map(item => `<span>${item}</span>`).join("")}</div>
    </div>

    <div class="profile-section">
      <h3>Possible Future Pathways</h3>
      <div class="badge-list">${state.careers.map(item => `<span>${item}</span>`).join("")}</div>
    </div>

    <div class="profile-section">
      <h3>Patterns I Noticed</h3>
      <p>${state.patterns}</p>
    </div>

    <div class="profile-section">
      <h3>Future Timeline</h3>
      <p><strong>Age 18:</strong> ${state.timeline.age18}</p>
      <p><strong>Age 25:</strong> ${state.timeline.age25}</p>
      <p><strong>Age 40:</strong> ${state.timeline.age40}</p>
      <p><strong>This Semester:</strong> ${state.timeline.semesterStep}</p>
    </div>

    <div class="profile-section">
      <h3>Final Reflection</h3>
      <p>${state.finalReflection}</p>
    </div>

    <div class="profile-section">
      <h3>Personal Mission Statement Starter</h3>
      <p>I want to use my strengths in <strong>${state.strengths.slice(0,2).join(" and ")}</strong> to contribute to <strong>${state.worldNeeds.slice(0,2).join(" and ")}</strong>, while continuing to explore what gives my life meaning and purpose.</p>
    </div>
  `;

  document.getElementById("profileOutput").innerHTML = profile;
  document.getElementById("results").scrollIntoView({ behavior: "smooth" });
}
