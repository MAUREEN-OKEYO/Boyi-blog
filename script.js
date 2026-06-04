// ── 1. BLOG POSTS DATA ───────────────────────────────────────
// This is where all your blog posts live.
// To add a new post, just copy one object and fill in your details.

let posts = [
  {
    id: 1,
    title: "How I Built My First Weather App",
    tag: "Project",
    date: "June 4, 2025",
    summary: "I built a weather app using only HTML, CSS and JavaScript. Here is what I learned along the way.",
    body: `
      <p>A few weeks ago, I decided to build a weather app from scratch using plain HTML, CSS, and JavaScript. No frameworks, no tutorials — just me, the browser, and a lot of trial and error.</p>
      <p>The app uses the Open-Meteo API to fetch real weather data based on your location. The browser asks for your GPS coordinates, sends them to the API, and displays the result on a simple card.</p>
      <p>The hardest part was understanding how <strong>async/await</strong> works. I kept getting errors because I was trying to use data before it had finished loading. Once I understood that fetching data takes time and you have to wait for it, everything clicked.</p>
      <p>The biggest lesson? Start simple. I tried to add too many features at once and got confused. Once I stripped it back to just the basics — location, temperature, condition — it all came together much faster.</p>
      <p>If you are a beginner, just start building. You will break things, and that is completely fine. That is how you learn.</p>
    `
  },
  {
    id: 2,
    title: "What Nobody Tells You About IT Attachment",
    tag: "Life",
    date: "May 20, 2025",
    summary: "Finding an internship as an IT student in Kenya is harder than the coursework. Here is my honest experience.",
    body: `
      <p>When my university announced it was time for industrial attachment, I thought it would be easy. I was wrong.</p>
      <p>I applied to over ten organizations — hospitals, government offices, tech companies. Most never replied. A few said they were not taking attachees. One asked me to bring a printed letter, two passport photos, and a recommendation from my HOD. Just for an interview.</p>
      <p>But here is what surprised me: the experience I got from the organizations that did accept me was genuinely valuable. I learned things in two weeks that my coursework had not covered in a full semester.</p>
      <p>My advice to fellow students: apply early, apply widely, and do not take the rejections personally. Every "no" is just redirecting you somewhere better.</p>
      <p>Also — write a proper cover letter. It makes a bigger difference than you think.</p>
    `
  },
  {
    id: 3,
    title: "5 Linux Commands Every IT Student Should Know",
    tag: "Tech",
    date: "May 5, 2025",
    summary: "Linux seemed scary at first. Then I started using these five commands and everything changed.",
    body: `
      <p>When I first opened a Linux terminal, I stared at the blank screen and had absolutely no idea what to do. It felt like a completely different world from Windows.</p>
      <p>After a full semester of Unix/Linux, here are the five commands that changed how I think about computers:</p>
      <p><strong>1. ls -la</strong> — Lists all files in a folder, including hidden ones. You will use this constantly.</p>
      <p><strong>2. chmod</strong> — Controls who can read, write, or run a file. Once you understand permissions, a lot of security concepts start making sense.</p>
      <p><strong>3. grep</strong> — Searches inside files for specific text. Incredibly useful when debugging or reading log files.</p>
      <p><strong>4. ps aux</strong> — Shows all running processes. Great for seeing what is happening on a system at any moment.</p>
      <p><strong>5. man</strong> — Opens the manual for any command. If you are stuck, type man followed by the command name. The answer is usually in there.</p>
      <p>Linux is not scary once you start using it regularly. Give it two weeks and it will feel completely natural.</p>
    `
  }
];


// ── 2. PAGE NAVIGATION ────────────────────────────────────────
// This function shows one page and hides all the others.

function showPage(pageName) {
  // List of all page IDs
  let allPages = ["home", "blog", "post", "about", "contact"];

  // Hide every page
  for (let i = 0; i < allPages.length; i++) {
    document.getElementById(allPages[i]).classList.add("hidden");
  }

  // Show the one we want
  document.getElementById(pageName).classList.remove("hidden");

  // Scroll back to top when switching pages
  window.scrollTo(0, 0);

  // Highlight the active nav link
  updateActiveNav(pageName);
}


// ── 3. HIGHLIGHT ACTIVE NAV LINK ──────────────────────────────

function updateActiveNav(pageName) {
  // Remove active class from all links
  let allLinks = document.querySelectorAll(".nav-links a");
  for (let i = 0; i < allLinks.length; i++) {
    allLinks[i].classList.remove("active");
  }

  // Add active class to the matching link
  let navMap = {
    home:    0,
    blog:    1,
    post:    1, // blog post counts as blog
    about:   2,
    contact: 3
  };

  let index = navMap[pageName];
  if (index !== undefined) {
    allLinks[index].classList.add("active");
  }
}


// ── 4. BUILD A POST CARD ──────────────────────────────────────
// This creates the HTML for one post card and returns it.

function createPostCard(post) {
  let card = document.createElement("div");
  card.className = "post-card";

  card.innerHTML = `
    <span class="post-tag">${post.tag}</span>
    <h3>${post.title}</h3>
    <p>${post.summary}</p>
    <span class="post-date">${post.date}</span>
  `;

  // When the card is clicked, open that post
  card.onclick = function () {
    openPost(post.id);
  };

  return card;
}


// ── 5. LOAD POSTS INTO THE HOME AND BLOG PAGES ────────────────

function loadPosts() {
  let homeContainer = document.getElementById("homePosts");
  let blogContainer = document.getElementById("allPosts");

  for (let i = 0; i < posts.length; i++) {
    let post = posts[i];

    // Home page shows only the 2 most recent posts
    if (i < 2) {
      homeContainer.appendChild(createPostCard(post));
    }

    // Blog page shows all posts
    blogContainer.appendChild(createPostCard(post));
  }
}


// ── 6. OPEN A SINGLE POST ─────────────────────────────────────
// Finds the post by its ID, fills in the content, and shows it.

function openPost(postId) {
  // Find the post with the matching ID
  let post = null;
  for (let i = 0; i < posts.length; i++) {
    if (posts[i].id === postId) {
      post = posts[i];
    }
  }

  // If post not found, do nothing
  if (post === null) return;

  // Fill in the post content
  let postContent = document.getElementById("postContent");
  postContent.innerHTML = `
    <h2>${post.title}</h2>
    <p class="post-meta">${post.tag} · ${post.date}</p>
    <div class="post-body">${post.body}</div>
  `;

  // Show the post page
  showPage("post");
}


// ── 7. CONTACT FORM SUBMIT ────────────────────────────────────
// Checks that the fields are filled in, then shows a thank you message.

function submitContact() {
  let name    = document.getElementById("contactName").value.trim();
  let email   = document.getElementById("contactEmail").value.trim();
  let message = document.getElementById("contactMessage").value.trim();

  // Check that nothing is empty
  if (name === "" || email === "" || message === "") {
    alert("Please fill in all fields before sending.");
    return;
  }

  // Clear the form
  document.getElementById("contactName").value = "";
  document.getElementById("contactEmail").value = "";
  document.getElementById("contactMessage").value = "";

  // Show the thank you message
  let feedback = document.getElementById("contactFeedback");
  feedback.classList.remove("hidden");

  // Hide the thank you message after 4 seconds
  setTimeout(function () {
    feedback.classList.add("hidden");
  }, 4000);
}


// ── 8. START THE BLOG ─────────────────────────────────────────

loadPosts();
showPage("home");
