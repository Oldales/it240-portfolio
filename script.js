// Olivier Charles, IT 240 final project

// array of objects, each project turns into one card on the page
// details is the extra text and pictures for that projects own page
const projects = [
  {
    id: "rendever",
    title: "Rendever Brochure",
    description: "A brochure I designed during my internship at Rendever, a virtual reality company for older adults.",
    category: "Design",
    image: "images/rendever.png",
    skills: ["Canva", "Page layout", "Brand colors and fonts"],
    details: [
      {
        heading: "Step 1: First draft",
        text: "I started with a flyer that shows people how to set up their headset and tablet. All three steps were there, but the text was too small, the black Wi-Fi logo did not match and part of the title was hard to read.",
        image: "images/rendever-1.png",
        alt: "First draft of the flyer with small text and a black Wi-Fi logo",
        width: 499,
        height: 647
      },
      {
        heading: "Step 2: Fixing the flyer",
        text: "I made the title and pictures bigger, put every step in its own bubble and changed the Wi-Fi logo to match the Rendever colors. I was still working on it here, so the title for step 2 is missing.",
        image: "images/rendever-2.png",
        alt: "Second version of the flyer with a bigger title and a new Wi-Fi icon",
        width: 677,
        height: 875
      },
      {
        heading: "Step 3: A cleaner look",
        text: "Next I made a page about the help desk. I used a white background with a wave at the top and one big photo, so it was easier to read.",
        image: "images/rendever-3.png",
        alt: "Help desk page with a wave at the top and a photo of a person using a headset",
        width: 677,
        height: 563
      },
      {
        heading: "Final version: the cover",
        text: "I used that cleaner look for the final brochure, made for a senior living community called RiverSpring Living. This is the front and the back.",
        image: "images/rendever-4.png",
        alt: "Front and back cover of the final brochure",
        width: 813,
        height: 628
      },
      {
        heading: "Final version: the inside",
        text: "The inside tells families about the program. The study results are big numbers, and the things you can do in VR are short lists with photos.",
        image: "images/rendever-5.png",
        alt: "Inside pages of the final brochure",
        width: 813,
        height: 628
      }
    ]
  },
  {
    id: "harbor-books",
    title: "Harbor Books Page",
    description: "A responsive page for a small bookstore. The cards sit in a row on a laptop and stack on a phone.",
    category: "Design",
    image: "images/harbor-books.png",
    skills: ["HTML", "CSS Flexbox", "Media queries"],
    details: [
      {
        heading: "What it is",
        text: "This is a home page for a made-up bookstore called Harbor Books. It has a top bar with links and four cards for new books, used books, kids and the book club.",
        image: "images/harbor-books.png",
        alt: "Harbor Books page with a top bar and four cards",
        width: 800,
        height: 500
      },
      {
        heading: "How I made it",
        text: "I used flexbox to put the name on the left, the links on the right and the cards in a row. A media query stacks the top bar when the screen is 600px wide or less, and the cards wrap when they run out of room."
      }
    ]
  },
  {
    id: "study-planner",
    title: "Study Planner",
    description: "A planner that builds a list of study tasks from a JavaScript array and fades out the tasks that are done.",
    category: "Web",
    image: "images/study-planner.png",
    skills: ["JavaScript functions", "Arrays of objects", "DOM createElement"],
    details: [
      {
        heading: "What it is",
        text: "This page lists study tasks with the class and the hours each one takes. Tasks that are done are faded and crossed out.",
        image: "images/study-planner.png",
        alt: "Study Planner page with a list of tasks",
        width: 800,
        height: 500
      },
      {
        heading: "How I made it",
        text: "The tasks are objects in an array. One function builds one list item, and another function clears the list and adds an item for every task. I also used map and filter to get the titles, the tasks that are left and the tasks that take 3 hours or more."
      }
    ]
  },
  {
    id: "events-board",
    title: "Campus Events Board",
    description: "An events page with category filters, a details button on each card and a form to suggest a new event.",
    category: "Web",
    image: "images/events-board.png",
    skills: ["JavaScript events", "Array filter", "Form validation"],
    details: [
      {
        heading: "What it is",
        text: "This page shows campus events as cards. You can filter them by Career, Social or Study, and the Details button on a card switches between the time and the place.",
        image: "images/events-board.png",
        alt: "Campus Events Board with filter buttons and event cards",
        width: 800,
        height: 500
      },
      {
        heading: "How I made it",
        text: "My class gave us the starter code for the cards, and I wrote the filter buttons and fixed a click bug. Clicking Details also saved the event by accident, because the click went through to the card. I fixed it with stopPropagation."
      }
    ]
  },
  {
    id: "sales-dashboard",
    title: "Sales Dashboard",
    description: "A Tableau dashboard of store sales by sub-category and by month, with region and segment filters.",
    category: "Data",
    image: "images/dashboard.png",
    skills: ["Tableau", "Dashboard filters", "Bar and line charts"],
    details: [
      {
        heading: "What it is",
        text: "This dashboard shows sales for a sample store. The bars show which products sell the most, and the lines show sales for each month.",
        image: "images/dashboard.png",
        alt: "Tableau dashboard with a bar chart and a line chart",
        width: 800,
        height: 500
      },
      {
        heading: "What it shows",
        text: "Phones and chairs sell the most, at about $330,000 each. The bar colors show profit, so you can see that tables sell well but lose money. The Region and Segment filters let you look at one part of the store."
      }
    ]
  },
  {
    id: "sql-queries",
    title: "Guitar Shop SQL Queries",
    description: "SQL queries on a sample guitar shop database that answer questions with subqueries instead of joins.",
    category: "Data",
    image: "images/sql-queries.png",
    skills: ["MySQL", "SQL subqueries", "MySQL Workbench"],
    details: [
      {
        heading: "What it is",
        text: "These are queries on a sample database for a guitar shop. The picture is the result of one query, which finds every product that someone has ordered.",
        image: "images/sql-queries.png",
        alt: "Table of guitar shop products and prices",
        width: 800,
        height: 500
      },
      {
        heading: "How I made it",
        text: "I could not use joins, so I used a query inside another query. One finds products with a bigger discount than average, and another finds the newest order for each customer."
      }
    ]
  },
  {
    id: "vera",
    title: "Vera",
    description: "My own version of an open-source app for browsing movies and shows. It runs on computers, phones and TVs.",
    category: "Web",
    image: "images/vera.png",
    skills: ["JavaScript", "Android app", "Git and GitHub"],
    details: [
      {
        heading: "What it is",
        text: "Vera is an app for browsing movies and shows. It started as an open-source app called dx.bi, and I am changing it into my own version."
      },
      {
        heading: "Home page on a TV",
        text: "On a TV you use a remote, so the menu is across the top and the buttons and pictures are big.",
        image: "images/vera-tv-home.jpg",
        alt: "Vera home page on a TV with a big movie picture, Play and More Info buttons and a Continue watching row",
        width: 640,
        height: 360
      },
      {
        heading: "Home page on a phone",
        text: "On a phone you use your thumb, so the menu moves to the bottom and the movie picture is tall.",
        image: "images/vera-phone-home.jpg",
        alt: "Vera home page on a phone with a tall movie poster and a menu at the bottom",
        width: 207,
        height: 460
      },
      {
        heading: "Movie page on a phone",
        text: "Tap a movie to see its page. Scroll down for the cast, the trailers and more movies like it.",
        image: "images/vera-phone-movie.jpg",
        alt: "Vera movie page on a phone for Wildwood, with a Play button, the cast, trailers and similar movies",
        width: 581,
        height: 400
      },
      {
        heading: "How it is built",
        text: "Most of it is JavaScript, with Kotlin for Android and Swift for iPhone. It runs on Windows, Android phones, Android TV and iPhone, and I keep track of my changes with Git."
      }
    ]
  },
  {
    id: "veris",
    title: "Veris",
    description: "A research app that collects news and market data, saves it in databases and shows how it connects.",
    category: "Backend",
    image: "images/veris.png",
    skills: ["Python", "PostgreSQL", "Neo4j"],
    details: [
      {
        heading: "What it is",
        text: "Veris is my own research app. It collects news, company filings and market data so I can search it all in one place.",
        image: "images/veris.png",
        alt: "Veris dashboard with a map of connected dots",
        width: 800,
        height: 500
      },
      {
        heading: "How it is built",
        text: "It is written in Python. The articles are saved in PostgreSQL, and Neo4j saves how people, companies and policies connect. Each dot in the picture is one of those things. The dashboard is made with Streamlit."
      }
    ]
  },
  {
    id: "subnet-network",
    title: "Subnet Network",
    description: "A network for my networking class with one router, three switches and nine PCs split into two subnets.",
    category: "Backend",
    image: "images/network.png",
    skills: ["Cisco Packet Tracer", "IP subnetting", "Routers and switches"],
    details: [
      {
        heading: "What it is",
        text: "This is a small network I built in Packet Tracer for my networking class. One router connects two groups of PCs, called LAN 1 and LAN 2.",
        image: "images/network.png",
        alt: "Network with one router, three switches and nine PCs",
        width: 800,
        height: 500
      },
      {
        heading: "How it works",
        text: "I split the 192.168.1.0 network into smaller /28 subnets, and each one has room for 14 devices. LAN 1 is 192.168.1.0/28 with 3 PCs, and LAN 2 is 192.168.1.16/28 with 6 PCs on two switches."
      }
    ]
  },
  {
    id: "percolation",
    title: "Percolation Simulator",
    description: "A Java program that opens random squares in a grid until water can flow from top to bottom.",
    category: "Backend",
    image: "images/percolation.png",
    skills: ["Java", "Union-find", "Simulation"],
    details: [
      {
        heading: "What it is",
        text: "This Java program starts with a 20 by 20 grid where every square is blocked. It opens random squares until there is a path from the top to the bottom.",
        image: "images/percolation.png",
        alt: "Grid of open and blocked squares",
        width: 800,
        height: 500
      },
      {
        heading: "How it works",
        text: "The program uses union-find, which is a fast way to check if two squares are connected. In the run in the picture, it took 256 open squares out of 400 before the water got through."
      }
    ]
  }
];

