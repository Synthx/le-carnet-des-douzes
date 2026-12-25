import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { defineConfig } from 'vitest/config';

// https://vite.dev/config/
export default defineConfig({
    devtools: {
        apply: 'serve',
    },
    plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
    resolve: {
        tsconfigPaths: true,
    },
    test: {
        include: ['src/**/*.spec.ts'],
    },
});
