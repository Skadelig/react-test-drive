import { useState } from 'react'

import './Home.css'
import { NavLink } from 'react-router'

function HomePage() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Home</h1>
      <div className="card">
        <NavLink to="/404">It's 404 page</NavLink>
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
    </>
  )
}

export default HomePage
