import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='bg'>
   <div className="wholepage"> 
    
        <h3 className="contact">Contact Us</h3>
        <div className="fnline">
         <div>
         <label htmlFor="firstname">FirstName <span className='required'>*</span></label>
         <input type="text" id="name" name="firstname"
          className="firstnameinput" required/>
        </div>
        <div>
           <label htmlFor="lastname">LastName <span className='required'>*</span></label>
         <input type="text" id="name" name="lastname"
          className="lastnameinput" required/>
         </div>
         </div>

         <div className="emailline">
              <label htmlFor="Email">Email Address  <span className='required'>*</span></label>
              <input type="text" id="email" name="Email"
                className='emailinput' required />
            </div>

            <div className="secondline">

            <div >
            <label htmlFor="QueryType"> QueryType <span className='required'>*</span></label>
            
            <input type="text" id="name" name="name" className='query'
             placeholder='General Enquiry' required/>
            </div>

            <div >
            <label htmlFor="QueryType" ></label>
            <input type="text" id="name" name="name" className='support'
             placeholder='support request'/>
            </div>
             </div>
            <div className='messages'>
              <div>
              <label htmlFor="Message">Message<span className='required'>*</span></label>
              <input type="text" id="text" name="message"className='messageinput' />
            </div>
            </div>
            <div className='consent'>
              <input type="button"id="consent" name="consent" />

              <label className='consenttoo' htmlFor="consent">I consent to being contacted by the Team</label>
            
            </div>
             <div className="submit">Submit</div>   
     </div>
   </div>
  )
}

export default App
