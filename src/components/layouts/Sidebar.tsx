import ProfileIcon from "./ProfileIcon";


// HOMEWORK: Catch the username prop here
export default function Sidebar({ username }: { username: string }) {
  return (
    <div style={{ border: '2px dashed blue', padding: '20px', marginTop: '10px' }}>
      <p style={{ color: 'blue' }}>Sidebar Component</p>
      
      {/* HOMEWORK: Pass the username prop down to ProfileIcon */}
      <ProfileIcon username={username} />
    </div>
  );
}