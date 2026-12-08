import { useParams, Link } from 'react-router';
import halls from '../data/hall.json';

const HallDetailsPage = ()=> {
  const { id } = useParams();                        // "1" from /halls/1 (always a string)
  const hall = halls.find((h) => h.id === Number(id)); // find the matching hall

  if (!hall) {
    return (
      <main style={{ padding: 32 }}>
        <h1>Hall not found</h1>
        <Link to="/">Back to all halls</Link>
      </main>
    );
  }

  return (
    <main style={{ padding: 32 }}>
      <Link to="/">← Back to all halls</Link>
      <h1>{hall.name}</h1>
      <p>{hall.city}</p>
      <p>Up to {hall.capacity} guests</p>
      <p>Rs {hall.price.toLocaleString()}</p>
    </main>
  );
}
export default HallDetailsPage;