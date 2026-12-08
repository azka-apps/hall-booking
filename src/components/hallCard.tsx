import { Link } from "react-router";
import type { Hall } from "../type/hall";

export const HallCard = ({ hall }: { hall: Hall }) => {
    return (
    <article
    data-testid="hall-card" 
    style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
     <h2><Link to={`/halls/${hall?.id}`}>{hall?.name}</Link></h2>
      <p>{hall?.city}</p>
      <p>Up to {hall?.capacity} guests</p>
      <p>Rs {hall?.price.toLocaleString()}</p>
  </article>
    )
}