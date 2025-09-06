import { NavLink } from 'react-router';
import './404.css';

function NotFoundPage() {
  return (
    <>
      <h1>NotFoundPage</h1>
      <NavLink to="/">Home</NavLink>
    </>
  )
}

export default NotFoundPage
