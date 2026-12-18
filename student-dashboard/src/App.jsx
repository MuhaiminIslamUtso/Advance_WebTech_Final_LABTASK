import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';

const seedStudents = [
  { id: 101, name: 'Nadia Rahman', avatar: 'https://i.pravatar.cc/100?img=1', gpa: 3.85, major: 'CSE', courses: ['DSA', 'DBMS'] },
  { id: 102, name: 'Tariq Hasan', avatar: 'https://i.pravatar.cc/100?img=3', gpa: 3.42, major: 'EEE', courses: ['Circuits', 'Signals'] },
  { id: 103, name: 'Mim Akter', avatar: 'https://i.pravatar.cc/100?img=5', gpa: 3.91, major: 'Software Eng', courses: ['React', 'Testing'] },
  { id: 104, name: 'Rafiul Islam', avatar: 'https://i.pravatar.cc/100?img=8', gpa: 3.18, major: 'Data Science', courses: ['Stats', 'ML'] },
];

export default function App() {
  return (
    <main className="container">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Department roster & academic overview"
        totalCount={seedStudents.length}
      />
      <section id="roster" className="grid-students">
        {seedStudents.map((s) => (
          <StudentCard key={s.id} student={s} />
        ))}
      </section>
    </main>
  );
}