const projectContainer = document.getElementById("project-container");

// ---------- FR2 Projects from an array ----------
// Event: none, it runs when the page loads
// clears the old cards first then makes one card for each project in the list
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

    // makes the title a link like #vera so it opens that projects page
    const title = document.createElement("h3");
    const titleLink = document.createElement("a");
    titleLink.textContent = project.title;
    titleLink.href = "#" + project.id;
    titleLink.classList.add("card-link");
    title.appendChild(titleLink);

    const tag = document.createElement("span");
    tag.textContent = project.category;
    tag.classList.add("tag");

    const description = document.createElement("p");
    description.textContent = project.description;

    const skillsButton = document.createElement("button");
    skillsButton.type = "button";
    skillsButton.textContent = "Technical Skills";

    // ---------- FR5 Technical Skills button ----------
    // Event: click
    // switches the description to my skills, click again and it switches back
    let showingSkills = false;
    skillsButton.addEventListener("click", () => {
      if (showingSkills === false) {
        // join turns the skills array into one line of text
        description.textContent = "Technical Skills: " + project.skills.join(", ");
        skillsButton.textContent = "Description";
        showingSkills = true;
      } else {
        description.textContent = project.description;
        skillsButton.textContent = "Technical Skills";
        showingSkills = false;
      }
    });

    // puts all the pieces in the card then puts the card on the page
    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(tag);
    card.appendChild(description);
    card.appendChild(skillsButton);
    projectContainer.appendChild(card);
  });
}

