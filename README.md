# Web Development Laboratory

A collection of five front-end web development practicals completed for **Web Development: HTML, CSS, and JavaScript** (`RU-100-01-00002-V2`) at **Rungta International Skills University, Bhilai**. Each unit is organized as a standalone project covering core HTML fundamentals through JavaScript DOM programming and static site deployment.

## Author

| | |
| :--- | :--- |
| **Name** | Nikhil Kumar Sahu |
| **ERP Number** | `RU-26-00894` |
| **Program** | B.Tech in Computer Science and Engineering (AI/ML) |
| **Semester** | 1st Year – 1st Semester (Session 2026–2027) |
| **Institution** | Rungta International Skills University, Bhilai |
| **Location** | Bhilai, Chhattisgarh |
| **Email** | [nikhil.kumar.sahu@rungta.org](mailto:nikhil.kumar.sahu@rungta.org) · [nikhilkumarsahu0501@gmail.com](mailto:nikhilkumarsahu0501@gmail.com) |
| **Live Portfolio (Unit 5):** | https://nikhil-kumarsahu.github.io/RU-26-00894-web/Unit-5/|

## Practicals

| Unit | Project | Stack | Description | Source |
| :--- | :--- | :--- | :--- | :--- |
| **Unit 1** | Personal Profile Webpage | HTML5 | Semantic profile page with biography, ordered list of qualifications, text formatting, and contact details. | [`Unit-1/`](Unit-1/index.html) |
| **Unit 2** | Online Event Registration (*Techfest 2026*) | HTML5, CSS3 | Accessible registration form with input validation, radio selection, category dropdown, and terms consent. | [`Unit-2/`](Unit-2/index.html) |
| **Unit 3** | Responsive Student Information Card | HTML5, CSS3, JavaScript | Flexbox-based student ID card demonstrating the CSS Box Model, hover transitions, media queries, and an interactive skills toggle. | [`Unit-3/`](Unit-3/index.html) |
| **Unit 4** | Interactive Simple Calculator | HTML5, CSS3, JavaScript | Arithmetic calculator with modular operation functions, division-by-zero handling, `addEventListener`, and DOM result updates. | [`Unit-4/`](Unit-4/index.html) |
| **Unit 5** | Personal Portfolio Website | HTML5, CSS3, JavaScript, JSON | Multi-section responsive portfolio dynamically populated from `student.json` with offline fallback support. | [`Unit-5/`](Unit-5/index.html) |

## Previews

### Unit 1 — Personal Profile Webpage
![Unit 1 — Personal Profile Webpage](Unit-1/Output_Screenshot.png)

### Unit 2 — Online Event Registration (*Techfest 2026*)
![Unit 2 — Online Event Registration](Unit-2/Output_Screenshot.png)

### Unit 3 — Responsive Student Information Card
![Unit 3 — Responsive Student Information Card](Unit-3/Output_Screenshot.png)

### Unit 4 — Interactive Simple Calculator
![Unit 4 — Interactive Simple Calculator](Unit-4/Output_Screenshot.png)

### Unit 5 — Personal Portfolio Website
![Unit 5 — Personal Portfolio Website](Unit-5/Output_Screenshot.png)

## Tech Stack

- **Markup:** HTML5
- **Styling:** CSS3 (Box Model, Flexbox, CSS Grid, Media Queries)
- **Scripting:** Vanilla JavaScript (ES6, DOM Manipulation, Event Listeners, Fetch API)
- **Data:** JSON
- **Tooling & Hosting:** Git, GitHub, GitHub Pages

## Structure

```text
RU-26-00894/
├── README.md
├── Unit-1/
│   ├── index.html
│   └── Output_Screenshot.png
├── Unit-2/
│   ├── index.html
│   ├── style.css
│   └── Output_Screenshot.png
├── Unit-3/
│   ├── index.html
│   ├── script.js
│   └── Output_Screenshot.png
├── Unit-4/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── Output_Screenshot.png
└── Unit-5/
    ├── index.html
    ├── script.js
    ├── student.json
    └── Output_Screenshot.png
```

## Running Locally

Open any unit's `index.html` directly in a browser. To test Unit 5's `fetch("./student.json")` over HTTP:

```bash
python3 -m http.server 8000
```

Then navigate to `http://localhost:8000/Unit-5/` (or any other unit path).

---

© 2026 Nikhil Kumar Sahu · *Learn, Build, Innovate, and Grow.*
