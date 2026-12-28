import React from 'react'
import "./App.css";

const App = () => {
  const yourName = "Anushka";
  const yourAim = "To Become A Full Stack Developer";
  const intro = "I'm currently learning how to build awesome UIs with React!";
  const funFact = "I love turning my ideas into reality through code";
  return (
    <div className="profile-card">
      
      <h1>Hello, I am {yourName}👋</h1>
      <h2>{yourAim}</h2>
      <p>{intro}</p>
       <p className="fun-fact">
        <strong>Fun Fact:</strong> {funFact}💻!
      </p>
    
      
    </div>
  )
}

export default App