renderProjects(projects);

// ---------- Extra: project pages ----------
// Event: hashchange, it runs when the part after the # in the link changes
// if its a project like #vera it hides the main page and shows that projects page
const projectPage = document.getElementById("project-page");
const sections = document.querySelectorAll("section");

// makes one thing with text in it and puts it on the project page so i dont have to retype it
function addToProjectPage(tagName, text) {
  const element = document.createElement(tagName);
  element.textContent = text;
  projectPage.appendChild(element);
  return element;
}

// clears the last project then builds the page for this one
function renderProjectPage(project) {
  projectPage.textContent = "";

  const backLink = addToProjectPage("a", "Back to projects");
  backLink.href = "#projects";
  backLink.classList.add("button-link");

  addToProjectPage("h2", project.title);
  addToProjectPage("p", project.description);

  project.details.forEach((detail) => {
    addToProjectPage("h3", detail.heading);
    addToProjectPage("p", detail.text);

    // some parts dont have a picture so i check first
    if (detail.image) {
      const picture = addToProjectPage("img", "");
      picture.src = detail.image;
      picture.alt = detail.alt;
      picture.width = detail.width;
      picture.height = detail.height;
    }
  });

  addToProjectPage("h3", "Technical skills");
  addToProjectPage("p", project.skills.join(", "));
}

