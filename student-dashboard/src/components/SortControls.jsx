import PropTypes from 'prop-types';

export default function SortControls({ sortBy, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <button type="button" onClick={() => onChange('default')} disabled={sortBy === 'default'}>
        Default
      </button>
      <button type="button" onClick={() => onChange('name')} disabled={sortBy === 'name'}>
        Name (A-Z)
      </button>
      <button type="button" onClick={() => onChange('gpa')} disabled={sortBy === 'gpa'}>
        GPA (High-Low)
      </button>
    </div>
  );
}

SortControls.propTypes = {
  sortBy: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};
