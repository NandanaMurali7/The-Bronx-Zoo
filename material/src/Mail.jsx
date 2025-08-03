import React from 'react'
import './Mail.css';

function Mail() {
  const btnFollowUS=()=>{
    alert("Thank you for following us!")
  }
  return (
    <div>
      <div className='box'>
        <div className='form'>
            <h1>THE BRONX ZOO</h1>
        </div>
        <div className='form2'>
        <div>
        <input type="email"placeholder='Enter your email' />
        </div>
        <div>
        <button className='btn2' onClick={btnFollowUS}>Follow Us!</button>
        </div>
      </div>
        
      <div className='list'>
        <ul>
          <li>Privacy Policy</li>
          <li>Terms of Service</li>
          <li>Cookie Consent</li>
        </ul>
      </div>
        </div>
        
    </div>
  )
}

export default Mail
