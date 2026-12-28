let zod = require("zod");
// packages/contracts/src/models/capabilities.ts
var FREE_CAPABILITIES = Object.freeze({
	tier: "free",
	maxWorkspaces: 1e400,
	maxTabsPerWorkspace: 1e400,
	maxActiveProfiles: 2,
	maxFloatingPanes: 1,
	allowProxy: false,
	allowCustomUa: false,
	autoTabHibernation: false,
	autoSessionRestore: false,
	maxDeviceSeats: 1,
	dualDeviceSeats: false,
	maxActivePowerUps: 1e400,
	allowPremiumPowerUps: false
});
var SOLO_CAPABILITIES = Object.freeze({
	tier: "solo",
	maxWorkspaces: 1e400,
	maxTabsPerWorkspace: 1e400,
	maxActiveProfiles: 1e400,
	maxFloatingPanes: 1e400,
	allowProxy: true,
	allowCustomUa: true,
	autoTabHibernation: true,
	autoSessionRestore: true,
	maxDeviceSeats: 2,
	dualDeviceSeats: true,
	maxActivePowerUps: 1e400,
	allowPremiumPowerUps: true
});
// packages/contracts/src/models/pricing.ts
/** Locked Apposition launch pricing (2026-12-26). */
var PRICING = Object.freeze({
	free: Object.freeze({
		name: "Free",
		monthlyUsd: 0,
		yearlyUsd: 0
	}),
	solo: Object.freeze({
		name: "Solo",
		monthlyUsd: 5,
		yearlyUsd: 48,
		yearlyMonthlyUsd: 4,
		seats: 1,
		maxDevices: 2,
		checkoutPlanId: "65379"
	}),
	team: Object.freeze({
		name: "Team",
		monthlyPerSeatUsd: 8,
		yearlyPerSeatUsd: 72,
		yearlyPerSeatMonthlyUsd: 6,
		minSeats: 2,
		waitlistOnly: true,
		waitlistUrl: "/waitlist/team"
	}),
	founderLifetime: Object.freeze({
		name: "Lifetime",
		priceUsd: 99,
		seats: 1,
		maxDevices: 2,
		licenseCap: 1e3,
		endsAt: "2027-12-31T23:59:59.999Z"
	})
});
Date.parse(PRICING.founderLifetime.endsAt);
// packages/contracts/src/models/demo.ts
/**
* Website demo + recording studio anchor contract.
*
* The live auto-click stories, docs walkthroughs, GIF studio and generated
* videos all drive the real App shell through these DOM anchors. Keeping the
* names here makes a shell rename show up in one place instead of silently
* breaking the website demos.
*/
var DEMO_ANCHORS = {
	profileTrigger: "data-profile-trigger",
	profileOption: "data-profile-id",
	settingsButton: "data-demo-settings",
	windowControl: "data-window-control",
	paletteItem: "data-palette-item",
	gmailProfileTrigger: "data-gmail-profile-trigger",
	dockIcon: "data-dock-icon",
	paneId: "data-pane-id",
	splitAction: "data-action",
	licenseInput: "settings-license-input",
	licenseActivate: "settings-activate-btn"
};
`${DEMO_ANCHORS.profileTrigger}`, `${DEMO_ANCHORS.settingsButton}`, `${DEMO_ANCHORS.dockIcon}`, `${DEMO_ANCHORS.licenseInput}`, `${DEMO_ANCHORS.licenseActivate}`, `${DEMO_ANCHORS.gmailProfileTrigger}`;
// packages/contracts/src/agent/schemas.ts
var agentTargetSchema = zod.z.object({
	ref: zod.z.string().min(1).optional(),
	role: zod.z.string().min(1).optional(),
	name: zod.z.string().min(1).optional(),
	text: zod.z.string().min(1).optional(),
	placeholder: zod.z.string().min(1).optional(),
	selector: zod.z.string().min(1).optional()
}).refine((value) => Object.values(value).some((part) => typeof part === "string" && part.length > 0), { message: "A target needs ref, role+name, text, placeholder, or selector" });
var agentActInputSchema = zod.z.object({
	pane: zod.z.string().min(1),
	target: agentTargetSchema,
	action: zod.z.enum([
		"click",
		"fill",
		"select",
		"check",
		"uncheck",
		"focus",
		"press",
		"scroll"
	]),
	value: zod.z.string().optional(),
	key: zod.z.string().optional(),
	submit: zod.z.boolean().optional(),
	consequential: zod.z.boolean().optional()
});
var agentOpenInputSchema = zod.z.object({
	url: zod.z.string().url().optional(),
	current: zod.z.boolean().optional(),
	workspace: zod.z.string().min(1).optional(),
	visible: zod.z.boolean().optional()
}).refine((value) => Boolean(value.url || value.current), { message: "Provide a url to open or set current=true to open the active Browser page" });
var agentContextInputSchema = zod.z.object({});
var agentCloseInputSchema = zod.z.object({ pane: zod.z.string().min(1) });
var agentObserveInputSchema = zod.z.object({
	pane: zod.z.string().min(1),
	projection: zod.z.enum([
		"controls",
		"summary",
		"text"
	]).optional(),
	maxElements: zod.z.number().int().min(1).max(400).optional(),
	maxChars: zod.z.number().int().min(100).max(4e4).optional(),
	screenshot: zod.z.boolean().optional()
});
var agentExtractInputSchema = zod.z.object({
	pane: zod.z.string().min(1),
	mode: zod.z.enum([
		"text",
		"links",
		"table",
		"fields"
	]).optional(),
	selector: zod.z.string().min(1).optional(),
	fields: zod.z.record(zod.z.string(), zod.z.string()).optional(),
	schema: zod.z.record(zod.z.string(), zod.z.unknown()).optional(),
	maxChars: zod.z.number().int().min(100).max(8e4).optional()
});
var agentReadInputSchema = zod.z.object({
	url: zod.z.string().url().optional(),
	pane: zod.z.string().min(1).optional(),
	workspace: zod.z.string().min(1).optional(),
	maxChars: zod.z.number().int().min(100).max(2e5).optional(),
	offset: zod.z.number().int().min(0).optional(),
	links: zod.z.boolean().optional()
}).refine((value) => Boolean(value.url || value.pane), { message: "Provide a url to read or an open pane id" });
var agentSearchInputSchema = zod.z.object({
	query: zod.z.string().min(1).max(500),
	workspace: zod.z.string().min(1).optional(),
	limit: zod.z.number().int().min(1).max(20).optional(),
	provider: zod.z.enum([
		"auto",
		"duckduckgo",
		"bing",
		"searxng"
	]).optional(),
	providerUrl: zod.z.string().url().optional()
});
var agentMemoryInputSchema = zod.z.object({
	action: zod.z.enum([
		"search",
		"get",
		"changes"
	]),
	workspace: zod.z.string().min(1).optional(),
	query: zod.z.string().min(1).max(500).optional(),
	url: zod.z.string().url().optional(),
	since: zod.z.number().int().min(0).optional(),
	limit: zod.z.number().int().min(1).max(25).optional()
});
var agentRunStepSchema = zod.z.object({
	type: zod.z.enum([
		"act",
		"wait",
		"extract",
		"observe"
	]),
	pane: zod.z.string().min(1).optional(),
	target: agentTargetSchema.optional(),
	action: zod.z.enum([
		"click",
		"fill",
		"select",
		"check",
		"uncheck",
		"focus",
		"press",
		"scroll"
	]).optional(),
	value: zod.z.string().optional(),
	key: zod.z.string().optional(),
	submit: zod.z.boolean().optional(),
	consequential: zod.z.boolean().optional(),
	waitFor: zod.z.object({
		selector: zod.z.string().min(1).optional(),
		text: zod.z.string().min(1).optional(),
		urlIncludes: zod.z.string().min(1).optional(),
		timeoutMs: zod.z.number().int().min(100).max(3e4).optional()
	}).optional(),
	mode: zod.z.enum([
		"text",
		"links",
		"table",
		"fields"
	]).optional(),
	selector: zod.z.string().min(1).optional(),
	fields: zod.z.record(zod.z.string(), zod.z.string()).optional(),
	schema: zod.z.record(zod.z.string(), zod.z.unknown()).optional(),
	projection: zod.z.enum([
		"controls",
		"summary",
		"text"
	]).optional()
});
var agentRunInputSchema = zod.z.object({
	pane: zod.z.string().min(1).optional(),
	workspace: zod.z.string().min(1).optional(),
	stopOnError: zod.z.boolean().optional(),
	steps: zod.z.array(agentRunStepSchema).min(1).max(40)
});
var agentLayoutInputSchema = zod.z.object({
	action: zod.z.enum(["activate", "split"]),
	workspaceId: zod.z.string().min(1).optional(),
	tabId: zod.z.string().min(1).optional(),
	paneId: zod.z.string().min(1).optional(),
	direction: zod.z.enum([
		"left",
		"right",
		"top",
		"bottom",
		"horizontal",
		"vertical"
	]).optional(),
	url: zod.z.string().url().optional()
});
var agentSiteToolsInputSchema = zod.z.object({
	pane: zod.z.string().min(1),
	action: zod.z.enum(["list", "call"]),
	name: zod.z.string().min(1).optional(),
	args: zod.z.record(zod.z.string(), zod.z.unknown()).optional()
});
var agentHandoffInputSchema = zod.z.object({
	pane: zod.z.string().min(1).optional(),
	reason: zod.z.string().min(1).max(500),
	timeoutMs: zod.z.number().int().min(5e3).max(3e5).optional()
});
var agentActivityInputSchema = zod.z.object({ limit: zod.z.number().int().min(1).max(100).optional() });
var agentReceiptInputSchema = zod.z.object({
	workspace: zod.z.string().min(1).optional(),
	pane: zod.z.string().min(1).optional(),
	limit: zod.z.number().int().min(1).max(100).optional(),
	screenshot: zod.z.boolean().optional()
});
var agentWatchInputSchema = zod.z.object({
	action: zod.z.enum([
		"add",
		"list",
		"remove",
		"check"
	]),
	workspace: zod.z.string().min(1).optional(),
	id: zod.z.string().min(1).optional(),
	url: zod.z.string().url().optional(),
	everySeconds: zod.z.number().int().min(10).max(86400).optional(),
	steps: zod.z.array(agentRunStepSchema).min(1).max(20).optional(),
	limit: zod.z.number().int().min(1).max(100).optional()
});
var agentPortfolioStepSchema = zod.z.object({
	type: zod.z.enum([
		"wait",
		"extract",
		"observe"
	]),
	waitFor: zod.z.object({
		selector: zod.z.string().min(1).optional(),
		text: zod.z.string().min(1).optional(),
		urlIncludes: zod.z.string().min(1).optional(),
		timeoutMs: zod.z.number().int().min(100).max(3e4).optional()
	}).optional(),
	mode: zod.z.enum([
		"text",
		"links",
		"table",
		"fields"
	]).optional(),
	selector: zod.z.string().min(1).optional(),
	fields: zod.z.record(zod.z.string(), zod.z.string()).optional(),
	schema: zod.z.record(zod.z.string(), zod.z.unknown()).optional(),
	projection: zod.z.enum([
		"controls",
		"summary",
		"text"
	]).optional()
});
var agentPortfolioInputSchema = zod.z.object({
	workspaces: zod.z.array(zod.z.string().min(1)).min(1).max(8),
	url: zod.z.string().url(),
	steps: zod.z.array(agentPortfolioStepSchema).min(1).max(30),
	maxChars: zod.z.number().int().min(100).max(8e4).optional()
});
// packages/contracts/src/models/shortcuts.ts
var DEFAULT_SHORTCUTS = [
	{
		id: "next_tab",
		key: "]",
		mod: true,
		shift: true,
		label: "Next Tab",
		category: "Navigation"
	},
	{
		id: "next_tab_ctrl",
		key: "tab",
		ctrl: true,
		label: "Next Tab (Control+Tab)",
		category: "Navigation"
	},
	{
		id: "next_tab_alt",
		key: "arrowright",
		mod: true,
		label: "Next Tab (Arrow)",
		category: "Navigation"
	},
	{
		id: "prev_tab",
		key: "[",
		mod: true,
		shift: true,
		label: "Previous Tab",
		category: "Navigation"
	},
	{
		id: "prev_tab_ctrl",
		key: "tab",
		ctrl: true,
		shift: true,
		label: "Previous Tab (Control+Shift+Tab)",
		category: "Navigation"
	},
	{
		id: "prev_tab_alt",
		key: "arrowleft",
		mod: true,
		label: "Previous Tab (Arrow)",
		category: "Navigation"
	},
	{
		id: "next_workspace",
		key: "arrowdown",
		mod: true,
		label: "Next Workspace",
		category: "Navigation"
	},
	{
		id: "prev_workspace",
		key: "arrowup",
		mod: true,
		label: "Previous Workspace",
		category: "Navigation"
	},
	{
		id: "next_workspace_shift",
		key: "arrowdown",
		mod: true,
		shift: true,
		label: "Next Workspace (Shift)",
		category: "Navigation"
	},
	{
		id: "prev_workspace_shift",
		key: "arrowup",
		mod: true,
		shift: true,
		label: "Previous Workspace (Shift)",
		category: "Navigation"
	},
	{
		id: "history_back",
		key: "[",
		code: "BracketLeft",
		mod: true,
		label: "Back in History",
		category: "Navigation"
	},
	{
		id: "history_forward",
		key: "]",
		code: "BracketRight",
		mod: true,
		label: "Forward in History",
		category: "Navigation"
	},
	{
		id: "new_tab",
		key: "t",
		mod: true,
		label: "New Split Pane / Tab",
		category: "General"
	},
	{
		id: "new_tab_alt",
		key: "t",
		alt: true,
		label: "New Split Pane / Tab (Alt+T)",
		category: "General"
	},
	{
		id: "force_new_tab",
		key: "n",
		mod: true,
		label: "New Tab (Direct)",
		category: "General"
	},
	{
		id: "close_tab",
		key: "w",
		mod: true,
		label: "Close Active Pane / Tab",
		category: "General"
	},
	{
		id: "close_tab_alt",
		key: "w",
		alt: true,
		label: "Close Pane (Alt+W)",
		category: "General"
	},
	{
		id: "close_tab_f4",
		code: "F4",
		mod: true,
		label: "Close Tab (F4)",
		category: "General"
	},
	{
		id: "reopen_tab",
		key: "t",
		mod: true,
		shift: true,
		label: "Reopen Closed Tab",
		category: "General"
	},
	{
		id: "undo_closed",
		key: "z",
		mod: true,
		label: "Undo Closed Item",
		category: "General"
	},
	{
		id: "pin_tab",
		key: "p",
		mod: true,
		shift: true,
		label: "Pin / Unpin Tab",
		category: "General"
	},
	{
		id: "new_workspace",
		key: "n",
		mod: true,
		shift: true,
		label: "New Workspace",
		category: "General"
	},
	{
		id: "cmd_palette",
		key: "k",
		mod: true,
		label: "Command Palette",
		category: "General"
	},
	{
		id: "cmd_palette_space",
		key: " ",
		alt: true,
		label: "Command Palette (Alt+Space)",
		category: "General"
	},
	{
		id: "focus_address",
		key: "l",
		mod: true,
		label: "Focus Address Bar",
		category: "General"
	},
	{
		id: "focus_address_d",
		key: "d",
		alt: true,
		label: "Focus Address Bar (Alt+D)",
		category: "General"
	},
	{
		id: "find_in_page",
		key: "f",
		mod: true,
		label: "Find in Page",
		category: "General"
	},
	{
		id: "cheat_sheet",
		key: "/",
		mod: true,
		label: "Show Keyboard Shortcuts",
		category: "General"
	},
	{
		id: "cheat_sheet_alt",
		key: "f1",
		label: "Show Keyboard Shortcuts (F1)",
		category: "General"
	},
	{
		id: "escape",
		code: "Escape",
		label: "Escape",
		category: "General"
	},
	{
		id: "split_right",
		key: "d",
		mod: true,
		label: "Split Screen Right",
		category: "Layout"
	},
	{
		id: "split_vert",
		code: "Backslash",
		mod: true,
		label: "Split Vertically",
		category: "Layout"
	},
	{
		id: "split_vert_alt",
		key: "d",
		mod: true,
		shift: true,
		label: "Split Vertically (Shift)",
		category: "Layout"
	},
	{
		id: "split_horiz",
		key: "e",
		mod: true,
		shift: true,
		label: "Split Horizontally",
		category: "Layout"
	},
	{
		id: "split_left",
		key: "arrowleft",
		mod: true,
		alt: true,
		label: "Split Left",
		category: "Layout"
	},
	{
		id: "split_down",
		key: "arrowdown",
		mod: true,
		alt: true,
		label: "Split Down",
		category: "Layout"
	},
	{
		id: "split_up",
		key: "arrowup",
		mod: true,
		alt: true,
		label: "Split Up",
		category: "Layout"
	},
	{
		id: "lock_grid",
		key: "l",
		mod: true,
		shift: true,
		label: "Lock Layout Grid",
		category: "Layout"
	},
	{
		id: "undo_layout",
		key: "z",
		mod: true,
		alt: true,
		label: "Undo Layout Change",
		category: "Layout"
	},
	{
		id: "redo_layout",
		key: "y",
		mod: true,
		alt: true,
		label: "Redo Layout Change",
		category: "Layout"
	},
	{
		id: "swap_pane_up",
		key: "arrowup",
		alt: true,
		shift: true,
		label: "Swap Pane Up",
		category: "Layout"
	},
	{
		id: "swap_pane_down",
		key: "arrowdown",
		alt: true,
		shift: true,
		label: "Swap Pane Down",
		category: "Layout"
	},
	{
		id: "swap_pane_left",
		key: "arrowleft",
		alt: true,
		shift: true,
		label: "Swap Pane Left",
		category: "Layout"
	},
	{
		id: "swap_pane_right",
		key: "arrowright",
		alt: true,
		shift: true,
		label: "Swap Pane Right",
		category: "Layout"
	},
	{
		id: "focus_pane_up",
		key: "arrowup",
		alt: true,
		label: "Focus Pane Up",
		category: "Layout"
	},
	{
		id: "focus_pane_down",
		key: "arrowdown",
		alt: true,
		label: "Focus Pane Down",
		category: "Layout"
	},
	{
		id: "focus_pane_left",
		key: "arrowleft",
		alt: true,
		label: "Focus Pane Left",
		category: "Layout"
	},
	{
		id: "focus_pane_right",
		key: "arrowright",
		alt: true,
		label: "Focus Pane Right",
		category: "Layout"
	},
	{
		id: "reload",
		key: "r",
		mod: true,
		label: "Reload",
		category: "View"
	},
	{
		id: "reload_hard",
		key: "r",
		mod: true,
		alt: true,
		label: "Hard Reload (Cache Bypass)",
		category: "View"
	},
	{
		id: "reload_f5",
		key: "f5",
		label: "Reload (F5)",
		category: "View"
	},
	{
		id: "zen_mode",
		key: "z",
		alt: true,
		label: "Toggle Zen Mode",
		category: "View"
	},
	{
		id: "zen_mode_f11",
		code: "F11",
		label: "Zen Mode (F11)",
		category: "View"
	},
	{
		id: "maximize_pane",
		key: "f",
		alt: true,
		label: "Maximize Pane",
		category: "View"
	},
	{
		id: "toggle_immersion",
		key: "f",
		mod: true,
		shift: true,
		label: "Toggle Immersion",
		category: "View"
	},
	{
		id: "mute_pane",
		key: "m",
		mod: true,
		shift: true,
		label: "Mute/Unmute Pane",
		category: "View"
	},
	{
		id: "zoom_in",
		key: "=",
		mod: true,
		label: "Zoom In",
		category: "View"
	},
	{
		id: "zoom_out",
		key: "-",
		mod: true,
		label: "Zoom Out",
		category: "View"
	},
	{
		id: "zoom_reset",
		key: "0",
		mod: true,
		label: "Reset Zoom",
		category: "View"
	},
	{
		id: "toggle_devtools",
		key: "i",
		mod: true,
		alt: true,
		label: "Web Inspector",
		category: "View"
	},
	{
		id: "toggle_devtools_f12",
		key: "f12",
		label: "Developer Tools (F12)",
		category: "View"
	},
	{
		id: "toggle_internal_devtools",
		key: "f12",
		shift: true,
		label: "Internal DevTools",
		category: "View"
	},
	{
		id: "toggle_director",
		key: "r",
		mod: true,
		shift: true,
		label: "Proof Studio",
		category: "View"
	},
	{
		id: "switch_profile",
		key: "p",
		alt: true,
		label: "Cycle Session Profile",
		category: "Workspace"
	}
];
var BROWSER_SHORTCUTS = [
	{
		id: "browser_toggle",
		key: "b",
		mod: true,
		shift: true,
		label: "Open Browser",
		category: "Browser"
	},
	{
		id: "browser_home",
		key: "h",
		mod: true,
		shift: true,
		label: "Home",
		category: "Browser"
	},
	{
		id: "browser_pages",
		key: "a",
		mod: true,
		shift: true,
		label: "Pages",
		category: "Browser"
	},
	{
		id: "browser_new_page",
		key: "t",
		mod: true,
		label: "New page",
		category: "Browser"
	},
	{
		id: "browser_close_page",
		key: "w",
		mod: true,
		label: "Close page",
		category: "Browser"
	},
	{
		id: "browser_reopen_page",
		key: "t",
		mod: true,
		shift: true,
		label: "Reopen closed page",
		category: "Browser"
	},
	{
		id: "browser_address",
		key: "l",
		mod: true,
		label: "Focus address bar",
		category: "Browser"
	},
	{
		id: "browser_save_board",
		key: "d",
		mod: true,
		label: "Save page to Board",
		category: "Browser"
	},
	{
		id: "browser_split",
		code: "Backslash",
		mod: true,
		label: "Split view",
		category: "Browser"
	},
	{
		id: "browser_cycle_pages",
		key: "tab",
		mod: true,
		label: "Cycle pages",
		category: "Browser"
	}
];
[...DEFAULT_SHORTCUTS, ...BROWSER_SHORTCUTS];
// packages/contracts/src/models/guided-tours/recipes-core.ts
var CORE_TOURS = {
	"split-screen": {
		slug: "split-screen",
		title: "Split a page side by side",
		steps: [
			{
				title: "Pick an open page",
				body: "Right-click any page in the workspace to open the pane menu.",
				target: "[data-pane-id]",
				advanceEvent: "app:show-context-menu"
			},
			{
				title: "Split to the right",
				body: "Choose Split Right. You can also press Ctrl or Cmd and the backslash key to split vertically.",
				target: "[data-action=\"split-right\"]",
				advanceEvent: "app:split-pane"
			},
			{
				title: "Resize and keep going",
				body: "Drag the divider to give either page more room. The layout is saved to this computer automatically."
			}
		]
	},
	"separate-logins": {
		slug: "separate-logins",
		title: "Use a separate login for one page",
		steps: [
			{
				title: "Open the profile menu",
				body: "The profile menu switches which saved login a page uses.",
				target: "[data-profile-trigger=\"true\"]",
				advanceEvent: "app:toggle-active-profile-menu"
			},
			{
				title: "Choose another login",
				body: "Pick another profile. The page reloads under that login while every other page stays signed in.",
				target: "[data-profile-id]"
			},
			{
				title: "Check the others stayed signed in",
				body: "Switch back at any time. Each profile keeps its own cookies, storage and optional proxy."
			}
		]
	},
	workspaces: {
		slug: "workspaces",
		title: "Switch to another workspace",
		steps: [
			{
				title: "Open the workspace switcher",
				body: "Click the active workspace name in the top bar to see every workspace.",
				target: "[data-mode-switch=\"workspace\"]",
				advanceSelector: "[data-shell-switchboard]",
				advanceWhen: "present"
			},
			{
				title: "Pick a workspace",
				body: "Each workspace keeps its own boards and default login. Pick one to switch the whole window.",
				target: "[data-workspace-row]",
				advanceSelector: "[data-shell-switchboard]",
				advanceWhen: "absent"
			},
			{
				title: "You are in the new workspace",
				body: "Switch back the same way. Apposition remembers the last workspace and board you used."
			}
		]
	},
	"keyboard-shortcuts": {
		slug: "keyboard-shortcuts",
		title: "Find and change keyboard shortcuts",
		steps: [
			{
				title: "Open Settings",
				body: "Settings holds the full list of actions you can remap.",
				target: "[data-demo-settings=\"true\"]",
				advanceSelector: "#settings-page-title",
				advanceWhen: "present"
			},
			{
				title: "Open Keyboard shortcuts",
				body: "Choose Keyboard shortcuts in Settings, then click any shortcut to record a new key."
			},
			{
				title: "Keep the quick sheet handy",
				body: "Press Ctrl or Cmd and the slash key at any time to open the shortcut sheet."
			}
		]
	}
};
// packages/contracts/src/models/guided-tours/recipes-browser.ts
var BROWSER_TOURS = {
	"browser-pages": {
		slug: "browser-pages",
		title: "Use the Browser and its Pages list",
		steps: [
			{
				title: "Open the Browser",
				body: "Use the Browser for pages you open while researching. Your workspace boards stay as you left them.",
				target: "[data-mode-switch=\"browser\"]",
				advanceSelector: "[data-browser-pill]",
				advanceWhen: "present"
			},
			{
				title: "Open Pages",
				body: "Press Ctrl or Cmd and Shift and A, or click Pages. Pinned pages appear at the top, followed by every open page.",
				target: "[data-browser-pages-toggle]",
				advanceSelector: "[data-browser-pages]",
				advanceWhen: "present"
			},
			{
				title: "Pin the pages you use all day",
				body: "Use the page menu to pin a page. Pinned pages sit in the Browser bar and never go to sleep."
			}
		]
	},
	"save-page-to-board": {
		slug: "save-page-to-board",
		title: "Save a Browser page to a Board",
		steps: [
			{
				title: "Open the Browser",
				body: "Open the page in the Browser first. The saved page keeps its current login profile.",
				target: "[data-mode-switch=\"browser\"]",
				advanceSelector: "[data-browser-pill]",
				advanceWhen: "present"
			},
			{
				title: "Save this page to a Board",
				body: "Choose Save to Board, or press Ctrl or Cmd and D.",
				target: "[data-save-to-board]",
				advanceSelector: "[data-save-to-board-popover]",
				advanceWhen: "present"
			},
			{
				title: "Pick a workspace and Board",
				body: "Choose the workspace that should own the page, then pick an existing Board or create a new one.",
				target: "[data-save-to-board-popover]"
			}
		]
	},
	"sleeping-pages": {
		slug: "sleeping-pages",
		title: "See how sleeping pages keep your place",
		steps: [
			{
				title: "Open the Browser",
				body: "Background pages in the Browser stop running when they are not needed, while your workspace stays untouched.",
				target: "[data-mode-switch=\"browser\"]",
				advanceSelector: "[data-browser-pill]",
				advanceWhen: "present"
			},
			{
				title: "Open Pages",
				body: "Pages that are asleep stay in the Pages list with a small sleep mark. Open one to wake it on the same address.",
				target: "[data-browser-pages-toggle]",
				advanceSelector: "[data-browser-pages]",
				advanceWhen: "present"
			},
			{
				title: "Check the sleep count",
				body: "The Browser bar shows how many pages are asleep. Pinned pages, calls, audio, and pages with an unfinished form stay awake.",
				target: "[data-browser-pill]"
			}
		]
	}
};
({
	...CORE_TOURS,
	...BROWSER_TOURS
});
function parseDocsDeepLink(url) {
	if (!url || !url.startsWith("apposition://")) return null;
	const rest = url.slice(13);
	if (rest !== "docs" && !rest.startsWith("docs/") && !rest.startsWith("docs?")) return null;
	const pathAndQuery = rest.slice(4).replace(/^\/+/, "");
	if (!pathAndQuery) return null;
	const [pathPart, queryPart = ""] = pathAndQuery.split("?");
	const slug = pathPart.split("#")[0].replace(/\/+$/, "").trim();
	if (!slug || !/^[a-z0-9-]+$/.test(slug)) return null;
	const params = new URLSearchParams(queryPart);
	return {
		slug,
		guide: params.get("guide") === "1" || params.get("guide") === "true"
	};
}
Object.defineProperty(exports, "FREE_CAPABILITIES", {
	enumerable: true,
	get: function() {
		return FREE_CAPABILITIES;
	}
});
Object.defineProperty(exports, "SOLO_CAPABILITIES", {
	enumerable: true,
	get: function() {
		return SOLO_CAPABILITIES;
	}
});
Object.defineProperty(exports, "agentActInputSchema", {
	enumerable: true,
	get: function() {
		return agentActInputSchema;
	}
});
Object.defineProperty(exports, "agentActivityInputSchema", {
	enumerable: true,
	get: function() {
		return agentActivityInputSchema;
	}
});
Object.defineProperty(exports, "agentCloseInputSchema", {
	enumerable: true,
	get: function() {
		return agentCloseInputSchema;
	}
});
Object.defineProperty(exports, "agentContextInputSchema", {
	enumerable: true,
	get: function() {
		return agentContextInputSchema;
	}
});
Object.defineProperty(exports, "agentExtractInputSchema", {
	enumerable: true,
	get: function() {
		return agentExtractInputSchema;
	}
});
Object.defineProperty(exports, "agentHandoffInputSchema", {
	enumerable: true,
	get: function() {
		return agentHandoffInputSchema;
	}
});
Object.defineProperty(exports, "agentLayoutInputSchema", {
	enumerable: true,
	get: function() {
		return agentLayoutInputSchema;
	}
});
Object.defineProperty(exports, "agentMemoryInputSchema", {
	enumerable: true,
	get: function() {
		return agentMemoryInputSchema;
	}
});
Object.defineProperty(exports, "agentObserveInputSchema", {
	enumerable: true,
	get: function() {
		return agentObserveInputSchema;
	}
});
Object.defineProperty(exports, "agentOpenInputSchema", {
	enumerable: true,
	get: function() {
		return agentOpenInputSchema;
	}
});
Object.defineProperty(exports, "agentPortfolioInputSchema", {
	enumerable: true,
	get: function() {
		return agentPortfolioInputSchema;
	}
});
Object.defineProperty(exports, "agentReadInputSchema", {
	enumerable: true,
	get: function() {
		return agentReadInputSchema;
	}
});
Object.defineProperty(exports, "agentReceiptInputSchema", {
	enumerable: true,
	get: function() {
		return agentReceiptInputSchema;
	}
});
Object.defineProperty(exports, "agentRunInputSchema", {
	enumerable: true,
	get: function() {
		return agentRunInputSchema;
	}
});
Object.defineProperty(exports, "agentSearchInputSchema", {
	enumerable: true,
	get: function() {
		return agentSearchInputSchema;
	}
});
Object.defineProperty(exports, "agentSiteToolsInputSchema", {
	enumerable: true,
	get: function() {
		return agentSiteToolsInputSchema;
	}
});
Object.defineProperty(exports, "agentWatchInputSchema", {
	enumerable: true,
	get: function() {
		return agentWatchInputSchema;
	}
});
Object.defineProperty(exports, "parseDocsDeepLink", {
	enumerable: true,
	get: function() {
		return parseDocsDeepLink;
	}
});
