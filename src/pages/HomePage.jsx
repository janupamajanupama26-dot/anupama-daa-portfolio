import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const WORK_SECTIONS = [
  {
    index: '01',
    title: 'Overview',
    lead: 'My learning journey and understanding of DAA.',
    detail:
      'Course foundations, syllabus modules, and core algorithmic problem-solving principles developed through Design and Analysis of Algorithms.',
    linkLabel: 'Explore Overview',
    to: '/overview',
  },
  {
    index: '02',
    title: 'Theory',
    lead: 'Seven self-learning topics and their algorithmic concepts.',
    detail:
      'Master Theorem, Strassen’s matrix multiplication, combinatorial generation, topological sort, skip lists, Boyer–Moore, and Branch-and-Bound TSP.',
    linkLabel: 'Explore Theory',
    to: '/theory',
  },
  {
    index: '03',
    title: 'Lab',
    lead: 'Six C++17 implementations, experiments and performance analysis.',
    detail:
      'Complete source programs with dry runs, boundary test cases, execution outputs, and empirical runtime benchmarks.',
    linkLabel: 'Explore Lab',
    to: '/lab',
  },
];

export default function HomePage() {
  return (
    <div className="home-page">
      <div className="home-container">
        {/* Hero Section */}
        <section className="home-hero" aria-labelledby="home-hero-heading">
          <p className="home-hero-kicker">
            COMPUTER SCIENCE &amp; ENGINEERING | ACADEMIC PORTFOLIO
          </p>
          <h1 id="home-hero-heading" className="home-hero-title">
            Designing Solutions Through Algorithms.
          </h1>
          <p className="home-hero-subtitle">
            Welcome to my Design and Analysis of Algorithms portfolio. Explore my understanding of
            algorithmic concepts, theoretical foundations and practical implementations.
          </p>
          <div className="home-hero-actions">
            <a href="#explore-work" className="home-action-primary">
              <span>Explore My Work</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <Link to="/about-me" className="home-action-secondary">
              <span>About Me</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Explore My Work */}
        <section id="explore-work" className="home-work" aria-labelledby="explore-work-heading">
          <div className="home-work-header">
            <h2 id="explore-work-heading" className="home-work-title">
              Explore My Work
            </h2>
          </div>

          <div className="home-work-columns">
            {WORK_SECTIONS.map((item) => (
              <article key={item.to} className="home-work-col">
                <div className="home-work-body">
                  <span className="home-work-index">{item.index}</span>
                  <h3 className="home-work-col-title">{item.title}</h3>
                  <p className="home-work-lead">{item.lead}</p>
                  <p className="home-work-detail">{item.detail}</p>
                </div>

                <Link to={item.to} className="home-work-link">
                  <span>{item.linkLabel}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
