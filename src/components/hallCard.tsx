import type { Hall } from "../type/hall";

export const HallCard=({hall}:{hall:Hall})=>{
    return(
   <article data-testid="hall-card" style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
     <h2>{hall?.name}</h2>
      <p>{hall?.city}</p>
      <p>Up to {hall?.capacity} guests</p>
      <p>Rs {hall?.price.toLocaleString()}</p>
  </article>
    )
}