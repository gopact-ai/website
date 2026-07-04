import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const sidebars: SidebarsConfig = {
  manualSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Getting started',
      items: ['getting-started/install', 'getting-started/quickstart'],
    },
    {
      type: 'category',
      label: 'Core concepts',
      items: ['concepts/workflows', 'concepts/observability', 'concepts/resumability'],
    },
    {
      type: 'category',
      label: 'Project resources',
      items: ['resources/repositories', 'resources/contact'],
    },
  ],
};

export default sidebars;
