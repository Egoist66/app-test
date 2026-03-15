import { contextBridge, ipcRenderer } from 'electron';

// Безопасный API для renderer: только то, что явно экспонировано
contextBridge.exposeInMainWorld('electronAPI', {
  // Пример: вызов main process
  ping: () => ipcRenderer.invoke('ping'),
  // Добавляй сюда каналы по мере надобности, например:
  // getAppPath: () => ipcRenderer.invoke('get-app-path'),
  // onMessage: (callback: (msg: string) => void) => {
  //   ipcRenderer.on('message', (_e, msg) => callback(msg));
  // },
});
