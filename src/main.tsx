import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import './styles.css';
import '@fontsource-variable/manrope';
import '@fontsource/cormorant-garamond/400.css';
import './refinements.css';
import './edition.css';
import './journal.css';
import './atelier.css';
import './shawl-film.css';
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
import './navigation.css';
import './size-guide.css';
import './warm-navigation.css';
import './storefront-update.css';

import './cream-theme.css';
import './collection-weave.css';

import './luxury.css';

import './textile-refinement.css';

import './shawl-display.css';

// Dialog autofocus and focus restoration can happen without a pointer event.
const clearKeyboardMode = () => document.documentElement.removeAttribute('data-keyboard-input')
document.addEventListener('pointerdown', clearKeyboardMode, true)
document.addEventListener('touchstart', clearKeyboardMode, { capture:true, passive:true })
document.addEventListener('keydown', event => {
  if (event.key === 'Tab' || event.key.startsWith('Arrow')) {
    document.documentElement.setAttribute('data-keyboard-input', '')
  }
}, true)
