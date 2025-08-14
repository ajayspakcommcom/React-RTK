import {memo } from 'react';
import './App.css'
import { Link } from 'react-router';
import AppRoutes from './routes/ AppRoutes';


function App() {

  return (
    <div>
      <nav style={{ display: "flex", gap: 12 }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/test">Test</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <AppRoutes />
    </div>
  )
}

export default memo(App)
