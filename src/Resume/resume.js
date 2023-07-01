import React from 'react';
import './resume.css'

function Resume() {
    return (
      <>
      <div className='vES'>
        <h1>Experiencia</h1>
        <section>
          <p>Educación</p>

          <div>
            <p>2016 - 2022</p>
            <p>Ingeniería en Multimedia</p>
            <p>Universidad Militar Nueva Granada</p>
          </div>
          
          <div>
            <p>2020-1</p>
            <p>Intercambio estudiantil - México</p>
            <p>Universidad Popular Autónoma del Estado de Puebla</p>
          </div>
        </section>
      </div>

      
      <div className='vEN'>
        <h1>Resume</h1>
        <section>
          <p>Education</p>

          <div>
            <p>2016 - 2022</p>
            <p>Multimedia Engineer</p>
            <p>Universidad Militar Nueva Granada</p>
          </div>
          
          <div>
            <p>2020-1</p>
            <p>Student exchange - México</p>
            <p>Universidad Popular Autónoma del Estado de Puebla</p>
          </div>
        </section>
      </div>
      </>
    );
  }
  
  export {Resume};