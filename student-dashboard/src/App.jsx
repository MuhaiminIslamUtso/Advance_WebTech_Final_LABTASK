import { useEffect, useMemo, useState } from 'react';
import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';
import SearchBar from './components/SearchBar';
import SortControls from './components/SortControls';

const SEED = [
  { id: 101, name: 'Nadia Rahman', avatar: 'https://i.pravatar.cc/100?img=1', gpa: 3.85, major: 'CSE', courses: ['DSA', 'DBMS'] },
  { id: 102, name: 'Tariq Hasan', avatar: 'https://i.pravatar.cc/100?img=3', gpa: 3.42, major: 'EEE', courses: ['Circuits', 'Signals'] },
  { id: 103, name: 'Mim Akter', avatar: 'https://i.pravatar.cc/100?img=5', gpa: 3.91, major: 'Software Eng', courses: ['React', 'Testing'] },
  { id: 104, name: 'Rafiul Islam', avatar: 'https://i.pravatar.cc/100?img=8', gpa: 3.18, major: 'Data Science', courses: ['Stats', 'ML'] },
];

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [favIds, setFavIds] = useState([]);

  useEffect(() => {
    const t = setTimeout(() => {
      setStudents(SEED);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(t);
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q ? students.filter((s) => s.name.toLowerCase().includes(q) || s.major.toLowerCase().includes(q)) : students;
    const copy = [...list];
    if (sortBy === 'name') copy.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'gpa') copy.sort((a, b) => b.gpa - a.gpa);
    return copy;
  }, [students, query, sortBy]);

  useEffect(() => {
    if (!loading) document.title = `Dashboard ${visible.length} Students`;
  }, [visible.length, loading]);

  const toggleFav = (id) => setFavIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <main className="container">
      <DashboardHeader title="Student Dashboard" tagline={`Favorites: ${favIds.length}`} totalCount={visible.length} />
      <div className="card" style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <SearchBar query={query} onChange={setQuery} />
        <SortControls sortBy={sortBy} onChange={setSortBy} />
      </div>
      {loading ? (
        <div className="card" style={{ textAlign: 'center', padding: 28 }}>Loading...</div>
      ) : (
        <section id="roster" className="grid-students">
          {visible.map((s) => (
            <div key={s.id}>
              <StudentCard {...s} />
              <button type="button" onClick={() => toggleFav(s.id)} style={{ marginTop: 6 }}>
                {favIds.includes(s.id) ? '♥ Favorited' : '♡ Favorite'}
              </button>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}
