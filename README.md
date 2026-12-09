# Olivier Charles Portfolio

ITC 240 Web Fluency, Fall 2026
Students: Olivier Charles (no partner)  |  UMB emails: Olivier.Charles001@umb.edu

## About this project

This is a one-page portfolio site about me. It is for a recruiter or manager who wants to see what I can do. It shows projects from my classes, a brochure from my internship, two of my own projects (Vera and Veris), my skills, my work and classes so far and a contact form.

## Live site

https://oldales.github.io/it240-portfolio/

## Features

**Dark mode button (FR1).** Event: click. When you click the button, JavaScript toggles the `dark` class on the body. Then it checks if the class is there and changes the button text to "Light mode" or "Dark mode".

**Projects from an array (FR2).** Event: none, it runs when the page loads. The projects are an array of objects, and `renderProjects` clears the container and builds one card per project with `createElement` and `appendChild`. The footer year comes from `new Date().getFullYear()`.

**Project filter (FR3).** Event: click. The code reads the clicked button's `data-category`, uses `filter` to keep only those projects and calls `renderProjects` again. The clicked button gets the `active` class and the others lose it.

**Contact form check (FR4).** Events: submit and input. On submit the code stops the reload, trims the inputs and checks them with if/else, then shows red errors or hides the form and shows a thank-you with your name. The input event updates the counter (like 25/200) as you type.

**Technical Skills button (FR5).** Event: click. Each card has its own `showingSkills` variable that starts as false. Clicking swaps the text between the description and the skills list made with `join(", ")`, and the card size does not change.

**Project pages (extra).** Event: hashchange. Each card links to an address like `#vera`. When the address changes, the code uses `find` to look for a project with that id, hides the sections and shows more text and pictures about that project. It is all still one HTML page.

## How to run it

1. Download or copy the `portfolio` folder.
2. Keep `index.html`, `styles.css`, `script.js` and the `images` folder together in that folder.
3. Open `index.html` in Google Chrome (double-click it or drag it into Chrome).
4. To see the phone view, press F12, then click the phone icon (device toolbar).

## Files

- `index.html`: the page structure. It has the header, the 6 content sections and the footer.
- `styles.css`: colors, fonts, the layout with flexbox, dark mode colors and the phone layout (`@media (max-width: 600px)`).
- `script.js`: the projects array, the 5 JavaScript features and the project pages.
- `images/`: my profile picture, one picture for each project, 5 pictures of my Rendever design steps and 3 more pictures of Vera.
- `README.md`: this file.

## What I learned

### Olivier Charles

I learned that HTML is only the structure and CSS does all the looks, so I can change the whole design without touching the HTML. Flexbox with `flex-wrap` made the cards go from 3 in a row on a laptop to 1 on a phone with very little code. I learned that the DOM is the page turned into objects, and `document` is the main one, which the browser makes for me. With `document.createElement("h3")` I can make a new tag, save it in a variable and put it on the page with `appendChild`. Array methods like `forEach`, `filter` and `find` let me go through my list of projects without writing the same code again for each one. Events tie it all together: a click, a submit or typing runs a function, and I use `textContent` instead of `innerHTML` so text from a user is never read as code.

## A problem I solved

### Olivier Charles

When I clicked "Technical Skills" on a card, the card got shorter or taller because the skills text is not the same length as the description. First I gave the cards a `min-height`, but on windows 800px wide or smaller the cards still changed size, because the images got taller or shorter with the card width. What fixed it was giving every image the same height (200px with `object-fit: contain`) and giving the cards a `min-height` big enough for the longest text. Now the cards stay the same size when you switch back and forth.

## Who did what

I worked alone, so there was no partner to split the work with. I put together the HTML, CSS, JavaScript, images and this README myself, with help from Claude Code as listed under Credits.

## Credits

- Profile picture (`images/profile.png`): my own photo.
- Project pictures: screenshots of my own class work (IT 240 Assignments 4, 8 and 9, my IT 370 Tableau dashboard, my IT 230L MySQL query results and my IT 246 Packet Tracer network), the output of my CS 210 Java program, and screenshots of Vera (on a TV and a phone) and Veris.
- Rendever pictures: my own designs from my internship, made in Canva with Rendever's logos and photos.
- Vera is my own version of dx.bi, an open-source app (GPL-3.0 license).
- AI tools: I used Claude Code (Anthropic) to help plan the page, write and check the HTML, CSS and JavaScript, make the project pictures, test the site at laptop and phone sizes, draft this README, write the code comments and explain how the code works to me.
- Other help: my class notes and the ITC 240 assignment handouts.
