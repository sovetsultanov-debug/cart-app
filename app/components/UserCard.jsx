// Props arrive as an one object.
// { } pulls out what we need.
export default function UserCard({ name, age, }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
}