import {
  User,
  GraduationCap,
  Code2,
  Compass,
  Sparkles,
  Music,
  Lightbulb,
  Layers,
} from 'lucide-react';

const STUDENT_PROFILE = {
  name: 'J Anupama',
  branch: 'Computer Science and Engineering',
  university: 'KLE Technological University, Hubballi',
  usn: '01FE25BCS423',
  rollNo: '663',
  graduationYear: '2029',
};

const SKILL_GROUPS = [
  {
    category: 'Programming Languages',
    items: ['C', 'C++'],
  },
  {
    category: 'Web Development',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'Core Learning Areas',
    items: [
      'Data Structures and Algorithms',
      'Design and Analysis of Algorithms',
      'Problem Solving',
    ],
  },
  {
    category: 'Tools',
    items: ['Visual Studio Code', 'GitHub', 'Vercel'],
  },
];

const INTERESTS = [
  'Artificial Intelligence and emerging technologies',
  'Software Development',
  'Web Development',
  'Creative Problem Solving',
  'Building products that solve real-world problems',
  'Exploring innovative ideas',
  'Data Structures and Algorithms',
  'Understanding how technology works behind the scenes',
];

const HOBBIES = [
  {
    title: 'Dancing',
    description:
      'Expressing myself through dance and enjoying creativity through movement.',
    Icon: Music,
  },
  {
    title: 'Exploring Beyond Imagination',
    description:
      'Thinking beyond conventional boundaries, exploring possibilities and imagining new ideas.',
    Icon: Compass,
  },
  {
    title: 'Bringing Ideas to Real Life',
    description:
      'Turning imaginative thoughts into practical creations through experimentation and creativity.',
    Icon: Lightbulb,
  },
  {
    title: 'Creative Exploration',
    description:
      'Trying new things, discovering possibilities and learning through experiences.',
    Icon: Layers,
  },
];

export default function AboutPage() {
  return (
    <article className="about-page">
      <header className="about-hero">
        <div className="about-container">
          <div className="about-hero-card">
            <div className="about-eyebrow">
              <GraduationCap size={16} aria-hidden="true" />
              <span>Student Portfolio · DAA Self-Learning</span>
            </div>
            <h1 className="about-name">{STUDENT_PROFILE.name}</h1>
            <p className="about-subtitle">
              {STUDENT_PROFILE.branch} · {STUDENT_PROFILE.university}
            </p>
            <div className="about-meta-row" aria-label="Academic details">
              <span className="about-meta-pill">USN: {STUDENT_PROFILE.usn}</span>
              <span className="about-meta-pill">Roll No: {STUDENT_PROFILE.rollNo}</span>
              <span className="about-meta-pill">
                Graduation Year: {STUDENT_PROFILE.graduationYear}
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="about-container about-sections">
        {/* About Me */}
        <section className="about-card" aria-labelledby="about-me-heading">
          <h2 id="about-me-heading" className="about-section-heading">
            <span className="about-icon-badge">
              <User size={17} aria-hidden="true" />
            </span>
            <span>About Me</span>
          </h2>
          <div className="about-prose">
            <p>
              I&apos;m J Anupama, a Computer Science and Engineering student at KLE Technological
              University.
            </p>
            <p>
              I&apos;m interested in software development, problem-solving and exploring how
              technology can solve everyday challenges. I enjoy learning by building projects,
              experimenting with ideas and understanding how things work behind the scenes.
            </p>
            <p>
              I believe in learning through experience, creativity and continuous improvement.
              I&apos;m currently strengthening my programming fundamentals, data structures and
              algorithmic thinking while exploring web development.
            </p>
          </div>
        </section>

        {/* Skills */}
        <section className="about-card" aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="about-section-heading">
            <span className="about-icon-badge">
              <Code2 size={17} aria-hidden="true" />
            </span>
            <span>My Skills</span>
          </h2>
          <div className="about-skill-groups">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="about-skill-group">
                <h3 className="about-skill-category">{group.category}</h3>
                <div className="about-tag-list">
                  {group.items.map((skill) => (
                    <span key={skill} className="about-skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interests */}
        <section className="about-card" aria-labelledby="interests-heading">
          <h2 id="interests-heading" className="about-section-heading">
            <span className="about-icon-badge">
              <Compass size={17} aria-hidden="true" />
            </span>
            <span>My Interests</span>
          </h2>
          <ul className="about-interest-list">
            {INTERESTS.map((interest) => (
              <li key={interest} className="about-interest-item">
                <span className="about-interest-dot" aria-hidden="true" />
                <span>{interest}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Hobbies */}
        <section className="about-card" aria-labelledby="hobbies-heading">
          <h2 id="hobbies-heading" className="about-section-heading">
            <span className="about-icon-badge">
              <Sparkles size={17} aria-hidden="true" />
            </span>
            <span>My Hobbies</span>
          </h2>
          <div className="about-hobby-grid">
            {HOBBIES.map(({ title, description, Icon }) => (
              <div key={title} className="about-hobby-card">
                <div className="about-hobby-header">
                  <span className="about-hobby-icon">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <h3 className="about-hobby-title">{title}</h3>
                </div>
                <p className="about-hobby-desc">{description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
