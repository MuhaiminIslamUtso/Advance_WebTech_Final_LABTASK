import PropTypes from 'prop-types';

export default function CourseTag({ courseName, color }) {
  return (
    <span className="badge-pill" style={{ backgroundColor: color || '#4b5563' }}>
      {courseName}
    </span>
  );
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.string,
};
