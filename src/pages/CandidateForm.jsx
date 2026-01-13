import { useState } from 'react';

export default function CandidateForm() {
  const [reg, setReg] = useState('');
  const [data, setData] = useState(null);

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await fetch(`/api/getCandidate?reg=${reg}`);
    const result = await res.json();
    setData(result.error ? null : result);
  };

  return (
    <div>
      <h2>Candidate Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Enter Registration Number"
          value={reg}
          onChange={e => setReg(e.target.value)}
        />
        <button type="submit">Fetch Details</button>
      </form>
      {data && (
        <div>
          <h3>{data.name}</h3>
          <p>Reg No: {reg}</p>
          <p>Center: {data.center}</p>
          <p>Date: {data.date}</p>
          <p>Time: {data.time}</p>
          <img src={data.photo} alt={data.name} width="100" />
        </div>
      )}
    </div>
  );
}
