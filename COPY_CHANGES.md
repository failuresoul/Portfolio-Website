# Copy changes

Every text edit from Task 17, for review. Facts are unchanged unless the reason says otherwise.
To undo one, put the old text back in the file named under it.

## CV and home page

### 1. CV summary

- **Old:** Third-year Computer Science and Engineering undergraduate at KUET, interested in machine learning and large language models. Currently building an EMG and webcam-based stroke rehabilitation prototype under faculty supervision, and testing how quantization affects a small math language model. Looking for research assistant and internship roles.
- **New:** I'm a third-year Computer Science and Engineering undergraduate at KUET, interested in machine learning and large language models. I'm building a stroke rehabilitation prototype that uses a webcam and a muscle sensor, under faculty supervision. I'm also testing how quantization affects a small math language model. I'm looking for research assistant and internship roles.
- **Why:** First person, shorter sentences.
- **File:** `src/data/resume.json`

### 2. Skills group

- **Old:** ML & NLP
- **New:** ML and NLP
- **Why:** Plain words in headings.
- **File:** `src/data/resume.json`

### 3. Skills group

- **Old:** Web & Backend
- **New:** Web and backend
- **Why:** Sentence case.
- **File:** `src/data/resume.json`

### 4. Skills group

- **Old:** Tools & Infra
- **New:** Tools and infrastructure
- **Why:** Sentence case, no abbreviation.
- **File:** `src/data/resume.json`

## Projects

### 5. MuVi Rehab, highlight

- **Old:** Difficulty adapts through staircase and Bayesian engines, inside a safety layer.
- **New:** Two engines, a staircase and a Bayesian one, adapt the difficulty, and a safety layer can overrule them.
- **Why:** Says what the parts do.
- **File:** `src/data/projects.config.json`

### 6. MuVi Rehab, problem

- **Old:** After a stroke, much of the arm and hand practice happens at home, where it is hard to know if a movement was done well or to keep the right level.
- **New:** After a stroke, much of the arm and hand practice happens at home. There it is hard to know if a movement was done well, or to keep the exercises at the right level.
- **Why:** Shorter sentences.
- **File:** `src/data/projects.config.json`

### 7. JudgeMate, problem

- **Old:** Running a programming contest needs problem management, automatic judging and live standings in one place.
- **New:** A programming contest needs a set of problems, automatic judging and live standings in one place.
- **Why:** Plainer.
- **File:** `src/data/projects.config.json`

### 8. CampusHive, highlight

- **Old:** Live quizzes that teachers start and students take in real time over Socket.io.
- **New:** Teachers start live quizzes, and students take them in real time over Socket.io.
- **Why:** Full sentence.
- **File:** `src/data/projects.config.json`

### 9. CampusHive, highlight

- **Old:** LabTrack: students submit lab reports, teachers grade them with written feedback.
- **New:** In LabTrack, students submit lab reports and teachers grade them with written feedback.
- **Why:** Fixes a joined sentence.
- **File:** `src/data/projects.config.json`

### 10. CampusHive, highlight

- **Old:** Bulk student import from CSV, with automatic roll numbers.
- **New:** Admins import students in bulk from a CSV file, and roll numbers are created automatically.
- **Why:** Full sentence.
- **File:** `src/data/projects.config.json`

### 11. EduCore LMS, approach

- **Old:** Spring Boot REST API with stateless JWT login and PostgreSQL. The team split the modules and merged through pull requests with required checks.
- **New:** The REST API uses Spring Boot, PostgreSQL and stateless JWT login. The team split the modules and merged through pull requests with required checks.
- **Why:** Full sentence.
- **File:** `src/data/projects.config.json`

### 12. ConfPulse, approach

- **Old:** SwiftUI with MVVM and async/await. Firestore listeners keep teams, tasks and links up to date, and the only third-party package is the Firebase SDK.
- **New:** The app uses SwiftUI with MVVM and async/await. Firestore listeners keep teams, tasks and links up to date. The only third-party package is the Firebase SDK.
- **Why:** Shorter, full sentences.
- **File:** `src/data/projects.config.json`

### 13. ConfPulse, result

