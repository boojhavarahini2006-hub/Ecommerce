import { Link } from 'react-router-dom';
export default function NotFound() {
  return <main className="not-found"><span className="eyebrow">OOPS — WRONG TURN</span><h1>404<span>.</span></h1><h2>This page wandered off.</h2><p>Let's get you back to the good finds.</p><Link to="/" className="primary-button">Back to home</Link></main>;
}
