// Project data: each object becomes one card on the page
const projects = [
  {
    title: "Harbor Books Page",
    description: "A responsive page for a small bookstore. The cards sit in a row on a laptop and stack on a phone.",
    category: "Design",
    image: "images/harbor-books.png",
    skills: ["HTML", "CSS Flexbox", "Media queries"]
  },
  {
    title: "Study Planner",
    description: "A planner that builds a list of study tasks from a JavaScript array and fades out the tasks that are done.",
    category: "Web",
    image: "images/study-planner.png",
    skills: ["JavaScript functions", "Arrays of objects", "DOM createElement"]
  },
  {
    title: "Campus Events Board",
    description: "An events page with category filters, a details button on each card and a form to suggest a new event.",
    category: "Web",
    image: "images/events-board.png",
    skills: ["JavaScript events", "Array filter", "Form validation"]
  },
  {
    title: "Sales Dashboard",
    description: "A Tableau dashboard of store sales by sub-category and by month, with region and segment filters.",
    category: "Data",
    image: "images/dashboard.png",
    skills: ["Tableau", "Dashboard filters", "Bar and line charts"]
  },
  {
    title: "Guitar Shop SQL Queries",
    description: "SQL queries on a sample guitar shop database that answer questions with subqueries instead of joins.",
    category: "Data",
    image: "images/sql-queries.png",
    skills: ["MySQL", "SQL subqueries", "MySQL Workbench"]
  },
  {
    title: "Vera",
    description: "My own version of an open-source app for browsing movies and shows. It runs on computers, phones and TVs.",
    category: "Web",
    image: "images/vera.png",
    skills: ["JavaScript", "Android app", "Git and GitHub"]
  },
  {
    title: "Veris",
    description: "A research app that collects news and market data, saves it in databases and shows how it connects.",
    category: "Backend",
    image: "images/veris.png",
    skills: ["Python", "PostgreSQL", "Neo4j"]
  },
  {
    title: "Subnet Network",
    description: "A network for my networking class with one router, three switches and nine PCs split into two subnets.",
    category: "Backend",
    image: "images/network.png",
    skills: ["Cisco Packet Tracer", "IP subnetting", "Routers and switches"]
  },
  {
    title: "Percolation Simulator",
    description: "A Java program that opens random squares in a grid until water can flow from top to bottom.",
    category: "Backend",
    image: "images/percolation.png",
    skills: ["Java", "Union-find", "Simulation"]
  }
];

const projectContainer = document.getElementById("project-container");

// FR2 Projects built from an array
// Event: none (runs when the page loads)
// Clears the container, then builds one card for each project in the list.
// FR5 Technical Skills button (event: click) is also built here, on each card.
function renderProjects(projectList) {
  projectContainer.textContent = "";

  projectList.forEach((project) => {
    const card = document.createElement("article");
    card.classList.add("card");

    const image = document.createElement("img");
    image.src = project.image;
    image.alt = "Screenshot of the " + project.title + " project";
    image.width = 400;
    image.height = 250;

    const title = document.createElement("h3");
    title.textContent = project.title;

    const tag = document.createElement("span");
    tag.textContent = project.category;
    tag.classList.add("tag");

    const description = document.createElement("p");
    description.textContent = project.description;

    const skillsButton = document.createElement("button");
    skillsButton.type = "button";
    skillsButton.textContent = "Technical Skills";

    // FR5 Technical Skills button
    // Event: click
    // Swaps the description for the skills line, and back on the next click.
    let showingSkills = false;
    skillsButton.addEventListener("click", () => {
      if (showingSkills === false) {
        description.textContent = "Technical Skills: " + project.skills.join(", ");
        skillsButton.textContent = "Description";
        showingSkills = true;
      } else {
        description.textContent = project.description;
        skillsButton.textContent = "Technical Skills";
        showingSkills = false;
      }
    });

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(tag);
    card.appendChild(description);
    card.appendChild(skillsButton);
    projectContainer.appendChild(card);
  });
}

renderProjects(projects);

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// FR1 Dark mode toggle
// Event: click
// Adds or removes the dark class on body and changes the button text to match.
const darkModeButton = document.getElementById("dark-mode-button");

darkModeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    darkModeButton.textContent = "Light mode";
  } else {
    darkModeButton.textContent = "Dark mode";
  }
});

// FR3 Category filter buttons
// Event: click
// Shows only the projects in the clicked category and marks that button as active.
const filterButtons = document.querySelectorAll(".filter-button");

filterButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const category = event.target.dataset.category;

    let list = projects;
    if (category !== "all") {
      list = projects.filter((project) => project.category === category);
    }
    renderProjects(list);

    filterButtons.forEach((otherButton) => {
      otherButton.classList.remove("active");
    });
    event.target.classList.add("active");
  });
});

// FR4 Contact form validation and live counter
// Events: submit and input
// Checks each field when Send is pressed, and counts message characters as you type.
const contactForm = document.getElementById("contact-form");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const messageBox = document.getElementById("message");
const counter = document.getElementById("counter");
const thankYou = document.getElementById("thank-you");

// Returns true when the email has an @ and at least one dot after it
function isValidEmail(email) {
  const atIndex = email.indexOf("@");
  return atIndex !== -1 && email.lastIndexOf(".") > atIndex;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = messageBox.value.trim();

  // Clear old messages before checking again
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";

  let isValid = true;

  if (name === "") {
    nameError.textContent = "Please enter your name.";
    isValid = false;
  }

  if (email === "") {
    emailError.textContent = "Please enter your email.";
    isValid = false;
  } else if (isValidEmail(email) === false) {
    emailError.textContent = "Please enter an email like name@example.com.";
    isValid = false;
  }

  if (message === "") {
    messageError.textContent = "Please enter a message.";
    isValid = false;
  } else if (message.length < 20) {
    messageError.textContent = "Your message needs at least 20 characters.";
    isValid = false;
  }

  if (isValid) {
    contactForm.classList.add("hidden");
    thankYou.textContent = `Thank you, ${name}! Your message was received.`;
    thankYou.classList.remove("hidden");
  }
});

messageBox.addEventListener("input", () => {
  counter.textContent = `${messageBox.value.length}/200`;
});