- **Old:** Submitted as my Mobile Computing Laboratory project (CSE 3218).
- **New:** I submitted it as my Mobile Computing Laboratory project (CSE 3218).
- **Why:** First person.
- **File:** `src/data/projects.config.json`

### 14. Churn prediction, problem

- **Old:** My first deep learning project, built to learn how a neural network handles a classification task.
- **New:** I was new to machine learning and built this to learn how a neural network handles a classification task.
- **Why:** **Corrects a claim.** Your README says you were new to machine learning. It does not say this was your first project; I had written that.
- **File:** `src/data/projects.config.json`

### 15. Churn prediction, approach

- **Old:** Encoded and scaled the customer table, then trained a dense network in Keras and logged the runs with TensorBoard.
- **New:** I encoded and scaled the customer table, then trained a dense network in Keras and logged the runs with TensorBoard.
- **Why:** First person.
- **File:** `src/data/projects.config.json`

### 16. Sylhet Association, approach

- **Old:** Plain PHP with PDO and a MySQL database of 10 tables, split into a public site and an admin area.
- **New:** The site uses plain PHP with PDO and a MySQL database with 10 tables. It has a public part and an admin area.
- **Why:** Shorter, full sentences.
- **File:** `src/data/projects.config.json`

## Experience

### 17. BLP-2027

- **Old:** Working on Task 1 and Task 2, on Bangla language processing.
- **New:** I'm working on Task 1 and Task 2 of this workshop on Bangla language processing.
- **Why:** First person, clearer.
- **File:** `src/data/experience.json`

### 18. EduCore LMS

- **Old:** Led a team of three, and reviewed and merged branches. Built with Spring Boot, PostgreSQL, Docker and CI/CD.
- **New:** I led a team of three, and reviewed and merged branches. We used Spring Boot, PostgreSQL, Docker and CI/CD.
- **Why:** First person.
- **File:** `src/data/experience.json`

### 19. KMiNDs

- **Old:** Help run workshops, AI study circles and machine learning competitions.
- **New:** I help run workshops, AI study circles and machine learning competitions.
- **Why:** First person.
- **File:** `src/data/experience.json`

### 20. SGIPC

- **Old:** Help with contest logistics, judge systems, test case checks and contestant support.
- **New:** I help with contest logistics, judge systems, test case checks and contestant support.
- **Why:** First person.
- **File:** `src/data/experience.json`

### 21. HACK

- **Old:** Help coordinate embedded hardware events and Arduino sessions.
- **New:** I help coordinate embedded hardware events and Arduino sessions.
- **Why:** First person.
- **File:** `src/data/experience.json`

### 22. IEEE Computer Society

- **Old:** Coordinate the events of the student branch.
- **New:** I coordinate the student branch's events.
- **Why:** First person.
- **File:** `src/data/experience.json`

### 23. Sylhet Association

- **Old:** Community of students from the Sylhet region. I also built its website.
- **New:** This is a community of students from the Sylhet region. I also built its website.
- **Why:** Full sentence.
- **File:** `src/data/experience.json`

## Link previews and search results

### 24. Text shown when someone shares your link

- **Old:** CSE Student at KUET · AI/ML Researcher · Full-Stack Developer
- **New:** Computer Science and Engineering undergraduate at KUET. Projects and research in machine learning, language models and full-stack development.
- **Why:** **Removes titles** you do not hold; now matches the page description.
- **File:** `index.html`

### 25. Hidden keywords

- **Old:** developer, portfolio, full-stack, React, Laravel, Python, competitive programming, robotics
- **New:** (removed)
- **Why:** Google has ignored this tag for years.
- **File:** `index.html`

## Left as it is

- **Hero line, "working on LLM safety":** this is your own wording, so I did not change it. You told me you are *interested* in
  LLM security. Keep it only if ScriptGuard has really started. Otherwise use: "CSE undergraduate at KUET working on Bangla NLP
  and efficient language models, and the full-stack tools around them."
- **Short labels and headings** (for example "Selected projects", "Now", "Send message") already follow the rules.
- **GitHub READMEs** shown on project pages are your texts on GitHub. Edit them there.
