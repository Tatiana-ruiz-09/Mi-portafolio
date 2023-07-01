import React from 'react';
import './home.css'

function Home() {
    return (
        <>
            <div className='vES info-home'>
                <p ><span>¡Hola!</span></p>
                <p><span>Soy Tatiana</span></p>
                <p><span>Ingeniera en Multimedia</span></p>
                <button>Conoce acerca de mi</button>
            </div>


            <div className='vEN info-home'>
                <p ><span>¡Hi!</span></p>
                <p><span>I'm Tatiana</span></p>
                <p><span>Multimedia Engineer</span></p>
                
                <button>Know about me</button>
            </div>

            <div className='photo-home'>
                <img src=''></img>
            </div>
        </>
    );
}

export default Home;