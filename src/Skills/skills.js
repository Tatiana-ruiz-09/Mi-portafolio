import React from 'react';
import './skills.css'

function Skills() {
  return (
    <>
        <h1 className='vES'>Habilidades</h1>
        <h1 className='vEN'>Skills</h1>

        <section>
          <p className='vES'>Diseño</p>
          <p className='vEN'>Design</p>

          <div>
            <ul>
              <li> 
                <img src=''></img> photoshop
              </li>
              <li>
                <img src=''></img> illustrator
              </li>
              <li>
                <img src=''></img> After effects
              </li>
              <li>
                <img src=''></img> premiere
              </li>
            </ul>
          </div>
          
        </section>
        
        <section>
          <p className='vES'>Desarrollo Web</p>
          <p className='vEN'>Web Development</p>

          <div>
            <ul>
              <li>
                <img src=''></img> Html
              </li>
              <li>
                <img src=''></img> Css
              </li>
              <li>
                <img src=''></img> Java Script
              </li>
              <li>
                <img src=''></img> React
              </li>
            </ul>
          </div>
          
        </section>
        
        <section>
          <p>E-Learning</p>

          <div>
            <ul>
              <li>
                <img src=''></img> Storyline 360
              </li>
              <li>
                <img src=''></img> Rise 360
              </li>
            </ul>
          </div>
          
        </section>
        
        <section>
          <p>Microsoft Office</p>

          <div>
            <ul>
              <li>
                <img src=''></img> Word
              </li>
              <li>
                <img src=''></img> Excel
              </li>
              <li>
                <img src=''></img> Power Point
              </li>
            </ul>
          </div>
          
        </section>
    </>
  );
}

export {Skills};