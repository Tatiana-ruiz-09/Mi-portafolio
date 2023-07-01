import React from 'react';


function Idioma() {
  return (
    <>
      <div className='nav-bar'>
        <p className='cambiarIdioma'
          onClick={cambioEN}>EN</p>

        <p className='cambiarIdioma'
          onClick={cambioES}>ES</p>
      </div>
    </>
  )
}

function cambioES() {
  const espanolTextObj = document.getElementsByClassName("vES");
  const englishTextObj = document.getElementsByClassName("vEN");

  for (var i = 0; i < englishTextObj.length; i++) {
    espanolTextObj[i].style.display = 'block';
    englishTextObj[i].style.display = 'none';
  }
}

function cambioEN() {
  const espanolTextObj = document.getElementsByClassName("vES");
  const englishTextObj = document.getElementsByClassName("vEN");

  for (var i = 0; i < englishTextObj.length; i++) {
    espanolTextObj[i].style.display = 'none';
    englishTextObj[i].style.display = 'block';
  }
}

export { Idioma };
