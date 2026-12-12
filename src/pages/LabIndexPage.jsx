import { Link } from 'react-router-dom';
import { ArrowRight, Code2 } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { LAB_ROUTES } from '../data/routes';

export default function LabIndexPage() {
  return (
    <div className="index-page">
      <PageBanner
        badge="Part B · Algorithms Lab"
        title="C++ Implementations"
        subtitle="Standalone C++17 implementations with dry runs, normal/boundary/special test cases, execution screenshots, empirical benchmarks, and comparative analysis."
      />

      <div className="content-container">
        <section aria-labelledby="implemented-labs-heading">
          <div className="index-intro-bar">
            <div>
              <h2 id="implemented-labs-heading" className="index-section-heading">
                All Lab Implementations
              </h2>
              <p className="index-section-sub">
                Six complete C++17 implementations with execution traces, normal/boundary/special
                test cases, output screenshots, and benchmark comparisons.
              </p>
            </div>
            <span className="index-count-badge">
              {LAB_ROUTES.length} Implementations
            </span>
          </div>

          <div className="index-card-grid">
            {LAB_ROUTES.map((item, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              return (
                <article key={item.path} className="portfolio-item-card">
                  <div>
                    <div className="portfolio-item-top">
                      <span className="portfolio-item-num">{num}</span>
                      <span className="cpp-indicator">
                        <Code2 size={14} aria-hidden="true" />
                        <span>C++17</span>
                      </span>
                    </div>
                    <div className="portfolio-item-group">{item.group}</div>
                    <h3 className="portfolio-item-title">{item.title}</h3>
                    <p className="portfolio-item-summary">{item.summary}</p>
                  </div>

                  <Link to={item.path} className="portfolio-item-btn lab-btn">
                    <span>View Implementation</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
