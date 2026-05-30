import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { cooppilotPlugin } from './vite-plugin-cooppilot';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiKey = env.OPENROUTER_API_KEY ?? '';
  const model = env.COOPPILOT_MODEL ?? 'openrouter/free';

  return {
    plugins: [react(), cooppilotPlugin(apiKey, model)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  };
});
