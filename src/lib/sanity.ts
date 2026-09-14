import { createClient } from '@sanity/client';

export const client = createClient({
  projectId: 'tx9tjp6',
  dataset: 'production',
  useCdn: false,
  apiVersion: '2024-03-15',
});
