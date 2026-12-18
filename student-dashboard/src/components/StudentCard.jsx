import PropTypes from 'prop-types';
import CourseTag from './CourseTag';
import StatBadge from './StatBadge';

const tagPalette = ['#2563eb', '#0d9488', '#7c3aed', '#d97706'];

export default function StudentCard({ student }) {
  const { name, id, avatar, gpa, major, courses = [] } = student;

  return (
    <article className="card">
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <img
          src={avatar}
          alt={name}
          width={52}
          height={52}
          style={{ borderRadius: '50%', objectFit: 'cover' }}
        />
        <div>
          <h3 style={{ margin: 0 }}>{name}</h3>
          <small style={{ opacity: 0.7 }}>ID: {id} · {major}</small>
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <StatBadge label="GPA" value={gpa.toFixed(2)} />
        <StatBadge label="Courses" value={courses.length} />
      </div>

      <div style={{ marginTop: 8 }}>
        {courses.map((course, idx) => (
          <CourseTag
            key={`${id}-${course}`}
            courseName={course}
            color={tagPalette[idx % tagPalette.length]}
          />
        ))}
      </div>
    </article>
  );
}

StudentCard.propTypes = {
  student: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    courses: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
};

