let electron = require("electron");
const require_agentKernel = require("./chunks/agentKernel-DV73jyHy.js");
// src/preload/agentPane.ts
try {
	electron.contextBridge.executeInMainWorld({ func: require_agentKernel.installAgentPageShims });
} catch {}
try {
	require_agentKernel.initAgentKernel();
} catch {}
