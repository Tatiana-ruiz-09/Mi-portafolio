import React from 'react';
import './contact.css'
import { ReactComponent as LinkedinSGV } from './icons/linkedin.svg';
import { ReactComponent as MailSVG } from './icons/mail.svg';
import { ReactComponent as WhatsappSVG } from './icons/whatsapp.svg';

function Contact() {
    return (
      <>
      <h1 className='vES'>Contacto</h1>
        <h1 className='vEN'>Contact</h1>

        <div>
          <img src=''></img>
        </div>
        <section>
          <div>
          <WhatsappSVG fill={"white"} /> +57 304 141 2953
          </div>
          <div>
          <LinkedinSGV fill={"white"} /> https://www.linkedin.com/in/kelly-ruiz-09/
          </div>
          <div>
          <MailSVG fill={"white"} /> kellyruiz2209@gmail.com
          </div>
        </section>
      </>
    );
  }
  
  export {Contact};