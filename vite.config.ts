import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { defineConfig } from 'vite';

export default defineConfig({
    devtools: {
        apply: 'serve',
    },
    html: {
        cspNonce: 'CSP_NONCE',
    },
    plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
    resolve: {
        tsconfigPaths: true,
    },
});
