import { useState } from 'react';

export default function Admin() {
  const [form, setForm] = useState({
    reg: '',
    name: '',
    center: '',
    date: '',
    time: '',
    photo: ''
  });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await fetch('/api/addCandidate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    alert(data.message);
  };

  return (
    <div>
      <h2>Admin - Add Candidate</h2>
      <form onSubmit={handleSubmit}>
        {['reg','name','center','date','time','photo'].map(field => (
          <input
            key={field}
            name={field}
            placeholder={field.toUpperCase()}
            value={form[field]}
            onChange={handleChange}
          />
        ))}
        <button type="submit">Add Candidate</button>
      </form>
    </div>
  );
}
