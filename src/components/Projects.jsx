const projects = [
  {
    name: 'MuVi Rehab',
    description: 'Research prototype for stroke rehabilitation at home. Patients play nine games using webcam hand and arm tracking, with an optional EMG muscle sensor, and the difficulty adapts to each patient.',
    tech: ['TypeScript', 'React', 'Python', 'FastAPI', 'MediaPipe', 'ESP32'],
    github: 'https://github.com/failuresoul/emg_cv_game_rehab_website'
  },
  {
    name: 'LightReasoner',
    description: 'Tests how quantization affects math reasoning in a small language model. The notebooks run Qwen2.5-Math-1.5B, base and instruct, on GSM8K at 32-bit, 16-bit, 8-bit and 4-bit precision.',
    tech: ['Python', 'Jupyter', 'Qwen2.5-Math', 'GSM8K'],
    github: 'https://github.com/failuresoul/LightReasoner'
  },
  {
    name: 'JudgeMate',
    description: 'A self-hosted competitive programming judge platform built with Laravel 12. Supports C++, Python & Java submissions, async judging via queue workers, role-based access (Admin/ProblemSetter/Contestant), contests with live scoreboards, badge awards, and external contest sync from Codeforces, AtCoder & CodeChef.',
    tech: ['Laravel 12', 'PHP', 'MySQL', 'Queue', 'Blade', 'REST API'],
    github: 'https://github.com/failuresoul/JudgeMate'
  },
  {
    name: 'FitConnectPro',
    description: 'Gym management app for Android and desktop, written in Java. Admins, trainers and members each get their own dashboard for workout plans, meal logs, progress and messaging.',
    tech: ['Java', 'Android', 'JavaFX', 'SQLite'],
    github: 'https://github.com/failuresoul/FitConnectPro_Android',
    githubLabel: 'Android',
    extraLink: { label: 'Desktop', url: 'https://github.com/failuresoul/FitConnectPro_desktop' }
  },
  {
    name: 'CampusHive',
    description: 'A full-stack academic management web platform built with React + Node.js + Socket.io. Features three role-based portals (Admin, Teacher, Student), lecture file uploads, a lab report grading system (LabTrack), real-time live quizzes, study circles, and a Lost & Found portal.',
    tech: ['React', 'Node.js', 'Socket.io', 'MySQL', 'Express'],
    github: 'https://github.com/failuresoul/CampusHive'
  },
  {
    name: 'GarmentGuard DB',
    description: 'Compliance database for garment factories. It tracks safety audits, worker salaries, grievances and certifications for five user roles, with the main rules written as PL/SQL procedures and triggers.',
    tech: ['Oracle', 'PL/SQL', 'PHP', 'JavaScript'],
    github: 'https://github.com/failuresoul/GarmentGuard_DB'
  },
  {
    name: 'Portfolio Website',
    description: 'Modern, high-performance personal portfolio built with React and Vite. Features an interactive 28-node dynamic constellation star map of skills, light/dark dual theme engine, smooth scroll transitions, and clean responsive layouts.',
    tech: ['React', 'Vite', 'JavaScript', 'CSS3', 'Canvas API'],
    github: 'https://github.com/failuresoul/Portfolio-Website'
  },
  {
    name: 'Sylhet Association of KUET',
    description: 'Community website for the Sylhet Association of KUET, with membership applications, events, notices, fundraising records, job posts and an admin dashboard.',
    tech: ['PHP', 'MySQL', 'JavaScript', 'CSS'],
    github: 'https://github.com/failuresoul/Sylhet-Association-Of-KUET_Website'
  },
  {
    name: 'Tiny Computer (CPU Design)',
    description: 'A miniature computer designed and implemented from first principles using NOT, AND, and OR logic gates. Features a complete Arithmetic Logic Unit (ALU), Booth\'s multiplication algorithm implementation, and digital computer architecture.',
    tech: ['Digital Logic', 'ALU', 'Booth Algorithm', 'Computer Architecture'],
    github: 'https://github.com/failuresoul/Tiny_Computer'
  },
  {
    name: 'Churn Prediction (ANN)',
    description: 'Deep Learning customer churn prediction model built using Artificial Neural Networks (ANN). Features exploratory data analysis, data normalization, dropout regularization, and binary classification optimization on real banking data.',
    tech: ['Python', 'TensorFlow', 'Keras', 'ANN', 'Pandas', 'Scikit-learn'],
    github: 'https://github.com/failuresoul/Churn-Prediction-by-using-ANN'
  },
  {
    name: 'Niryo Robot',
    description: 'Control system for the 6-axis Niryo Ned robotic arm, built by a team of four. It picks and sorts objects by color using a camera, and also accepts hand gestures and voice commands, including Bangla.',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'pyniryo2', 'Raspberry Pi'],
    github: 'https://github.com/failuresoul/Niryo-Robot'
  }
]

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        {/* Section Header matching About Me, Education & Skills */}
        <div className="projects-header-top reveal-on-scroll">
          <h2 className="projects-section-big-title">Featured Projects</h2>
          <p className="projects-section-sub">
            Real-world applications ranging from competitive programming judges to robotics control systems
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div key={project.name} className={`project-card reveal-on-scroll delay-${(i % 3) + 1}`}>
              <div className="project-card-body">
                <div className="project-card-top">
                  <h3 className="project-name">{project.name}</h3>
                </div>

                <p className="project-desc">{project.description}</p>

                <div className="project-tech-stack">
                  {project.tech.map((tech) => (
                    <span key={tech} className="project-tech">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link project-link-primary"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '6px' }}>
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    {project.githubLabel ?? 'GitHub'}
                  </a>
                  {project.extraLink && (
                    <a
                      href={project.extraLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link project-link-primary"
                    >
                      {project.extraLink.label}
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <a
            href="https://github.com/failuresoul"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            View All Repositories →
          </a>
        </div>
      </div>
    </section>
  )
}
