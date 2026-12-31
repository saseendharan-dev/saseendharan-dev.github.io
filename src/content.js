// Everything personal on the site lives in this file.

// Project images currently load from the old portfolio. If you copy them into the
// public folder, change these to paths such as '/college.jpg'.
const old = 'https://sasee2001portfolio.netlify.app/assets/'

export const me = {
  name: 'Saseendharan',
  role: 'a Java full stack developer',
  tagline: 'I build logistics software with Spring Boot, PostgreSQL and Angular',
  city: 'Chennai',
  photo: '/profile.jpg',
  email: 'sasee.work@gmail.com',
  linkedin: 'https://www.linkedin.com/in/saseendharan-r2001',
  github: 'https://github.com/saseendharan-dev',
  whatsapp: 'https://wa.me/919843654519',
  // **double stars** underline a phrase
  about:
    "I build **logistics software** for sea freight, air freight and NVOCC, with 1.5+ years of experience. I work across the whole app, from **Spring Boot microservices** and PostgreSQL to Angular screens. So far I've completed 60+ tickets and worked **directly with customers** in Dubai.",
  footer: 'Java full stack developer who builds the whole app, front to back',
}

// The opening text of the About page
export const story = [
  "I'm Saseendharan, a **Java full stack developer** in Chennai. At Paragon Dynamics I work on logistics software for **sea freight, air freight and NVOCC**.",
  "I trained as a mechanical engineer, then moved into software. What carried over is **how I solve problems**: think it through, find the cause, then fix it. That has taken me through 60+ tickets, often working directly with customers.",
]

export const jobs = [
  {
    company: 'Paragon Dynamics', logo: '/paragon.png', dates: '1.5+ years', url: 'https://www.paragondynamics.in/',
    role: 'Java full stack developer',
    // icon: 'freight' | 'tickets' | 'customers'
    wins: [
      { icon: 'freight', title: 'Sea, air and NVOCC', text: 'Worked on software for the logistics domain, covering sea freight, air freight and NVOCC' },
      { icon: 'tickets', title: '60+ tickets completed', text: 'Worked through each problem logically, then found and delivered the solution' },
      { icon: 'customers', title: 'Customers in Dubai', text: 'Handled customers directly, from the first question to the fix' },
    ],
  },
]

export const education = [
  {
    place: 'M.I.E.T Engineering College', logo: 'M', dates: '2021 to 2024, Trichy',
    course: 'B.E. Mechanical', tags: ['Anna University', 'CGPA 7.43'],
  },
  {
    place: 'M.A.R Polytechnic College', logo: 'P', dates: '2017 to 2020, Trichy',
    course: 'Diploma, Mechanical', tags: ['CGPA 8.3'],
  },
  {
    place: 'Mukkulathor Higher Secondary School', logo: 'S', dates: '2016 to 2017, Thiruverumbur',
    course: 'SSLC', tags: ['74.2%'],
  },
]

export const projects = [
  { name: 'College', color: '#5b6bd6', line: 'Website for a college, with courses and facilities', url: 'https://funny-pegasus-caa077.netlify.app/', image: old + 'project1-DwFhuTuB.jpg',
    does: 'Shows the programmes, campus and student stories, with a contact form at the end.', stack: 'React and CSS, with smooth scrolling between sections', code: 'https://github.com/saseedev/collegewebapp' },
  { name: 'Food Delicious', color: '#f0503c', line: 'Food ordering site with a menu by category', url: 'https://food-delicious776.netlify.app/', image: old + 'foodcc-JigXoPGr.jpg',
    does: 'Pick a category to browse dishes, add them to a cart, then go on to place an order.', stack: 'React, React Router and CSS', code: 'https://github.com/saseedev/Foodweb' },
  { name: 'Laptop Best', color: '#b98a00', line: 'Laptop shop with products grouped by brand', url: 'https://laptop-war.netlify.app/', image: old + 'lapcover1-Dqgh64_R.jpg',
    does: 'Lists laptops from HP, Lenovo, Apple and Samsung, with a search box and customer reviews.', stack: 'HTML, CSS, JavaScript and Bootstrap' },
  { name: 'Spotify clone', color: '#1a9e4b', line: 'The Spotify web player, rebuilt', url: 'https://spotify-clone-saki2001.netlify.app/', image: old + 'project_4-BOWlt3FB.jpg',
    does: 'Browse charts, open an album page and control playback from the bar at the bottom.', stack: 'React, React Router and Tailwind CSS', code: 'https://github.com/saseedev/Spotifyclone' },
  { name: 'Nostra', color: '#8a5a78', line: 'Fashion store with a browsable collection', url: 'https://nostraaweb.netlify.app/', image: old + 'project-5-C7C3xXrV.png',
    does: 'A home page with new arrivals and most wanted items, plus separate collection and contact pages.', stack: 'HTML, CSS and JavaScript', code: 'https://github.com/saseedev/shopweb' },
]

export const folders = [
  {
    label: 'GitHub', title: 'Read the code', icon: 'git',
    items: [
      { title: 'College web app', url: 'https://github.com/saseedev/collegewebapp' },
      { title: 'Food web', url: 'https://github.com/saseedev/Foodweb' },
      { title: 'Spotify clone', url: 'https://github.com/saseedev/Spotifyclone' },
      { title: 'Shop web', url: 'https://github.com/saseedev/shopweb' },
    ],
  },
  {
    label: 'Live sites', title: 'Try them out', icon: 'html',
    items: [
      { title: 'Food Delicious', url: 'https://food-delicious776.netlify.app/' },
      { title: 'Laptop Best', url: 'https://laptop-war.netlify.app/' },
      { title: 'Nostra', url: 'https://nostraaweb.netlify.app/' },
      { title: 'College', url: 'https://funny-pegasus-caa077.netlify.app/' },
    ],
  },
]

export const services = [
  {
    title: 'Back end', text: 'REST APIs and microservices in Java and Spring Boot',
    file: 'OrderController.java',
    code: '@GetMapping("/orders/{id}")\npublic Order find(\n    @PathVariable Long id) {\n  return orders.findById(id);\n}',
  },
  {
    title: 'Database', text: 'PostgreSQL tables, relations and queries that fit the app',
    file: 'orders.sql',
    code: 'select c.name, sum(o.total)\nfrom orders o\njoin customers c\n  on c.id = o.customer_id\ngroup by c.name;',
  },
  {
    title: 'Front end', text: 'Responsive pages in Angular, JavaScript, HTML, CSS and Bootstrap',
    file: 'orders.js',
    code: "const res = await fetch(\n  '/api/orders');\nconst orders = await res.json();\n\nrender(orders);",
  },
]

export const skills = ['java', 'spring', 'micro', 'postgres', 'angular', 'js', 'html', 'css', 'bootstrap', 'git', 'eclipse', 'vscode', 'claude', 'cursor']

export const certificates = [
  { title: 'Front end developer', dates: 'April to June 2024' },
  { title: 'Back end developer', dates: 'August to December 2024' },
]
