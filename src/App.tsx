import { useState } from 'react';
import Layout from './components/layouts/Layout';

export default function App() {
  // The data starts here!
  const [username] = useState<string>("Sokha");

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Dashboard</h1>
      
      {/* HOMEWORK: Pass the username prop to Layout */}
      <Layout username={username} />
    </div>
  );
}