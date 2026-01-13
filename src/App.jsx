import Admin from './pages/Admin';
import CandidateForm from './pages/CandidateForm';
import { useState } from 'react';

export default function App() {
  const [page, setPage] = useState('admin'); // start with admin page

  return (
    <div>
      <button onClick={() => setPage('admin')}>Admin</button>
      <button onClick={() => setPage('candidate')}>Candidate</button>
      {page === 'admin' ? <Admin /> : <CandidateForm />}
    </div>
  );
}
