import Sidebar from './Sidebar';

// HOMEWORK: Catch the username prop here
export default function Layout({ username }: { username: string }) {
  return (
    <div style={{ border: '2px dashed gray', padding: '20px', marginTop: '20px' }}>
      <p style={{ color: 'gray' }}>Layout Component</p>
      
      {/* HOMEWORK: Pass the username prop down to Sidebar */}
      <Sidebar username={username} />
    </div>
  );
}