function showPage() {
  // slice(1) cuts off the # so #vera turns into vera
  const id = location.hash.slice(1);
  // find looks for the project with that id
  const project = projects.find((item) => item.id === id);

  if (project) {
    renderProjectPage(project);
    sections.forEach((section) => section.classList.add("hidden"));
    projectPage.classList.remove("hidden");
    window.scrollTo(0, 0);
  } else if (projectPage.classList.contains("hidden") === false) {
    // its not a project so bring the main page back and go to the right section
    sections.forEach((section) => section.classList.remove("hidden"));
    projectPage.classList.add("hidden");
    const target = document.getElementById(id) || document.getElementById("projects");
    target.scrollIntoView();
  }
}

window.addEventListener("hashchange", showPage);
// run it once at the start in case the link already has a project in it
showPage();

// footer year, gets it from the date so i never have to change it
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- FR1 Dark mode button ----------
// Event: click
// puts the dark class on the body or takes it off, then changes the button text
// the css does the colors
const darkModeButton = document.getElementById("dark-mode-button");

darkModeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    darkModeButton.textContent = "Light mode";
  } else {
    darkModeButton.textContent = "Dark mode";
  }
});

// ---------- FR3 Filter buttons ----------
// Event: click
// only shows the projects in the category you clicked
const filterButtons = document.querySelectorAll(".filter-button");

filterButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    // gets the category from data-category in the html
    const category = event.target.dataset.category;

    let list = projects;
    if (category !== "all") {
      // filter keeps only the projects that match
      list = projects.filter((project) => project.category === category);
    }
    renderProjects(list);

    // takes active off all the buttons then puts it on the one you clicked
    filterButtons.forEach((otherButton) => {
      otherButton.classList.remove("active");
    });
    event.target.classList.add("active");
  });
});

// ---------- FR4 Contact form ----------
// Events: submit and input
// checks the boxes when you press Send and counts the characters as you type
const contactForm = document.getElementById("contact-form");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const messageBox = document.getElementById("message");
const counter = document.getElementById("counter");
const thankYou = document.getElementById("thank-you");

// true if theres an @ and a dot after it, -1 means it didnt find an @
function isValidEmail(email) {
  const atIndex = email.indexOf("@");
  return atIndex !== -1 && email.lastIndexOf(".") > atIndex;
}

contactForm.addEventListener("submit", (event) => {
  // stops the page from reloading when you press Send
  event.preventDefault();

  // trim cuts the spaces off so a name thats only spaces counts as empty
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = messageBox.value.trim();

  // clear the old messages first so they dont stay from the last try
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";

  // stays true unless one of the boxes is wrong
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

  // everything is good so hide the form and say thanks with their name
  if (isValid) {
    contactForm.classList.add("hidden");
    thankYou.textContent = `Thank you, ${name}! Your message was received.`;
    thankYou.classList.remove("hidden");
  }
});

// runs every time you type and updates the counter
messageBox.addEventListener("input", () => {
  counter.textContent = `${messageBox.value.length}/200`;
});
