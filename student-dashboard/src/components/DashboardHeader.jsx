import PropTypes from 'prop-types';
import StatBadge from './StatBadge';

export default function DashboardHeader({ title, tagline, totalCount }) {
  return (
    <header className="card" style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ margin: 0 }}>{title}</h1>
          <p style={{ margin: '4px 0 0', opacity: 0.8 }}>{tagline}</p>
        </div>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a href="#roster">Students</a>
          <StatBadge label="Shown" value={totalCount} />
        </nav>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  totalCount: PropTypes.number.isRequired,
};

