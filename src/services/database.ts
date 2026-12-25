import { createIndexedDB } from '@tanstack/react-db';

export const database = await createIndexedDB({
    name: 'my-app',
    version: 2,
    stores: ['monsters', 'soulStones'],
});
