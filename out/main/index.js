// src/main/index.ts
var args = process.argv;
if (args.includes("--agent-core")) Promise.resolve().then(() => require("./chunks/main-5sBt--gk.js")).then((module) => module.startAgentCoreDaemon());
else if (args.includes("--agent-worker")) Promise.resolve().then(() => require("./chunks/main-CQXRsP2S.js")).then((module) => module.startAgentWorker());
else Promise.resolve().then(() => require("./chunks/appMain-CIbd7mt4.js"));
