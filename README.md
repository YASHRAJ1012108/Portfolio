<div align="center">

<img src="public/photo.jpg" alt="Yashraj Rathod" width="160">

<h1>Yashraj Rathod | Developer Portfolio</h1>

<p>Python, AI/ML and Full-Stack Developer. Computer Science undergraduate at LJ University, Ahmedabad.</p>

<p>
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" alt="React 18">
  <img src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white" alt="Vite 5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 3">
  <img src="https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel" alt="Vercel">
</p>

<p>
  <a href="https://YOUR-SITE.vercel.app"><b>Live site</b></a> |
  <a href="https://www.linkedin.com/in/yashrajrathod-8a71652b8"><b>LinkedIn</b></a> |
  <a href="mailto:rathodyashraj2004@gmail.com"><b>Email</b></a>
</p>

</div>

<h2>Features</h2>

<ul>
  <li>Responsive layout with light and dark themes</li>
  <li>Project filtering, skills, education and hackathon timeline</li>
  <li>Latest repositories loaded from the GitHub API</li>
  <li>Downloadable resume</li>
  <li>Contact form that verifies the sender's email with a one-time code</li>
  <li>Scroll progress bar, typing headline and cursor ring</li>
</ul>

<h2>Tech stack</h2>

<table>
  <tr><th>Area</th><th>Tools</th></tr>
  <tr><td>Frontend</td><td>React, Vite, Tailwind CSS, Framer Motion, Lucide icons</td></tr>
  <tr><td>Backend</td><td>Vercel serverless function, Nodemailer</td></tr>
  <tr><td>Hosting</td><td>Vercel</td></tr>
</table>

<h2>Run locally</h2>

```bash
git clone https://github.com/YASHRAJ1012108/yashraj-portfolio.git
cd yashraj-portfolio
npm install
npm run dev
```

<p>To test the contact form, copy <code>.env.example</code> to <code>.env.local</code>, fill in the values and run <code>npx vercel dev</code>.</p>

<h2>Environment variables</h2>

<table>
  <tr><th>Name</th><th>Purpose</th></tr>
  <tr><td><code>GMAIL_USER</code></td><td>Gmail address that sends and receives messages</td></tr>
  <tr><td><code>GMAIL_APP_PASSWORD</code></td><td>Google App Password for that account</td></tr>
  <tr><td><code>OTP_SECRET</code></td><td>Long random text used to sign verification codes</td></tr>
</table>

<h2>Project structure</h2>

```
api/contact.js     Email verification and sending
public/            Photo, logo, resume
src/App.jsx        Page layout
src/Contact.jsx    Contact form
src/data.js        Editable content
```
