import type { Core } from '@strapi/strapi';

const config: Core.Config.Middlewares = [
  'strapi::logger',
   {
    name: 'strapi::errors',
    config: {
      debug: true, // shows full error details
    },
  },
  'strapi::security',
  'strapi::cors',
  'strapi::poweredBy',
  'strapi::body',
  'strapi::query',
  
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];

export default config;
