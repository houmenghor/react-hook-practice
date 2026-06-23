// HOMEWORK: Catch the username prop here one last time!
export default function ProfileIcon({ username }: { username: string }) {
  return (
    <div style={{ background: '#deff9a', padding: '15px', marginTop: '10px', color: 'black' }}>
      {/* The data is finally used! */}
      <strong>Logged in as: {username}</strong>
    </div>
  );
}