"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// You can safely expose APIs here if needed
const electron_1 = require("electron");
electron_1.contextBridge.exposeInMainWorld('ultronEnv', {
    source: 'electron'
});
