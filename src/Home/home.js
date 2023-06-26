import React from 'react';
import './home.css'

function Home() {
    return (
        <>
            <div className='vES'>
                <p ><span>¡Hola!</span></p>
                <p><span>Soy Tatiana</span></p>
                <p><span>Ingeniera en Multimedia</span></p>

                <button onClick={showEspañol()}>Conoce acerca de mi</button>
            </div>


            <div className='vEN'>
                <p ><span>¡Hi!</span></p>
                <p><span>I'm Tatiana</span></p>
                <p><span>Multimedia Engineer</span></p>

                <button>Know about me</button>
            </div>

            <div>
                <img src=''></img>
            </div>
        </>
    );
}
function showEspañol(){}

export default Home;