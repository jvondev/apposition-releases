// src/main/agent/rpc.ts
var JsonLineChannel = class {
	socket;
	onMessage;
	buffer = "";
	constructor(socket, onMessage) {
		this.socket = socket;
		this.onMessage = onMessage;
		socket.setEncoding("utf8");
		socket.on("data", (chunk) => this.onData(chunk));
	}
	get open() {
		return !this.socket.destroyed;
	}
	onData(chunk) {
		this.buffer += chunk;
		let index = this.buffer.indexOf("\n");
		while (index >= 0) {
			const line = this.buffer.slice(0, index).trim();
			this.buffer = this.buffer.slice(index + 1);
			if (line) try {
				this.onMessage(JSON.parse(line));
			} catch {}
			index = this.buffer.indexOf("\n");
		}
	}
	send(message) {
		if (!this.socket.destroyed) this.socket.write(JSON.stringify(message) + "\n");
	}
	close() {
		this.socket.destroy();
	}
};
Object.defineProperty(exports, "JsonLineChannel", {
	enumerable: true,
	get: function() {
		return JsonLineChannel;
	}
});
