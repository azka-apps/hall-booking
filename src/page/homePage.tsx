import { HallCard } from './../components/hallCard'
import halls from './../data/hall.json'

function HomePage() {
  return (
    <main style={{ padding: 32 }}>
      <h1>HallBook</h1>
      <p>Find and book the perfect hall for your event.</p>
      <section style={{display: 'grid', gap:24, marginTop: 24 }}>
        {halls.map((hall) => <HallCard key={hall?.id} hall={hall}/>)}
      </section>
    </main>
  )
}

export default HomePage;