import React from 'react';
import {createRoot,hydrateRoot} from 'react-dom/client';
import App from './App';
import './styles.css';
const el=document.getElementById('root');
if(!el) throw new Error('No se encontró el contenedor de la aplicación');
if(el.firstElementChild && !el.querySelector('#sysapp-prerender')) {
  hydrateRoot(el,<App/>);
} else {
  el.replaceChildren();
  createRoot(el).render(<App/>);
}
