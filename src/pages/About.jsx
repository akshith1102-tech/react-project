import { Link } from 'react-router-dom'
import './About.css'

function About() {
  return (
    <div className="about-container">
      <h1>About Us</h1>
      <p>
        This is a demonstration of a modern React application built with Vite and React Router.
      </p>
      <h2>Features:</h2>
      <ul>
        <li>Fast development with Vite</li>
        <li>Client-side routing with React Router</li>
        <li>Responsive design</li>
        <li>Modern React patterns</li>
      </ul>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </div>
  )
}

export default About
