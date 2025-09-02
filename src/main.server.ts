import 'zone.js/node'; // SSR zone support
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { config } from './app/app.config.server'; // use merged server config

const bootstrap = () =>
  bootstrapApplication(App, config).catch((err) => console.error(err));

export default bootstrap; // <-- 👈 add default export for SSR
