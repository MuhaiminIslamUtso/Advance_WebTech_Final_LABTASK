import PropTypes from 'prop-types';

export default function StatBadge({ label, value }) {
  return (
    <div style={{ display: 'inline-flex', gap: 6, alignItems: 'baseline', marginRight: 14 }}>
      <span style={{ fontSize: 12, opacity: 0.75 }}>{label}:</span>
      <strong>{value}</strong>
    </div>
  );
}

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};
