import { Link } from 'react-router-dom';
import {
  ArrowRight,
  GitBranch,
  Grid3x3,
  Layers,
  ListOrdered,
  Route,
  Search,
  Sigma,
} from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { THEORY_ROUTES } from '../data/routes';

const TOPIC_ICONS = {
  '/theory/master-theorem': Sigma,
  '/theory/strassen': Grid3x3,
  '/theory/combinatorial': Layers,
  '/theory/topological-sort': GitBranch,
  '/theory/skip-lists': ListOrdered,
  '/theory/boyer-moore': Search,
  '/theory/tsp-branch-and-bound': Route,
};

export default function TheoryIndexPage() {
  return (
    <div className="index-page">
      <PageBanner
        badge="Part A · Self-Learning Theory"
        title="Theory Topics"
        subtitle="Seven foundational Design and Analysis of Algorithms topics with derivations, worked examples, pseudocode, complexity analysis, and applications."
      />

      <div className="content-container">
        <div className="index-intro-bar">
          <div>
            <h2 className="index-section-heading">All Theory Modules</h2>
            <p className="index-section-sub">
              Select any topic below to view its structured notes, mathematical proofs, and examples.
            </p>
          </div>
          <span className="index-count-badge">{THEORY_ROUTES.length} Topics Available</span>
        </div>

        <div className="index-card-grid">
          {THEORY_ROUTES.map((item, idx) => {
            const Icon = TOPIC_ICONS[item.path] || Sigma;
            const num = String(idx + 1).padStart(2, '0');

            return (
              <article key={item.path} className="portfolio-item-card">
                <div>
                  <div className="portfolio-item-top">
                    <span className="portfolio-item-num">{num}</span>
                    <span className="portfolio-item-icon" aria-hidden="true">
                      <Icon size={17} />
                    </span>
                  </div>
                  <div className="portfolio-item-group">{item.group}</div>
                  <h3 className="portfolio-item-title">{item.title}</h3>
                  <p className="portfolio-item-summary">{item.summary}</p>
                </div>

                <Link to={item.path} className="portfolio-item-btn">
                  <span>Open Theory</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
