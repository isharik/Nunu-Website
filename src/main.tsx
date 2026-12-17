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

// A dialog can transfer keyboard-style focus to its first button after a tap.
// Track the initiating input so focus remains visible for keyboard navigation.
document.addEventListener('pointerdown', event => {
  document.documentElement.toggleAttribute('data-touch-input', event.pointerType === 'touch');
}, true);
document.addEventListener('keydown', () => {
  document.documentElement.removeAttribute('data-touch-input');
}, true);
