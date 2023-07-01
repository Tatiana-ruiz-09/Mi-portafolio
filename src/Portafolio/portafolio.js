import React from 'react';
import './portafolio.css'

function Portafolio() {
  return (
    <>
      <h1 className='vES'>Portafolio</h1>
      <h1 className='vEN'>Portfolio</h1>

      <p className='vES'>Proyectos en Adobe XD</p>
      <p className='vEN'>Projects in Adobe XD</p>
      <section className='portafolio-elements'>
        <div className='portafolio portafolio-der'>
          <img className='preview preview-img' src=''></img>
          <p className='preview preview-txt'>Explicación</p>
        </div>

        <div className='portafolio portafolio-izq'>
          <img className='preview preview-img' src=''></img>
          <p className='preview preview-txt'> Explicación</p>
        </div>
      </section>

      <p className='vES'>Ilustraciones</p>
      <p className='vEN'>Illustrations</p>

      <section className='portafolio-elements'>
        <div className='portafolio portafolio-der'>
          <img className='preview preview-img' src=''></img>
          <p className='preview preview-txt'>Explicación</p>
        </div>

        <div className='portafolio portafolio-izq'>
          <img className='preview preview-img' src=''></img>
          <p className='preview preview-txt'> Explicación</p>
        </div>
      </section>

    </>
  );
}

export { Portafolio };