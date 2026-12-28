let path = require("path");
let crypto = require("crypto");
let fs = require("fs");
// src/main/agent/core/policy.ts
var DEFAULT_AGENT_POLICY = {
	mode: "ask",
	workspaceIds: "*",
	allowedOrigins: "*"
};
function isPolicyMode(value) {
	return value === "read" || value === "ask" || value === "full";
}
function workspaceAllowed(policy, workspaceId) {
	if (policy.workspaceIds === "*") return true;
	if (!workspaceId) return false;
	return policy.workspaceIds.includes(workspaceId);
}
function originOf(rawUrl) {
	if (!rawUrl) return null;
	try {
		const url = new URL(rawUrl);
		if (url.protocol !== "http:" && url.protocol !== "https:") return null;
		return url.origin;
	} catch {
		return null;
	}
}
function originAllowed(policy, rawUrl) {
	if (policy.allowedOrigins === "*") return true;
	const origin = originOf(rawUrl);
	if (!origin) return false;
	return policy.allowedOrigins.includes(origin);
}
function decideRisk(policy, risk, options = {}) {
	if (risk === "read") return {
		allowed: true,
		needsApproval: false
	};
	if (policy.mode === "read") return {
		allowed: false,
		needsApproval: false,
		reason: "AI access is read-only"
	};
	if ((Boolean(options.consequential) || risk === "consequential") && policy.mode !== "full") return {
		allowed: true,
		needsApproval: true
	};
	if (options.forceApproval && policy.mode !== "full") return {
		allowed: true,
		needsApproval: true
	};
	return {
		allowed: true,
		needsApproval: false
	};
}
function normalizePolicy(input) {
	return {
		mode: isPolicyMode(input.mode) ? input.mode : DEFAULT_AGENT_POLICY.mode,
		workspaceIds: input.workspaceIds === "*" || Array.isArray(input.workspaceIds) ? input.workspaceIds : DEFAULT_AGENT_POLICY.workspaceIds,
		allowedOrigins: input.allowedOrigins === "*" || Array.isArray(input.allowedOrigins) ? input.allowedOrigins : DEFAULT_AGENT_POLICY.allowedOrigins
	};
}
function filterAllowedWorkspaces(policy, workspaces) {
	if (policy.workspaceIds === "*") return workspaces;
	return workspaces.filter((workspace) => workspaceAllowed(policy, workspace.id));
}
// src/main/agent/core/config.ts
function newToken() {
	return (0, crypto.randomBytes)(32).toString("base64url");
}
function tokenPreview(token) {
	return token.length <= 6 ? "••••" : `••••${token.slice(-6)}`;
}
function defaultConfig() {
	const now = Date.now();
	return {
		version: 1,
		enabled: false,
		token: newToken(),
		policy: { ...DEFAULT_AGENT_POLICY },
		createdAt: now,
		rotatedAt: now
	};
}
var AgentConfigStore = class {
	filePath;
	config;
	listener;
	constructor(userDataDir) {
		this.filePath = (0, path.join)(userDataDir, "agent-access.json");
		this.config = this.read();
	}
	get path() {
		return this.filePath;
	}
	get() {
		return {
			...this.config,
			policy: {
				...this.config.policy,
				workspaceIds: Array.isArray(this.config.policy.workspaceIds) ? [...this.config.policy.workspaceIds] : this.config.policy.workspaceIds,
				allowedOrigins: Array.isArray(this.config.policy.allowedOrigins) ? [...this.config.policy.allowedOrigins] : this.config.policy.allowedOrigins
			}
		};
	}
	onChange(listener) {
		this.listener = listener;
	}
	setEnabled(enabled) {
		return this.write({
			...this.config,
			enabled: Boolean(enabled)
		});
	}
	setPolicy(policy) {
		return this.write({
			...this.config,
			policy: normalizePolicy({
				...this.config.policy,
				...policy
			})
		});
	}
	rotateToken() {
		return this.write({
			...this.config,
			token: newToken(),
			rotatedAt: Date.now()
		});
	}
	read() {
		if (!(0, fs.existsSync)(this.filePath)) {
			const fresh = defaultConfig();
			this.persist(fresh);
			return fresh;
		}
		try {
			const parsed = JSON.parse((0, fs.readFileSync)(this.filePath, "utf8"));
			if (parsed.version !== 1 || typeof parsed.token !== "string" || parsed.token.length < 16) return this.reset();
			const base = defaultConfig();
			return {
				version: 1,
				enabled: Boolean(parsed.enabled),
				token: parsed.token,
				policy: normalizePolicy({
					...base.policy,
					...parsed.policy ?? {}
				}),
				createdAt: Number(parsed.createdAt) || base.createdAt,
				rotatedAt: Number(parsed.rotatedAt) || base.rotatedAt
			};
		} catch {
			return this.reset();
		}
	}
	reset() {
		const fresh = {
			...defaultConfig(),
			createdAt: Date.now(),
			rotatedAt: Date.now()
		};
		this.persist(fresh);
		return fresh;
	}
	write(next) {
		this.config = next;
		this.persist(next);
		this.listener?.(this.get());
		return this.get();
	}
	persist(config) {
		try {
			(0, fs.mkdirSync)((0, path.dirname)(this.filePath), { recursive: true });
			const temp = `${this.filePath}.${(0, crypto.randomUUID)()}.tmp`;
			(0, fs.writeFileSync)(temp, JSON.stringify(config, null, 2), {
				encoding: "utf8",
				mode: 384
			});
			(0, fs.renameSync)(temp, this.filePath);
		} catch {
			try {
				(0, fs.writeFileSync)(this.filePath, JSON.stringify(config, null, 2), "utf8");
			} catch {}
		}
	}
};
// src/main/agent/coreDaemon/residency/flavor.ts
function normalizeFlavor(raw) {
	return (raw || "").trim().toLowerCase() || "prod";
}
function detectAppFlavor(input) {
	const explicit = normalizeFlavor(input.envFlavor);
	if (input.envFlavor && input.envFlavor.trim()) return explicit;
	const name = input.appName || "";
	if (/canary/i.test(name)) return "canary";
	if (/showcase/i.test(name)) return "showcase";
	if (/dev/i.test(name) || input.isPackaged === false) return "dev";
	return "prod";
}
function buildId(version, flavor) {
	return `${flavor}@${version || "0.0.0"}`;
}
function newEpoch() {
	return `${Date.now().toString(36)}-${(0, crypto.randomBytes)(5).toString("hex")}`;
}
Object.defineProperty(exports, "AgentConfigStore", {
	enumerable: true,
	get: function() {
		return AgentConfigStore;
	}
});
Object.defineProperty(exports, "buildId", {
	enumerable: true,
	get: function() {
		return buildId;
	}
});
Object.defineProperty(exports, "decideRisk", {
	enumerable: true,
	get: function() {
		return decideRisk;
	}
});
Object.defineProperty(exports, "detectAppFlavor", {
	enumerable: true,
	get: function() {
		return detectAppFlavor;
	}
});
Object.defineProperty(exports, "filterAllowedWorkspaces", {
	enumerable: true,
	get: function() {
		return filterAllowedWorkspaces;
	}
});
Object.defineProperty(exports, "newEpoch", {
	enumerable: true,
	get: function() {
		return newEpoch;
	}
});
Object.defineProperty(exports, "normalizeFlavor", {
	enumerable: true,
	get: function() {
		return normalizeFlavor;
	}
});
Object.defineProperty(exports, "originAllowed", {
	enumerable: true,
	get: function() {
		return originAllowed;
	}
});
Object.defineProperty(exports, "originOf", {
	enumerable: true,
	get: function() {
		return originOf;
	}
});
Object.defineProperty(exports, "tokenPreview", {
	enumerable: true,
	get: function() {
		return tokenPreview;
	}
});
Object.defineProperty(exports, "workspaceAllowed", {
	enumerable: true,
	get: function() {
		return workspaceAllowed;
	}
});
