import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import net from 'node:net';
import { spawn, type ChildProcess } from 'node:child_process';

function autoStartBff(): Plugin {
  let bffProc: ChildProcess | null = null;
  return {
    name: 'auto-start-bff',
    apply: 'serve',
    configureServer(server) {
      const checkPort = () =>
        new Promise<boolean>((resolve) => {
          const sock = net.createConnection({ host: '127.0.0.1', port: 3001 });
          sock.once('connect', () => {
            sock.destroy();
            resolve(true);
          });
          sock.once('error', () => {
            sock.destroy();
            resolve(false);
          });
        });

      checkPort().then((isOpen) => {
        if (isOpen || bffProc) return;
        bffProc = spawn('npx', ['tsx', 'server/index.ts'], {
          env: { ...process.env, PORT: '3001' },
          stdio: 'inherit',
          shell: process.platform === 'win32'
        });
      });

      server.httpServer?.once('close', () => {
        if (bffProc && !bffProc.killed) {
          bffProc.kill();
          bffProc = null;
        }
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), autoStartBff()],
  server: {
    port: 5173,
    proxy: {
      '/api/bff': 'http://127.0.0.1:3001'
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
