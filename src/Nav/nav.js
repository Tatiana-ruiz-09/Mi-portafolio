import React from 'react';
import './nav.css';
import { ReactComponent as HomeSVG } from './icons/home.svg';
import { ReactComponent as UserSVG } from './icons/user.svg';
import { ReactComponent as ResumeSVG } from './icons/resume.svg';
import { ReactComponent as SkillsSVG } from './icons/skills.svg';
import { ReactComponent as PortafolioSVG } from './icons/portafolio.svg';
import { ReactComponent as ContactSVG } from './icons/contact.svg';
import { Idioma } from '../idioma';

function Nav() {
    
    return (
        <>        
            <div className='nav-bar'>
                <ul>
                    <li> <a href="/home"><HomeSVG fill={"white"} /></a> </li>
                    <li> <a href="/about"><UserSVG fill={"white"} /></a> </li>
                    <li> <a href="/resume"><ResumeSVG fill={"white"} /></a> </li>
                    <li> <a href="/skills"><SkillsSVG fill={"white"} /></a> </li>
                    <li> <a href="/portafolio"><PortafolioSVG fill={"white"} /></a> </li>
                    <li> <a href="/contact"><ContactSVG fill={"white"} /></a> </li>
                </ul>
            </div>
            <Idioma/>
        </>
    );
}

export {Nav};