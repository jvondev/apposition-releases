"use strict";
const electron = require("electron");
const preload = require("@electron-toolkit/preload");
const path = require("path");
require("./chunks/geo-B-L3UPPc.js");
function asPaneId(id) {
  return id;
}
const IPC_CHANNELS = {
  DB: {
    GET_INITIAL_STATE: "db.getInitialAppState",
    GET_WORKSPACES: "db.getWorkspaces",
    CREATE_WORKSPACE: "db.createWorkspace",
    UPDATE_WORKSPACE: "db.updateWorkspace",
    DELETE_WORKSPACE: "db.deleteWorkspace",
    SET_WORKSPACE_DEFAULT_PROFILE: "db.setWorkspaceDefaultProfile",
    SET_TAB_DEFAULT_PROFILE: "db.setTabDefaultProfile",
    UPDATE_PANE_PROFILES_FOR_WORKSPACE: "db.updatePaneProfilesForWorkspace",
    UPDATE_PANE_PROFILES_FOR_TAB: "db.updatePaneProfilesForTab",
    GET_TABS: "db.getTabs",
    CREATE_TAB: "db.createTab",
    UPDATE_TAB: "db.updateTab",
    DELETE_TAB: "db.deleteTab",
    MOVE_NODE_TO_TAB: "db.moveNodeToTab",
    GET_PROFILES: "db.getProfiles",
    CREATE_PROFILE: "db.createProfile",
    UPDATE_PROFILE: "db.updateProfile",
    DELETE_PROFILE: "db.deleteProfile",
    GET_NODES: "db.getNodes",
    SAVE_NODE: "db.saveNode",
    DELETE_NODE: "db.deleteNode",
    SAVE_TAB_LAYOUT: "db.saveTabLayout",
    SET_UI_MODE: "db.setUiMode"
  },
  WINDOW: {
    MINIMIZE: "window.minimize",
    MAXIMIZE: "window.maximize",
    CLOSE: "window.close",
    TOGGLE_FULLSCREEN: "window.toggle-fullscreen",
    SET_FULLSCREEN: "window.set-fullscreen",
    IS_FULLSCREEN: "window.is-fullscreen",
    OPEN_EXTERNAL: "window.openExternal",
    SET_IGNORE_MOUSE_EVENTS: "set-ignore-mouse-events",
    SET_WAKE_REGIONS: "set-wake-regions",
    OPEN_INTERNAL_DEVTOOLS: "app.openInternalDevTools",
    CLOSE_INTERNAL_DEVTOOLS: "app.closeInternalDevTools"
  },
  VIEW: {
    RELOAD: "view.reload",
    SCREENSHOT: "view.screenshot",
    CAPTURE_FULL_PAGE: "view.captureFullPage",
    CAPTURE_VIEWPORT: "view.captureViewport",
    GET_SEARCH_SUGGESTIONS: "view.getSearchSuggestions",
    REGISTER_WEB_CONTENTS: "view.registerWebContents",
    CREATE_PANE: "view.createPane",
    SET_BOUNDS: "view.setBounds",
    SET_ALL_BOUNDS: "view.setAllBounds",
    DESTROY_PANE: "view.destroyPane",
    NAVIGATE: "view.navigate",
    FOCUS: "view.focusPane",
    SET_AUDIO_MUTED: "view.setAudioMuted",
    REPARENT: "view.reparentPane",
    SET_DEVICE_EMULATION: "view.setDeviceEmulation",
    SET_NETWORK_THROTTLE: "view.setNetworkThrottle",
    EXTRACT_READER_MODE: "view.extractReaderMode",
    PICK_COLOR: "view.pickColor",
    COPY_IMAGE: "view.copyImage",
    GO_BACK: "view.goBack",
    GO_FORWARD: "view.goForward",
    GO_TO_INDEX: "view.goToIndex",
    GET_NAV_HISTORY: "view.getNavHistory"
  },
  SEARCH: {
    FIND_IN_ALL_PANES: "search.findInAllPanes",
    STOP_FIND: "search.stopFind"
  },
  CATALOG: {
    GET_DISCOVERED: "catalog.getDiscovered",
    SAVE_DISCOVERED: "catalog.saveDiscovered",
    DELETE_DISCOVERED: "catalog.deleteDiscovered",
    SAVE_USER_PRESET: "catalog.saveUserPreset",
    GET_USER_PRESETS: "catalog.getUserPresets",
    DELETE_USER_PRESET: "catalog.deleteUserPreset",
    RECORD_SPLIT_SESSION: "catalog.recordSplitSession",
    GET_LAST_SPLIT_SESSION: "catalog.getLastSplitSession"
  },
  MEMORY: {
    GET_STATS: "memory.getStats",
    SUSPEND_PANE: "memory.suspendPane",
    RESUME_PANE: "memory.resumePane"
  },
  OVERLAY: {
    FORWARD_POINTER: "overlay.forwardPointer",
    CURSOR: "overlay.cursor",
    SHOW: "overlay.show",
    HIDE: "overlay.hide",
    INTENT: "overlay.intent",
    SPECS: "overlay.specs"
  },
  LICENSING: {
    ACTIVATE: "licensing.activate",
    VALIDATE: "licensing.validate",
    DEACTIVATE: "licensing.deactivate",
    GET_KEY: "licensing.getKey",
    GET_STATE: "licensing.getState",
    CHECK_PREMIUM: "licensing.checkPremium",
    GET_CAPABILITIES: "licensing.getCapabilities",
    IS_DEV: "licensing.isDev",
    GET_CHECKOUT_URL: "licensing.getCheckoutUrl",
    SAVE_ATTRIBUTION: "licensing.saveAttribution",
    CHECK_FOR_UPDATES: "updater.check"
  },
  CHANGELOG: {
    GET_STATUS: "changelog.getStatus",
    MARK_SEEN: "changelog.markSeen",
    GET_RELEASES: "changelog.getReleases"
  },
  AUTH: {
    CLEAR_SITE_DATA: "auth.clearSiteData",
    START_RELAY: "auth.startRelay",
    OPEN_GOOGLE_AUTH: "auth.openGoogleAuth",
    CONNECT_ACCOUNT: "auth.connectAccount",
    DISCONNECT_ACCOUNT: "auth.disconnectAccount",
    SCAN_IDENTITIES: "auth.scanIdentities",
    EXPORT_VAULT: "vault.exportSession",
    IMPORT_VAULT: "vault.importSession"
  },
  METRICS: {
    MEMORY: "metrics.memory",
    PREFETCH: "net.prefetch"
  },
  TEARING: {
    UPDATE: "tear-update",
    HIDE: "tear-hide",
    COMMIT: "tear-commit"
  },
  UPDATER: {
    CHECK: "updater.check",
    DOWNLOAD: "updater.download",
    APPLY: "updater.apply",
    GET_STATE: "updater.getState",
    OPEN_EXTERNAL: "updater.openExternal"
  },
  PRIVACY: {
    GET_STATE: "privacy.getState",
    SET_ENABLED: "privacy.setEnabled",
    SET_GLOBAL_ENABLED: "privacy.setGlobalEnabled",
    SET_MODE: "privacy.setMode",
    PAUSE_SITE: "privacy.pauseSite",
    RESUME_SITE: "privacy.resumeSite",
    ALLOW_SITE: "privacy.allowSite",
    DISALLOW_SITE: "privacy.disallowSite",
    RETRY_PACK: "privacy.retryPack",
    SHADOW_DIFF: "privacy.shadowDiff",
    PICK_ELEMENT: "privacy.pickElement",
    PICKED_LIST: "privacy.pickedList",
    CLEAR_PICKED: "privacy.clearPicked"
  },
  EVENTS: {
    FULLSCREEN_CHANGED: "window:fullscreen-changed",
    MAXIMIZE_CHANGED: "window:maximize-changed",
    UPDATE_STATE_CHANGED: "app:update-state-changed",
    PRIVACY_CHANGED: "app:privacy-changed",
    AUTH_DETECTED: "pane.auth-detected",
    DEEP_LINK_WORKSPACE: "app.deep-link.workspace",
    DEEP_LINK_LICENSE: "app.deep-link.license",
    OPEN_IN_NEW_PANE: "open-in-new-pane",
    TOAST: "app:toast",
    VIEW_NAVIGATED: "view.navigated",
    VIEW_MEDIA_STATUS: "view.media-status",
    VIEW_CRASHED: "view.crashed",
    FORWARDED_KEY: "forwarded-key",
    DEVTOOLS_CLOSED: "view.devtools-closed",
    AUTH_COMPLETED: "app.auth-completed",
    PROFILES_UPDATED: "app.profiles-updated",
    PROFILE_IDENTITIES_UPDATED: "app.profile-identities-updated",
    CONTEXT_MENU_NATIVE: "view.context-menu-native",
    CONTEXT_MENU_SHOW: "view.context-menu-show",
    CONTEXT_MENU_DISMISS: "view.context-menu-dismiss",
    VIEW_FOCUS_WC: "view.focus-wc",
    SPLIT_PANE_WC: "app:split-pane-wc",
    MAXIMIZE_PANE_WC: "app:maximize-pane-wc",
    CLOSE_PANE_WC: "app:close-pane-wc",
    PANE_RELOADED_WC: "pane.reloaded-wc",
    VIEW_LOAD_START: "view.load-start",
    VIEW_LOADED: "view.loaded",
    PANE_FIRST_PAINT: "pane.first-paint",
    PANE_MEDIA_TIMESTAMP: "pane.media-timestamp",
    PANE_MEDIA_PLAYING: "pane.media-playing",
    PANE_DYNAMIC_MEDIA_STATUS: "pane.dynamic-media-status",
    PANE_SCROLL_POSITION: "pane.scroll-position",
    PANE_IDENTITY_HARVESTED: "pane.identity-harvested",
    PANE_MANIFEST_HARVESTED: "pane.manifest-harvested",
    PANE_SEMANTIC_TITLE: "pane.semantic-title",
    PANE_FOCUS_CHANGE: "pane.focus-change",
    PANE_CLICKED: "pane.clicked",
    PANE_NOTIFICATION_POSTED: "pane.notification-posted",
    PANE_LINK_INTENT: "pane:link-intent",
    GUEST_CONTEXT_PROBE: "guest:context-probe",
    AIRSPACE_CHROME_CLICKED: "airspace:chrome-clicked",
    AIRSPACE_CHROME_ENTERED: "airspace:chrome-entered",
    AIRSPACE_CONTEXT_GESTURE: "airspace:context-gesture",
    UI_MOUNTED: "app:ui-mounted",
    FOCUS_OVERLAY_WINDOW: "app:focus-overlay-window",
    WINDOW_FOCUS_MAIN: "window.focus-main",
    VIEW_UPDATE_PROFILE: "view.updateProfile",
    VIEW_CAPTURE: "view.capture",
    TRPC_IPC: "trpc-ipc"
  },
  COMMUNICATOR: {
    SHOW_DRAWER: "communicator.showDrawer",
    HIDE_DRAWER: "communicator.hideDrawer",
    GET_STATE: "communicator.getState",
    CREATE_STACK: "communicator.createStack",
    UPDATE_STACK: "communicator.updateStack",
    DELETE_STACK: "communicator.deleteStack",
    CREATE_APP: "communicator.createApp",
    UPDATE_APP: "communicator.updateApp",
    DELETE_APP: "communicator.deleteApp",
    SAVE_PROVIDER: "communicator.saveProvider",
    DELETE_PROVIDER: "communicator.deleteProvider",
    CAPTURE_SNAPSHOT: "communicator.captureSnapshot",
    DESTROY_VIEW: "communicator.destroyView",
    RELOAD_APP: "communicator.reloadApp"
  },
  AUDIO: {
    TOGGLE_MUTE: "audio:toggle-mute",
    TOGGLE_MASTER_MUTE: "audio:toggle-master-mute",
    GET_ACTIVE_SOURCES: "audio:get-active-sources"
  },
  PROXY: {
    TEST_CONNECTION: "proxy.test-connection",
    GET_TELEMETRY: "proxy.get-telemetry"
  },
  SHADOW_VAULT: {
    SAVE_STATE: "vault:save-shadow-state",
    GET_STATE: "vault:get-shadow-state"
  }
};
function createIpcClient(ipcRenderer) {
  return {
    db: {
      getInitialAppState: () => ipcRenderer.invoke(IPC_CHANNELS.DB.GET_INITIAL_STATE),
      getWorkspaces: () => ipcRenderer.invoke(IPC_CHANNELS.DB.GET_WORKSPACES),
      createWorkspace: (id, name, icon) => ipcRenderer.invoke(IPC_CHANNELS.DB.CREATE_WORKSPACE, id, name, icon),
      updateWorkspace: (id, name, icon) => ipcRenderer.invoke(IPC_CHANNELS.DB.UPDATE_WORKSPACE, id, name, icon),
      deleteWorkspace: (id) => ipcRenderer.invoke(IPC_CHANNELS.DB.DELETE_WORKSPACE, id),
      setWorkspaceDefaultProfile: (id, profileId) => ipcRenderer.invoke(IPC_CHANNELS.DB.SET_WORKSPACE_DEFAULT_PROFILE, id, profileId),
      setTabDefaultProfile: (id, profileId) => ipcRenderer.invoke(IPC_CHANNELS.DB.SET_TAB_DEFAULT_PROFILE, id, profileId),
      updatePaneProfilesForWorkspace: (workspaceId, profileId) => ipcRenderer.invoke(IPC_CHANNELS.DB.UPDATE_PANE_PROFILES_FOR_WORKSPACE, workspaceId, profileId),
      updatePaneProfilesForTab: (tabId, profileId) => ipcRenderer.invoke(IPC_CHANNELS.DB.UPDATE_PANE_PROFILES_FOR_TAB, tabId, profileId),
      getTabs: (workspaceId) => ipcRenderer.invoke(IPC_CHANNELS.DB.GET_TABS, workspaceId),
      createTab: (id, workspaceId, name) => ipcRenderer.invoke(IPC_CHANNELS.DB.CREATE_TAB, id, workspaceId, name),
      updateTab: (id, name, customName) => ipcRenderer.invoke(IPC_CHANNELS.DB.UPDATE_TAB, id, name, customName),
      deleteTab: (id) => ipcRenderer.invoke(IPC_CHANNELS.DB.DELETE_TAB, id),
      moveNodeToTab: (nodeId, targetTabId) => ipcRenderer.invoke(IPC_CHANNELS.DB.MOVE_NODE_TO_TAB, nodeId, targetTabId),
      getProfiles: () => ipcRenderer.invoke(IPC_CHANNELS.DB.GET_PROFILES),
      createProfile: (id, name, color, is_ephemeral, proxy_server, user_agent) => ipcRenderer.invoke(IPC_CHANNELS.DB.CREATE_PROFILE, id, name, color, is_ephemeral, proxy_server, user_agent),
      updateProfile: (id, name, color, is_ephemeral, proxy_server, user_agent) => ipcRenderer.invoke(IPC_CHANNELS.DB.UPDATE_PROFILE, id, name, color, is_ephemeral, proxy_server, user_agent),
      deleteProfile: (id) => ipcRenderer.invoke(IPC_CHANNELS.DB.DELETE_PROFILE, id),
      getNodes: (tabId) => ipcRenderer.invoke(IPC_CHANNELS.DB.GET_NODES, tabId),
      saveNode: (node) => ipcRenderer.send(IPC_CHANNELS.DB.SAVE_NODE, node),
      deleteNode: (id) => ipcRenderer.send(IPC_CHANNELS.DB.DELETE_NODE, id),
      saveTabLayout: (tabId, layoutState) => ipcRenderer.send(IPC_CHANNELS.DB.SAVE_TAB_LAYOUT, tabId, layoutState),
      setUiMode: (mode) => ipcRenderer.invoke(IPC_CHANNELS.DB.SET_UI_MODE, mode)
    },
    window: {
      minimize: () => ipcRenderer.send(IPC_CHANNELS.WINDOW.MINIMIZE),
      maximize: () => ipcRenderer.send(IPC_CHANNELS.WINDOW.MAXIMIZE),
      close: () => ipcRenderer.send(IPC_CHANNELS.WINDOW.CLOSE),
      toggleFullScreen: () => ipcRenderer.send(IPC_CHANNELS.WINDOW.TOGGLE_FULLSCREEN),
      setFullScreen: (flag) => ipcRenderer.send(IPC_CHANNELS.WINDOW.SET_FULLSCREEN, flag),
      isFullScreen: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW.IS_FULLSCREEN),
      openExternal: (url) => ipcRenderer.send(IPC_CHANNELS.WINDOW.OPEN_EXTERNAL, url),
      setIgnoreMouseEvents: (ignore, options) => ipcRenderer.send(IPC_CHANNELS.WINDOW.SET_IGNORE_MOUSE_EVENTS, ignore, options),
      setWakeRegions: (rects) => ipcRenderer.send(IPC_CHANNELS.WINDOW.SET_WAKE_REGIONS, rects),
      openInternalDevTools: () => ipcRenderer.send(IPC_CHANNELS.WINDOW.OPEN_INTERNAL_DEVTOOLS),
      closeInternalDevTools: () => ipcRenderer.send(IPC_CHANNELS.WINDOW.CLOSE_INTERNAL_DEVTOOLS)
    },
    view: {
      reload: (paneId, hard) => ipcRenderer.send(IPC_CHANNELS.VIEW.RELOAD, paneId, hard),
      screenshot: (paneId) => ipcRenderer.send(IPC_CHANNELS.VIEW.SCREENSHOT, paneId),
      getSearchSuggestions: (query) => ipcRenderer.invoke(IPC_CHANNELS.VIEW.GET_SEARCH_SUGGESTIONS, query),
      registerWebContents: (paneId, wcId) => ipcRenderer.send(IPC_CHANNELS.VIEW.REGISTER_WEB_CONTENTS, paneId, wcId),
      createPane: (req) => ipcRenderer.send(IPC_CHANNELS.VIEW.CREATE_PANE, req),
      setBounds: (paneId, rect) => ipcRenderer.send(IPC_CHANNELS.VIEW.SET_BOUNDS, paneId, rect),
      setAllBounds: (boundsMap) => ipcRenderer.send(IPC_CHANNELS.VIEW.SET_ALL_BOUNDS, boundsMap),
      destroyPane: (paneId) => ipcRenderer.send(IPC_CHANNELS.VIEW.DESTROY_PANE, paneId),
      navigate: (paneId, url) => ipcRenderer.send(IPC_CHANNELS.VIEW.NAVIGATE, paneId, url),
      focus: (paneId) => ipcRenderer.send(IPC_CHANNELS.VIEW.FOCUS, paneId),
      setAudioMuted: (paneId, muted) => ipcRenderer.send(IPC_CHANNELS.VIEW.SET_AUDIO_MUTED, paneId, muted)
    },
    licensing: {
      activate: (key, email) => ipcRenderer.invoke(IPC_CHANNELS.LICENSING.ACTIVATE, key, email),
      validate: (key) => ipcRenderer.invoke(IPC_CHANNELS.LICENSING.VALIDATE, key),
      deactivate: () => ipcRenderer.invoke(IPC_CHANNELS.LICENSING.DEACTIVATE),
      getKey: () => ipcRenderer.invoke(IPC_CHANNELS.LICENSING.GET_KEY),
      getState: () => ipcRenderer.invoke(IPC_CHANNELS.LICENSING.GET_STATE),
      checkPremium: () => ipcRenderer.invoke(IPC_CHANNELS.LICENSING.CHECK_PREMIUM),
      getCapabilities: () => ipcRenderer.invoke(IPC_CHANNELS.LICENSING.GET_CAPABILITIES),
      isDev: () => ipcRenderer.invoke(IPC_CHANNELS.LICENSING.IS_DEV),
      getCheckoutUrl: () => ipcRenderer.invoke(IPC_CHANNELS.LICENSING.GET_CHECKOUT_URL),
      saveAttribution: (ref, affiliateId) => ipcRenderer.invoke(IPC_CHANNELS.LICENSING.SAVE_ATTRIBUTION, ref, affiliateId),
      checkForUpdates: () => ipcRenderer.invoke(IPC_CHANNELS.UPDATER.CHECK)
    },
    updater: {
      getState: () => ipcRenderer.invoke(IPC_CHANNELS.UPDATER.GET_STATE),
      checkForUpdates: () => ipcRenderer.invoke(IPC_CHANNELS.UPDATER.CHECK),
      downloadUpdate: () => ipcRenderer.invoke(IPC_CHANNELS.UPDATER.DOWNLOAD),
      applyUpdate: () => ipcRenderer.invoke(IPC_CHANNELS.UPDATER.APPLY),
      openExternal: (url) => ipcRenderer.invoke(IPC_CHANNELS.UPDATER.OPEN_EXTERNAL, url)
    },
    changelog: {
      getStatus: () => ipcRenderer.invoke(IPC_CHANNELS.CHANGELOG.GET_STATUS),
      markSeen: (version) => ipcRenderer.invoke(IPC_CHANNELS.CHANGELOG.MARK_SEEN, version),
      getReleases: () => ipcRenderer.invoke(IPC_CHANNELS.CHANGELOG.GET_RELEASES)
    },
    auth: {
      clearSiteData: (origin, profileId) => ipcRenderer.invoke(IPC_CHANNELS.AUTH.CLEAR_SITE_DATA, origin, profileId),
      startRelay: (targetUrl, profileId, paneId) => ipcRenderer.invoke(IPC_CHANNELS.AUTH.START_RELAY, targetUrl, profileId, paneId),
      openGoogleAuth: (options) => ipcRenderer.invoke(IPC_CHANNELS.AUTH.OPEN_GOOGLE_AUTH, options),
      connectAccount: (options) => ipcRenderer.invoke(IPC_CHANNELS.AUTH.CONNECT_ACCOUNT, options),
      disconnectAccount: (providerId, profileId) => ipcRenderer.invoke(IPC_CHANNELS.AUTH.DISCONNECT_ACCOUNT, providerId, profileId),
      scanIdentities: (profileId) => ipcRenderer.invoke(IPC_CHANNELS.AUTH.SCAN_IDENTITIES, profileId),
      exportVault: (profileId, secretKey) => ipcRenderer.invoke(IPC_CHANNELS.AUTH.EXPORT_VAULT, profileId, secretKey),
      importVault: (encryptedPayload, secretKey) => ipcRenderer.invoke(IPC_CHANNELS.AUTH.IMPORT_VAULT, encryptedPayload, secretKey)
    },
    metrics: {
      memory: () => ipcRenderer.invoke(IPC_CHANNELS.METRICS.MEMORY),
      prefetch: (url) => ipcRenderer.send(IPC_CHANNELS.METRICS.PREFETCH, url)
    },
    catalog: {
      getDiscovered: () => ipcRenderer.invoke(IPC_CHANNELS.CATALOG.GET_DISCOVERED),
      saveDiscovered: (app) => ipcRenderer.invoke(IPC_CHANNELS.CATALOG.SAVE_DISCOVERED, app),
      deleteDiscovered: (domain) => ipcRenderer.invoke(IPC_CHANNELS.CATALOG.DELETE_DISCOVERED, domain),
      saveUserPreset: (preset) => ipcRenderer.invoke(IPC_CHANNELS.CATALOG.SAVE_USER_PRESET, preset),
      getUserPresets: (workspaceId) => ipcRenderer.invoke(IPC_CHANNELS.CATALOG.GET_USER_PRESETS, workspaceId),
      deleteUserPreset: (id) => ipcRenderer.invoke(IPC_CHANNELS.CATALOG.DELETE_USER_PRESET, id),
      recordSplitSession: (session) => ipcRenderer.invoke(IPC_CHANNELS.CATALOG.RECORD_SPLIT_SESSION, session),
      getLastSplitSession: (workspaceId) => ipcRenderer.invoke(IPC_CHANNELS.CATALOG.GET_LAST_SPLIT_SESSION, workspaceId)
    },
    tearing: {
      update: (paneId, x, y) => ipcRenderer.send(IPC_CHANNELS.TEARING.UPDATE, paneId, x, y),
      hide: (paneId) => ipcRenderer.send(IPC_CHANNELS.TEARING.HIDE, paneId),
      commit: (paneId) => ipcRenderer.send(IPC_CHANNELS.TEARING.COMMIT, paneId)
    },
    privacy: {
      getState: (clientId) => ipcRenderer.invoke(IPC_CHANNELS.PRIVACY.GET_STATE, clientId),
      setEnabled: (clientId, enabled) => ipcRenderer.invoke(IPC_CHANNELS.PRIVACY.SET_ENABLED, clientId, enabled),
      setGlobalEnabled: (enabled) => ipcRenderer.invoke(IPC_CHANNELS.PRIVACY.SET_GLOBAL_ENABLED, enabled),
      setMode: (clientId, mode) => ipcRenderer.invoke(IPC_CHANNELS.PRIVACY.SET_MODE, clientId, mode),
      pauseSite: (clientId, host) => ipcRenderer.invoke(IPC_CHANNELS.PRIVACY.PAUSE_SITE, clientId, host),
      resumeSite: (clientId, host) => ipcRenderer.invoke(IPC_CHANNELS.PRIVACY.RESUME_SITE, clientId, host),
      allowSite: (clientId, host) => ipcRenderer.invoke(IPC_CHANNELS.PRIVACY.ALLOW_SITE, clientId, host),
      disallowSite: (clientId, host) => ipcRenderer.invoke(IPC_CHANNELS.PRIVACY.DISALLOW_SITE, clientId, host),
      retryPack: (clientId, packId) => ipcRenderer.invoke(IPC_CHANNELS.PRIVACY.RETRY_PACK, clientId, packId),
      shadowDiff: (clientId, url) => ipcRenderer.invoke(IPC_CHANNELS.PRIVACY.SHADOW_DIFF, clientId, url),
      pickElement: (clientId) => ipcRenderer.invoke(IPC_CHANNELS.PRIVACY.PICK_ELEMENT, clientId),
      pickedList: (clientId, host) => ipcRenderer.invoke(IPC_CHANNELS.PRIVACY.PICKED_LIST, clientId, host),
      clearPicked: (clientId, host) => ipcRenderer.invoke(IPC_CHANNELS.PRIVACY.CLEAR_PICKED, clientId, host)
    }
  };
}
function createIpcEvents(ipcRenderer) {
  return {
    onViewNavigated: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.VIEW_NAVIGATED, handler);
      return () => ipcRenderer.removeListener(IPC_CHANNELS.EVENTS.VIEW_NAVIGATED, handler);
    },
    onViewFaviconUpdated: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on("view.favicon-updated", handler);
      return () => ipcRenderer.removeListener("view.favicon-updated", handler);
    },
    onViewMediaStatus: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.VIEW_MEDIA_STATUS, handler);
      return () => ipcRenderer.removeListener(
        IPC_CHANNELS.EVENTS.VIEW_MEDIA_STATUS,
        handler
      );
    },
    onViewCrashed: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.VIEW_CRASHED, handler);
      return () => ipcRenderer.removeListener(IPC_CHANNELS.EVENTS.VIEW_CRASHED, handler);
    },
    onToast: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.TOAST, handler);
      return () => ipcRenderer.removeListener(IPC_CHANNELS.EVENTS.TOAST, handler);
    },
    onForwardedKey: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.FORWARDED_KEY, handler);
      return () => ipcRenderer.removeListener(IPC_CHANNELS.EVENTS.FORWARDED_KEY, handler);
    },
    onAuthCompleted: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.AUTH_COMPLETED, handler);
      return () => ipcRenderer.removeListener(
        IPC_CHANNELS.EVENTS.AUTH_COMPLETED,
        handler
      );
    },
    onProfilesUpdated: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.PROFILES_UPDATED, handler);
      return () => ipcRenderer.removeListener(
        IPC_CHANNELS.EVENTS.PROFILES_UPDATED,
        handler
      );
    },
    onNativeContextMenu: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.CONTEXT_MENU_NATIVE, handler);
      return () => ipcRenderer.removeListener(
        IPC_CHANNELS.EVENTS.CONTEXT_MENU_NATIVE,
        handler
      );
    },
    onContextMenuShow: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.CONTEXT_MENU_SHOW, handler);
      return () => ipcRenderer.removeListener(
        IPC_CHANNELS.EVENTS.CONTEXT_MENU_SHOW,
        handler
      );
    },
    onContextMenuDismiss: (callback) => {
      const handler = () => callback();
      ipcRenderer.on(IPC_CHANNELS.EVENTS.CONTEXT_MENU_DISMISS, handler);
      return () => ipcRenderer.removeListener(
        IPC_CHANNELS.EVENTS.CONTEXT_MENU_DISMISS,
        handler
      );
    },
    onViewFocusWc: (callback) => {
      const handler = (_, wcId) => callback(wcId);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.VIEW_FOCUS_WC, handler);
      return () => ipcRenderer.removeListener(IPC_CHANNELS.EVENTS.VIEW_FOCUS_WC, handler);
    },
    onSplitPaneWc: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.SPLIT_PANE_WC, handler);
      return () => ipcRenderer.removeListener(IPC_CHANNELS.EVENTS.SPLIT_PANE_WC, handler);
    },
    onMaximizePaneWc: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.MAXIMIZE_PANE_WC, handler);
      return () => ipcRenderer.removeListener(
        IPC_CHANNELS.EVENTS.MAXIMIZE_PANE_WC,
        handler
      );
    },
    onClosePaneWc: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.CLOSE_PANE_WC, handler);
      return () => ipcRenderer.removeListener(IPC_CHANNELS.EVENTS.CLOSE_PANE_WC, handler);
    },
    onPaneReloadedWc: (callback) => {
      const handler = (_, wcId) => callback(wcId);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.PANE_RELOADED_WC, handler);
      return () => ipcRenderer.removeListener(
        IPC_CHANNELS.EVENTS.PANE_RELOADED_WC,
        handler
      );
    },
    onDevToolsClosed: (callback) => {
      const handler = (_, paneId) => callback(paneId);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.DEVTOOLS_CLOSED, handler);
      return () => ipcRenderer.removeListener(
        IPC_CHANNELS.EVENTS.DEVTOOLS_CLOSED,
        handler
      );
    },
    onWorkspaceDeepLink: (callback) => {
      const handler = (_, workspaceId) => callback(workspaceId);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.DEEP_LINK_WORKSPACE, handler);
      return () => ipcRenderer.removeListener(
        IPC_CHANNELS.EVENTS.DEEP_LINK_WORKSPACE,
        handler
      );
    },
    onOpenInNewPane: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.OPEN_IN_NEW_PANE, handler);
      return () => ipcRenderer.removeListener(
        IPC_CHANNELS.EVENTS.OPEN_IN_NEW_PANE,
        handler
      );
    },
    onViewLoadStart: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.VIEW_LOAD_START, handler);
      return () => ipcRenderer.removeListener(
        IPC_CHANNELS.EVENTS.VIEW_LOAD_START,
        handler
      );
    },
    onViewLoaded: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.VIEW_LOADED, handler);
      return () => ipcRenderer.removeListener(IPC_CHANNELS.EVENTS.VIEW_LOADED, handler);
    },
    onPaneFirstPaint: (callback) => {
      const handler = (_, data) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.EVENTS.PANE_FIRST_PAINT, handler);
      return () => ipcRenderer.removeListener(IPC_CHANNELS.EVENTS.PANE_FIRST_PAINT, handler);
    },
    onAccelerator: (callback) => {
      const handler = (_, accelerator) => callback(accelerator);
      ipcRenderer.on("app:accelerator", handler);
      return () => ipcRenderer.removeListener("app:accelerator", handler);
    }
  };
}
function getWebview(paneId) {
  return document.getElementById("webview-" + paneId);
}
const webviewHelpers = {
  viewCreate: (paneId, url) => {
    const el = getWebview(paneId);
    if (el && url && el.src !== url) {
      el.src = url;
    }
  },
  viewUpdateProfile: (paneId, profileId) => {
    const el = getWebview(paneId);
    if (el) {
      el.setAttribute(
        "partition",
        profileId === "main" ? "persist:main" : `persist:${profileId}`
      );
    }
  },
  viewOpenDevTools: (paneId) => {
    const el = getWebview(paneId);
    if (el) {
      try {
        el.openDevTools();
      } catch (e) {
        console.error("Failed to open webview devtools:", e);
      }
    }
  },
  viewCloseDevTools: (paneId) => {
    const el = getWebview(paneId);
    if (el) {
      try {
        el.closeDevTools();
      } catch (e) {
        console.error("Failed to close webview devtools:", e);
      }
    }
  },
  viewHideDevTools: () => {
    const webviews = document.querySelectorAll("webview");
    webviews.forEach((wv) => {
      try {
        wv.closeDevTools();
      } catch {
      }
    });
  },
  viewFocus: (paneId) => {
    const el = getWebview(paneId);
    if (el) {
      try {
        el.focus();
      } catch {
      }
    }
  },
  viewLoadURL: (paneId, url, options) => {
    const el = getWebview(paneId);
    if (el) {
      if (options?.clearHistory) {
        try {
          el.clearHistory();
        } catch {
        }
      }
      try {
        const current = typeof el.getURL === "function" ? el.getURL() : el.src;
        if (current === url) return;
      } catch {
      }
      if (typeof el.loadURL === "function") {
        try {
          const p = el.loadURL(url);
          if (p && typeof p.catch === "function") {
            p.catch(() => {
            });
          }
          return;
        } catch {
        }
      }
      el.src = url;
    }
  },
  viewGoBack: (paneId) => {
    const el = getWebview(paneId);
    if (el) {
      if (typeof el.canGoBack === "function" && el.canGoBack()) {
        try {
          el.goBack();
          return;
        } catch {
        }
      }
      try {
        el.executeJavaScript("window.history.back()").catch(() => {
        });
      } catch {
      }
    }
  },
  viewGoForward: (paneId) => {
    const el = getWebview(paneId);
    if (el) {
      if (typeof el.canGoForward === "function" && el.canGoForward()) {
        try {
          el.goForward();
          return;
        } catch {
        }
      }
      try {
        el.executeJavaScript("window.history.forward()").catch(() => {
        });
      } catch {
      }
    }
  },
  viewToggleMute: (paneId) => {
    const el = getWebview(paneId);
    if (el) {
      try {
        if (typeof el.isAudioMuted === "function" && typeof el.setAudioMuted === "function") {
          const nextMuted = !el.isAudioMuted();
          el.setAudioMuted(nextMuted);
          window.dispatchEvent(
            new CustomEvent("app:media-status", {
              detail: { paneId, isPlaying: !nextMuted }
            })
          );
          return;
        }
      } catch {
      }
      try {
        el.executeJavaScript(`
          (function() {
            const medias = document.querySelectorAll('video, audio');
            const isAnyMuted = Array.from(medias).some(m => m.muted);
            medias.forEach(m => m.muted = !isAnyMuted);
          })()
        `).catch(() => {
        });
      } catch {
      }
    }
  },
  viewZoomIn: (paneId) => {
    const el = getWebview(paneId);
    if (el && typeof el.getZoomLevel === "function") {
      el.setZoomLevel(el.getZoomLevel() + 0.5);
    }
  },
  viewZoomOut: (paneId) => {
    const el = getWebview(paneId);
    if (el && typeof el.getZoomLevel === "function") {
      el.setZoomLevel(el.getZoomLevel() - 0.5);
    }
  },
  viewZoomReset: (paneId) => {
    const el = getWebview(paneId);
    if (el && typeof el.setZoomLevel === "function") {
      el.setZoomLevel(0);
    }
  },
  viewSleep: (paneId) => {
    const el = getWebview(paneId);
    if (el && typeof el.setAudioMuted === "function") {
      try {
        el.setAudioMuted(true);
      } catch {
      }
    }
  }
};
const CURSOR_ALLOWLIST = /* @__PURE__ */ new Set([
  "default",
  "pointer",
  "text",
  "crosshair",
  "wait",
  "help",
  "move",
  "e-resize",
  "n-resize",
  "ne-resize",
  "nw-resize",
  "s-resize",
  "se-resize",
  "sw-resize",
  "w-resize",
  "ns-resize",
  "ew-resize",
  "nesw-resize",
  "nwse-resize",
  "col-resize",
  "row-resize",
  "grab",
  "grabbing",
  "not-allowed",
  "zoom-in",
  "zoom-out",
  "cell",
  "copy",
  "alias",
  "context-menu",
  "none",
  "progress"
]);
function modifiers(e) {
  return (e.altKey ? 1 : 0) | (e.ctrlKey ? 2 : 0) | (e.metaKey ? 4 : 0) | (e.shiftKey ? 8 : 0);
}
function buildForwardMsg(type, e, targetPaneId) {
  const x = e.clientX;
  const y = e.clientY;
  const mods = modifiers(e);
  if (type === "wheel") {
    const w = e;
    return {
      type,
      x,
      y,
      button: e.button,
      buttons: e.buttons,
      deltaX: w.deltaX,
      deltaY: w.deltaY,
      modifiers: mods,
      targetPaneId
    };
  }
  return {
    type,
    x,
    y,
    button: e.button,
    buttons: e.buttons,
    clickCount: e.detail || 1,
    modifiers: mods,
    targetPaneId
  };
}
function toCssCursor(type) {
  if (type === "pointer") return "default";
  if (type === "hand") return "pointer";
  return CURSOR_ALLOWLIST.has(type) ? type : "default";
}
const RESIZER_THICKNESS = 8;
function resolveBspHitAt(tree, canvasRect, x, y, maximizedPaneId) {
  if (!tree.rootId || !tree.nodes[tree.rootId]) return void 0;
  if (x < canvasRect.x || x >= canvasRect.x + canvasRect.width || y < canvasRect.y || y >= canvasRect.y + canvasRect.height) {
    return void 0;
  }
  if (maximizedPaneId && tree.nodes[asPaneId(maximizedPaneId)]) {
    const node = tree.nodes[asPaneId(maximizedPaneId)];
    if (node && node.type === "pane") {
      const isNative = Boolean(node.url || node.paneType === "terminal");
      return {
        paneId: node.id,
        isNative,
        rect: canvasRect,
        localX: Math.round(x - canvasRect.x),
        localY: Math.round(y - canvasRect.y)
      };
    }
  }
  function traverse(nodeId, rect) {
    const node = tree.nodes[nodeId];
    if (!node) return void 0;
    if (node.type === "pane") {
      const isNative = Boolean(node.url || node.paneType === "terminal");
      return {
        paneId: node.id,
        isNative,
        rect,
        localX: Math.round(x - rect.x),
        localY: Math.round(y - rect.y)
      };
    }
    if (node.type === "split") {
      const split = node;
      const ratio = Math.max(0.05, Math.min(0.95, split.ratio || 0.5));
      if (split.direction === "horizontal") {
        const available = Math.max(0, rect.width - RESIZER_THICKNESS);
        const leftWidth = Math.round(available * ratio);
        const resizerStart = rect.x + leftWidth;
        const resizerEnd = resizerStart + RESIZER_THICKNESS;
        if (x < resizerStart) {
          return traverse(split.a, { x: rect.x, y: rect.y, width: leftWidth, height: rect.height });
        } else if (x >= resizerEnd) {
          const rightWidth = Math.max(0, rect.width - (leftWidth + RESIZER_THICKNESS));
          return traverse(split.b, { x: resizerEnd, y: rect.y, width: rightWidth, height: rect.height });
        } else {
          return {
            paneId: split.id,
            isNative: false,
            rect: { x: resizerStart, y: rect.y, width: RESIZER_THICKNESS, height: rect.height },
            localX: Math.round(x - resizerStart),
            localY: Math.round(y - rect.y),
            isResizer: true
          };
        }
      } else {
        const available = Math.max(0, rect.height - RESIZER_THICKNESS);
        const topHeight = Math.round(available * ratio);
        const resizerStart = rect.y + topHeight;
        const resizerEnd = resizerStart + RESIZER_THICKNESS;
        if (y < resizerStart) {
          return traverse(split.a, { x: rect.x, y: rect.y, width: rect.width, height: topHeight });
        } else if (y >= resizerEnd) {
          const bottomHeight = Math.max(0, rect.height - (topHeight + RESIZER_THICKNESS));
          return traverse(split.b, { x: rect.x, y: resizerEnd, width: rect.width, height: bottomHeight });
        } else {
          return {
            paneId: split.id,
            isNative: false,
            rect: { x: rect.x, y: resizerStart, width: rect.width, height: RESIZER_THICKNESS },
            localX: Math.round(x - rect.x),
            localY: Math.round(y - resizerStart),
            isResizer: true
          };
        }
      }
    }
    return void 0;
  }
  return traverse(tree.rootId, canvasRect);
}
let lastRawLayout = "";
let cachedLayoutState = null;
function getPublishedLayoutState() {
  if (typeof document === "undefined") return null;
  const raw = document.documentElement.getAttribute("data-layout-tree") || document.documentElement.dataset.layoutTree;
  if (!raw) return null;
  if (raw === lastRawLayout && cachedLayoutState) {
    return cachedLayoutState;
  }
  try {
    cachedLayoutState = JSON.parse(raw);
    lastRawLayout = raw;
    return cachedLayoutState;
  } catch {
    return null;
  }
}
function findAuthoritativePaneAt(x, y) {
  if (typeof document === "undefined") return void 0;
  const layoutState = getPublishedLayoutState();
  const canvasEl = document.getElementById("main-canvas");
  if (layoutState?.tree && canvasEl) {
    const cRect = canvasEl.getBoundingClientRect();
    if (x >= cRect.left && x < cRect.right && y >= cRect.top && y < cRect.bottom) {
      const bspHit = resolveBspHitAt(
        layoutState.tree,
        { x: cRect.left, y: cRect.top, width: cRect.width, height: cRect.height },
        x,
        y,
        layoutState.maximizedPaneId
      );
      if (bspHit) {
        return {
          paneId: bspHit.paneId,
          isNative: bspHit.isNative,
          rect: new DOMRect(bspHit.rect.x, bspHit.rect.y, bspHit.rect.width, bspHit.rect.height),
          isResizer: bspHit.isResizer
        };
      }
    }
  }
  const containers = document.querySelectorAll("[id^='pane-container-']");
  let fallbackHit;
  let minGutterDist = Infinity;
  for (let i = 0; i < containers.length; i++) {
    const el = containers[i];
    const id = el.id.slice(15);
    if (!id) continue;
    const r = el.getBoundingClientRect();
    if (r.width <= 1 || r.height <= 1) continue;
    if (x >= r.left && x < r.right && y >= r.top && y < r.bottom) {
      const isNative = Boolean(document.getElementById(`webview-container-${id}`));
      return { paneId: id, isNative, rect: r };
    }
    const dx = x < r.left ? r.left - x : x > r.right ? x - r.right : 0;
    const dy = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0;
    const dist = Math.hypot(dx, dy);
    if (dist <= 16 && dist < minGutterDist) {
      minGutterDist = dist;
      const isNative = Boolean(document.getElementById(`webview-container-${id}`));
      fallbackHit = { paneId: id, isNative, rect: r };
    }
  }
  return fallbackHit;
}
function resolveSpatialTarget(x, y) {
  if (typeof document === "undefined") return { isChrome: false };
  const el = document.elementFromPoint(x, y);
  if (!el) return { isChrome: false };
  const auth = findAuthoritativePaneAt(x, y);
  const isExplicitChrome = el.closest(
    "#window-controls, #ui-hub, #active-pane-bar, #main-tab-bar, [data-hub], [data-omnibar], [data-tab-bar], [data-overlay-chrome], #app-portal-root > *, [role='dialog'], [role='menu'], [role='tooltip'], [role='toolbar'], [data-portal], [data-portal-child], portal-container, .portal-root, [aria-modal='true'], [data-overlay-modal]"
  );
  if (isExplicitChrome) {
    return { isChrome: true, targetPaneId: auth?.paneId };
  }
  if (auth?.isResizer || el.closest("[data-resizer='true'], [data-split-edge-button='true']")) {
    return { isChrome: true };
  }
  if (el.closest(".group\\/island") && !el.closest("[data-pane-gap]")) {
    return { isChrome: true, targetPaneId: auth?.paneId };
  }
  if (auth) {
    if (auth.isNative) {
      return { isChrome: false, targetPaneId: auth.paneId };
    }
    return { isChrome: true, targetPaneId: auth.paneId };
  }
  return { isChrome: false };
}
let gapInstalled = false;
let isDraggingGuest = false;
let activeGuestDragPaneId = void 0;
let wasInChrome = false;
let pendingMoveMsg = null;
let rafMoveId = null;
function flushPendingMove() {
  if (rafMoveId !== null) {
    cancelAnimationFrame(rafMoveId);
    rafMoveId = null;
  }
  if (pendingMoveMsg) {
    const msg = pendingMoveMsg;
    pendingMoveMsg = null;
    electron.ipcRenderer.send(IPC_CHANNELS.OVERLAY.FORWARD_POINTER, msg);
  }
}
function queueMove(msg) {
  pendingMoveMsg = msg;
  if (rafMoveId === null) {
    rafMoveId = requestAnimationFrame(() => {
      rafMoveId = null;
      if (pendingMoveMsg) {
        const toSend = pendingMoveMsg;
        pendingMoveMsg = null;
        electron.ipcRenderer.send(IPC_CHANNELS.OVERLAY.FORWARD_POINTER, toSend);
      }
    });
  }
}
function installGapPointerForwarding() {
  if (gapInstalled) return;
  gapInstalled = true;
  window.addEventListener(
    "pointerdown",
    (ev) => {
      flushPendingMove();
      const target = resolveSpatialTarget(ev.clientX, ev.clientY);
      if (target.isChrome) {
        wasInChrome = true;
        electron.ipcRenderer.send("airspace:chrome-clicked");
        return;
      }
      wasInChrome = false;
      if (ev.button === 0) {
        isDraggingGuest = true;
        activeGuestDragPaneId = target.targetPaneId;
      }
      ev.preventDefault();
      electron.ipcRenderer.send(
        IPC_CHANNELS.OVERLAY.FORWARD_POINTER,
        buildForwardMsg("mousedown", ev, target.targetPaneId)
      );
    },
    { capture: true, passive: false }
  );
  window.addEventListener(
    "pointermove",
    (ev) => {
      if (isDraggingGuest) {
        ev.preventDefault();
        queueMove(buildForwardMsg("mousemove", ev, activeGuestDragPaneId));
        return;
      }
      const target = resolveSpatialTarget(ev.clientX, ev.clientY);
      if (target.isChrome) {
        pendingMoveMsg = null;
        if (!wasInChrome) {
          wasInChrome = true;
          electron.ipcRenderer.send("airspace:chrome-entered");
        }
        if (document.documentElement.style.cursor !== "default") {
          document.documentElement.style.cursor = "default";
        }
        return;
      }
      if (wasInChrome) {
        wasInChrome = false;
      }
      queueMove(buildForwardMsg("mousemove", ev, target.targetPaneId));
    },
    { capture: true, passive: true }
  );
  window.addEventListener(
    "pointerup",
    (ev) => {
      flushPendingMove();
      if (isDraggingGuest) {
        isDraggingGuest = false;
        const dragPaneId = activeGuestDragPaneId;
        activeGuestDragPaneId = void 0;
        ev.preventDefault();
        electron.ipcRenderer.send(
          IPC_CHANNELS.OVERLAY.FORWARD_POINTER,
          buildForwardMsg("mouseup", ev, dragPaneId)
        );
        return;
      }
      const target = resolveSpatialTarget(ev.clientX, ev.clientY);
      if (target.isChrome) return;
      electron.ipcRenderer.send(
        IPC_CHANNELS.OVERLAY.FORWARD_POINTER,
        buildForwardMsg("mouseup", ev, target.targetPaneId)
      );
    },
    { capture: true, passive: false }
  );
  window.addEventListener(
    "wheel",
    (ev) => {
      const target = resolveSpatialTarget(ev.clientX, ev.clientY);
      if (target.isChrome) return;
      ev.preventDefault();
      electron.ipcRenderer.send(
        IPC_CHANNELS.OVERLAY.FORWARD_POINTER,
        buildForwardMsg("wheel", ev, target.targetPaneId)
      );
    },
    { capture: true, passive: false }
  );
  window.addEventListener(
    "contextmenu",
    (ev) => {
      flushPendingMove();
      isDraggingGuest = false;
      activeGuestDragPaneId = void 0;
      const target = resolveSpatialTarget(ev.clientX, ev.clientY);
      if (target.isChrome) return;
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
      electron.ipcRenderer.send("airspace:context-gesture", {
        x: ev.clientX,
        y: ev.clientY,
        shiftKey: ev.shiftKey
      });
    },
    { capture: true, passive: false }
  );
  const resetState = () => {
    flushPendingMove();
    isDraggingGuest = false;
    activeGuestDragPaneId = void 0;
    wasInChrome = false;
  };
  window.addEventListener("blur", resetState);
  window.addEventListener("pointercancel", resetState);
}
let cursorInstalled = false;
let lastMirroredCursor = "default";
function installCursorMirror() {
  if (cursorInstalled) return;
  cursorInstalled = true;
  electron.ipcRenderer.on(IPC_CHANNELS.OVERLAY.CURSOR, (_e, type) => {
    const nextCursor = toCssCursor(type);
    if (nextCursor !== lastMirroredCursor) {
      lastMirroredCursor = nextCursor;
      document.documentElement.style.cursor = nextCursor;
    }
  });
}
electron.ipcRenderer.setMaxListeners(100);
const panePreloadUrl = `file://${path.join(__dirname, "pane.js").replace(/\\/g, "/")}`;
const chromeVersion = process.versions.chrome && Number(process.versions.chrome.split(".")[0]) >= 144 ? process.versions.chrome : "144.0.7550.80";
const defaultUserAgent = process.platform === "darwin" ? `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVersion} Safari/537.36` : `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVersion} Safari/537.36`;
const client = createIpcClient(electron.ipcRenderer);
const events = createIpcEvents(electron.ipcRenderer);
const api = {
  panePreloadUrl,
  defaultUserAgent,
  isNativeViews: true,
  platform: process.platform,
  isMac: process.platform === "darwin",
  isWindows: process.platform === "win32",
  isLinux: process.platform === "linux",
  // Flat DB access
  getInitialAppState: client.db.getInitialAppState,
  getWorkspaces: client.db.getWorkspaces,
  createWorkspace: client.db.createWorkspace,
  updateWorkspace: client.db.updateWorkspace,
  deleteWorkspace: client.db.deleteWorkspace,
  setWorkspaceDefaultProfile: client.db.setWorkspaceDefaultProfile,
  setTabDefaultProfile: client.db.setTabDefaultProfile,
  updatePaneProfilesForWorkspace: client.db.updatePaneProfilesForWorkspace,
  updatePaneProfilesForTab: client.db.updatePaneProfilesForTab,
  getTabs: client.db.getTabs,
  createTab: client.db.createTab,
  updateTab: client.db.updateTab,
  deleteTab: client.db.deleteTab,
  moveNodeToTab: client.db.moveNodeToTab,
  getProfiles: client.db.getProfiles,
  createProfile: client.db.createProfile,
  updateProfile: client.db.updateProfile,
  deleteProfile: client.db.deleteProfile,
  getNodes: client.db.getNodes,
  saveNode: client.db.saveNode,
  deleteNode: client.db.deleteNode,
  saveTabLayout: client.db.saveTabLayout,
  setUiMode: client.db.setUiMode,
  // Proxy Diagnostics & Telemetry
  testProxyConnection: (proxyString) => electron.ipcRenderer.invoke("proxy.test-connection", proxyString),
  getProxyTelemetry: (host) => electron.ipcRenderer.invoke("proxy.get-telemetry", host),
  // Window Controls
  setIgnoreMouseEvents: client.window.setIgnoreMouseEvents,
  setWakeRegions: client.window.setWakeRegions,
  minimizeWindow: client.window.minimize,
  maximizeWindow: client.window.maximize,
  closeWindow: client.window.close,
  toggleFullScreen: client.window.toggleFullScreen,
  setFullScreen: client.window.setFullScreen,
  isFullScreen: client.window.isFullScreen,
  onFullScreenChanged: (callback) => {
    const handler = (_, data) => callback(data);
    electron.ipcRenderer.on(IPC_CHANNELS.EVENTS.FULLSCREEN_CHANGED, handler);
    return () => electron.ipcRenderer.removeListener(IPC_CHANNELS.EVENTS.FULLSCREEN_CHANGED, handler);
  },
  onMaximizeChanged: (callback) => {
    const handler = (_, data) => callback(data);
    electron.ipcRenderer.on(IPC_CHANNELS.EVENTS.MAXIMIZE_CHANGED, handler);
    return () => electron.ipcRenderer.removeListener(IPC_CHANNELS.EVENTS.MAXIMIZE_CHANGED, handler);
  },
  openInternalDevTools: client.window.openInternalDevTools,
  closeInternalDevTools: client.window.closeInternalDevTools,
  signalReady: () => electron.ipcRenderer.send("app:ui-mounted"),
  focusMainWindow: () => electron.ipcRenderer.send("app:focus-overlay-window"),
  focusOverlayWindow: () => electron.ipcRenderer.send("app:focus-overlay-window"),
  // Showcase & Studio Automation
  getShowcaseConfig: () => ({
    action: process.env.SHOWCASE_ACTION || null,
    query: process.env.SHOWCASE_QUERY || null
  }),
  // Licensing & Updates
  activateLicenseKey: client.licensing.activate,
  validateLicenseKey: client.licensing.validate,
  deactivateLicenseKey: client.licensing.deactivate,
  getLicenseKey: client.licensing.getKey,
  getLicenseState: client.licensing.getState,
  checkPremiumStatus: client.licensing.checkPremium,
  getCapabilities: client.licensing.getCapabilities,
  isDev: client.licensing.isDev,
  getCheckoutUrl: client.licensing.getCheckoutUrl,
  saveAttribution: client.licensing.saveAttribution,
  checkForUpdates: client.licensing.checkForUpdates,
  updater: {
    getState: client.updater.getState,
    checkForUpdates: client.updater.checkForUpdates,
    downloadUpdate: client.updater.downloadUpdate,
    applyUpdate: client.updater.applyUpdate,
    openExternal: client.updater.openExternal
  },
  openExternal: client.updater.openExternal,
  onUpdateStateChanged: (callback) => {
    const handler = (_, data) => callback(data?.state);
    electron.ipcRenderer.on(IPC_CHANNELS.EVENTS.UPDATE_STATE_CHANGED, handler);
    return () => electron.ipcRenderer.removeListener(IPC_CHANNELS.EVENTS.UPDATE_STATE_CHANGED, handler);
  },
  onPrivacyChanged: (callback) => {
    const handler = () => callback();
    electron.ipcRenderer.on(IPC_CHANNELS.EVENTS.PRIVACY_CHANGED, handler);
    return () => electron.ipcRenderer.removeListener(IPC_CHANNELS.EVENTS.PRIVACY_CHANGED, handler);
  },
  // Changelog & What's New
  getChangelogStatus: client.changelog.getStatus,
  markChangelogSeen: client.changelog.markSeen,
  getChangelogReleases: client.changelog.getReleases,
  privacyGetState: client.privacy.getState,
  privacySetEnabled: client.privacy.setEnabled,
  privacySetGlobalEnabled: client.privacy.setGlobalEnabled,
  privacySetMode: client.privacy.setMode,
  privacyPauseSite: client.privacy.pauseSite,
  privacyResumeSite: client.privacy.resumeSite,
  privacyAllowSite: client.privacy.allowSite,
  privacyDisallowSite: client.privacy.disallowSite,
  privacyRetryPack: client.privacy.retryPack,
  privacyShadowDiff: client.privacy.shadowDiff,
  privacyPickElement: client.privacy.pickElement,
  privacyPickedList: client.privacy.pickedList,
  privacyClearPicked: client.privacy.clearPicked,
  // Auth & Session
  clearSiteData: client.auth.clearSiteData,
  startAuthRelay: client.auth.startRelay,
  openGoogleAuth: client.auth.openGoogleAuth,
  connectAccount: client.auth.connectAccount,
  disconnectAccount: client.auth.disconnectAccount,
  scanProfileIdentities: client.auth.scanIdentities,
  exportSessionVault: client.auth.exportVault,
  importSessionVault: client.auth.importVault,
  // Metrics & Network
  getMemoryInfo: client.metrics.memory,
  prefetchHost: client.metrics.prefetch,
  getSearchSuggestions: client.view.getSearchSuggestions,
  // Catalog & Discovered Apps
  catalog: client.catalog,
  // Tearing
  updateTearWindow: client.tearing.update,
  hideTearWindow: client.tearing.hide,
  commitTearWindow: client.tearing.commit,
  // Webview Lifecycle & DOM Helpers
  ...webviewHelpers,
  viewGoBack: (paneId) => {
    if (api.isNativeViews) {
      electron.ipcRenderer.send(IPC_CHANNELS.VIEW.GO_BACK, paneId);
    } else {
      webviewHelpers.viewGoBack(paneId);
    }
  },
  viewGoForward: (paneId) => {
    if (api.isNativeViews) {
      electron.ipcRenderer.send(IPC_CHANNELS.VIEW.GO_FORWARD, paneId);
    } else {
      webviewHelpers.viewGoForward(paneId);
    }
  },
  viewGoToIndex: (paneId, index) => {
    electron.ipcRenderer.send(IPC_CHANNELS.VIEW.GO_TO_INDEX, paneId, index);
  },
  viewGetNavHistory: (paneId) => electron.ipcRenderer.invoke(IPC_CHANNELS.VIEW.GET_NAV_HISTORY, paneId),
  viewCapture: (paneId) => electron.ipcRenderer.invoke("view.capture", paneId),
  viewDestroy: (paneId) => {
    const el = getWebview(paneId);
    if (el) {
      try {
        if (typeof el.executeJavaScript === "function") {
          el.executeJavaScript(
            "try { document.querySelectorAll('video, audio').forEach(m => { m.pause(); m.muted = true; m.src = ''; m.load(); }); } catch(e) {}"
          ).catch(() => {
          });
        }
        if (typeof el.stop === "function") el.stop();
        if (typeof el.loadURL === "function") el.loadURL("about:blank");
      } catch {
      }
    }
  },
  viewSetBounds: (paneId, bounds) => {
    electron.ipcRenderer.send(IPC_CHANNELS.VIEW.SET_BOUNDS, paneId, bounds);
  },
  viewBatchSetBounds: (boundsMap) => {
    if (boundsMap && typeof boundsMap === "object") {
      for (const [paneId, bounds] of Object.entries(boundsMap)) {
        electron.ipcRenderer.send(IPC_CHANNELS.VIEW.SET_BOUNDS, paneId, bounds);
      }
    }
  },
  viewHideAll: () => {
  },
  viewRestoreAll: () => {
  },
  viewWake: (_paneId, _bounds) => {
  },
  viewCaptureAllActive: () => Promise.resolve({}),
  viewHibernateAllActive: () => Promise.resolve({}),
  viewHibernate: () => Promise.resolve(""),
  viewRespawn: () => Promise.resolve(""),
  viewReload: (paneId, hard = false) => {
    const el = getWebview(paneId);
    if (el) {
      try {
        if (hard && typeof el.reloadIgnoringCache === "function") {
          el.reloadIgnoringCache();
        } else if (typeof el.reload === "function") {
          el.reload();
        } else if (typeof el.loadURL === "function") {
          const current = typeof el.getURL === "function" ? el.getURL() : el.src;
          if (current) el.loadURL(current);
        } else if (el.src) {
          el.src = el.src;
        }
      } catch (e) {
        console.error("Failed to reload webview:", e);
      }
    }
    client.view.reload(paneId, hard);
  },
  viewScreenshot: (paneId) => client.view.screenshot(paneId),
  viewToggleMute: webviewHelpers.viewToggleMute,
  viewUpdateProfile: (paneId, profileId) => {
    electron.ipcRenderer.send("view.updateProfile", paneId, profileId);
  },
  registerWebContents: (paneId, wcId) => client.view.registerWebContents(paneId, wcId),
  view: {
    createPane: (req) => {
      try {
        const safeReq = {
          paneId: String(req?.paneId || ""),
          url: String(req?.url || ""),
          partition: String(req?.partition || ""),
          userAgent: String(req?.userAgent || ""),
          rect: req?.rect ? {
            x: Number(req.rect.x) || 0,
            y: Number(req.rect.y) || 0,
            width: Number(req.rect.width) || 0,
            height: Number(req.rect.height) || 0
          } : { x: -1e4, y: -1e4, width: 100, height: 100 },
          navEntries: Array.isArray(req?.navEntries) ? req.navEntries.map((e) => ({
            url: String(e?.url || ""),
            title: String(e?.title || "")
          })) : void 0,
          navActiveIndex: typeof req?.navActiveIndex === "number" ? req.navActiveIndex : void 0
        };
        electron.ipcRenderer.send(IPC_CHANNELS.VIEW.CREATE_PANE, safeReq);
      } catch (err) {
        console.error("[preload] createPane IPC error:", err);
      }
    },
    setBounds: (paneId, bounds) => electron.ipcRenderer.send(IPC_CHANNELS.VIEW.SET_BOUNDS, paneId, bounds),
    setAllBounds: (boundsMap) => electron.ipcRenderer.send(IPC_CHANNELS.VIEW.SET_ALL_BOUNDS, boundsMap),
    destroyPane: (paneId) => electron.ipcRenderer.send(IPC_CHANNELS.VIEW.DESTROY_PANE, paneId),
    navigate: (paneId, url) => electron.ipcRenderer.send(IPC_CHANNELS.VIEW.NAVIGATE, paneId, url),
    focus: (paneId) => electron.ipcRenderer.send(IPC_CHANNELS.VIEW.FOCUS, paneId),
    setAudioMuted: (paneId, muted) => electron.ipcRenderer.send(IPC_CHANNELS.VIEW.SET_AUDIO_MUTED, paneId, muted),
    captureFullPage: (paneId) => electron.ipcRenderer.invoke(IPC_CHANNELS.VIEW.CAPTURE_FULL_PAGE, paneId),
    captureViewport: (paneId) => electron.ipcRenderer.invoke(IPC_CHANNELS.VIEW.CAPTURE_VIEWPORT, paneId),
    setDeviceEmulation: (paneId, device, orientation, scale) => electron.ipcRenderer.invoke(IPC_CHANNELS.VIEW.SET_DEVICE_EMULATION, paneId, device, orientation, scale),
    setNetworkThrottle: (paneId, profile) => electron.ipcRenderer.invoke(IPC_CHANNELS.VIEW.SET_NETWORK_THROTTLE, paneId, profile),
    extractReaderMode: (paneId) => electron.ipcRenderer.invoke(IPC_CHANNELS.VIEW.EXTRACT_READER_MODE, paneId),
    pickColor: (paneId, x, y) => electron.ipcRenderer.invoke(IPC_CHANNELS.VIEW.PICK_COLOR, paneId, x, y),
    copyImage: (paneId, x, y, srcURL) => electron.ipcRenderer.invoke(IPC_CHANNELS.VIEW.COPY_IMAGE, paneId, x, y, srcURL),
    goBack: (paneId) => electron.ipcRenderer.send(IPC_CHANNELS.VIEW.GO_BACK, paneId),
    goForward: (paneId) => electron.ipcRenderer.send(IPC_CHANNELS.VIEW.GO_FORWARD, paneId),
    goToIndex: (paneId, index) => electron.ipcRenderer.send(IPC_CHANNELS.VIEW.GO_TO_INDEX, paneId, index),
    getNavHistory: (paneId) => electron.ipcRenderer.invoke(IPC_CHANNELS.VIEW.GET_NAV_HISTORY, paneId),
    capture: (paneId) => electron.ipcRenderer.invoke("view.capture", paneId)
  },
  // Multi-Pane Cross-Split Search & Memory Optimizer
  findInAllPanes: (query, opts) => electron.ipcRenderer.send(IPC_CHANNELS.SEARCH.FIND_IN_ALL_PANES, query, opts),
  stopFind: (action) => electron.ipcRenderer.send(IPC_CHANNELS.SEARCH.STOP_FIND, action),
  getPaneMemoryStats: () => electron.ipcRenderer.invoke(IPC_CHANNELS.MEMORY.GET_STATS),
  showCommunicatorDrawer: (appId, rect, partition, url) => electron.ipcRenderer.send("communicator.showDrawer", appId, rect, partition, url),
  hideCommunicatorDrawer: () => electron.ipcRenderer.send("communicator.hideDrawer"),
  communicator: {
    getState: () => electron.ipcRenderer.invoke("communicator.getState"),
    createStack: (id, name, icon) => electron.ipcRenderer.invoke("communicator.createStack", id, name, icon),
    updateStack: (id, name, icon) => electron.ipcRenderer.invoke("communicator.updateStack", id, name, icon),
    deleteStack: (id) => electron.ipcRenderer.invoke("communicator.deleteStack", id),
    createApp: (id, stackId, profileId, name, url, icon) => electron.ipcRenderer.invoke("communicator.createApp", id, stackId, profileId, name, url, icon),
    updateApp: (id, updates) => electron.ipcRenderer.invoke("communicator.updateApp", id, updates),
    deleteApp: (id) => electron.ipcRenderer.invoke("communicator.deleteApp", id),
    saveProvider: (provider) => electron.ipcRenderer.invoke("communicator.saveProvider", provider),
    deleteProvider: (id) => electron.ipcRenderer.invoke("communicator.deleteProvider", id),
    captureSnapshot: (appId) => electron.ipcRenderer.invoke("communicator.captureSnapshot", appId),
    showDrawer: (appId, rect, partition, url) => electron.ipcRenderer.send("communicator.showDrawer", appId, rect, partition, url),
    hideDrawer: () => electron.ipcRenderer.send("communicator.hideDrawer"),
    destroyView: (appId) => electron.ipcRenderer.send("communicator.destroyView", appId),
    reloadApp: (appId) => electron.ipcRenderer.send("communicator.reloadApp", appId)
  },
  // Audio Master Matrix
  audio: {
    toggleMute: (paneId) => electron.ipcRenderer.invoke("audio:toggle-mute", paneId),
    toggleMasterMute: () => electron.ipcRenderer.invoke("audio:toggle-master-mute"),
    getActiveSources: () => electron.ipcRenderer.invoke("audio:get-active-sources"),
    onActiveSourcesChanged: (callback) => {
      const handler = (_, sources) => callback(sources);
      electron.ipcRenderer.on("audio:active-sources-changed", handler);
      return () => electron.ipcRenderer.removeListener("audio:active-sources-changed", handler);
    }
  },
  // Push Event Subscriptions
  onNavigated: events.onViewNavigated,
  onFaviconUpdated: events.onViewFaviconUpdated,
  onMediaStatus: events.onViewMediaStatus,
  onViewCrashed: events.onViewCrashed,
  onForwardedKey: events.onForwardedKey,
  onDevToolsClosed: events.onDevToolsClosed,
  onAuthCompleted: events.onAuthCompleted,
  onProfilesUpdated: events.onProfilesUpdated,
  onNativeContextMenu: events.onNativeContextMenu,
  onContextMenuShow: events.onContextMenuShow,
  onContextMenuDismiss: events.onContextMenuDismiss,
  onViewFocusWc: events.onViewFocusWc,
  onSplitPaneWc: events.onSplitPaneWc,
  onMaximizePaneWc: events.onMaximizePaneWc,
  onClosePaneWc: events.onClosePaneWc,
  onPaneReloadedWc: events.onPaneReloadedWc,
  onAccelerator: events.onAccelerator,
  onWorkspaceDeepLink: events.onWorkspaceDeepLink,
  onOpenInNewPane: events.onOpenInNewPane,
  onViewLoadStart: events.onViewLoadStart,
  onAuthDetected: (callback) => electron.ipcRenderer.on("pane.auth-detected", callback),
  onPartitionCookieChanged: (callback) => {
    const handler = (_, data) => callback(data);
    electron.ipcRenderer.on("partition.cookie-changed", handler);
    return () => electron.ipcRenderer.removeListener("partition.cookie-changed", handler);
  },
  // DOM Event Bridges
  onViewNavigated: (callback) => {
    const handler = (e) => callback(e.detail);
    window.addEventListener("app:webview-navigated", handler);
    const unsub = events.onViewNavigated(callback);
    return () => {
      window.removeEventListener("app:webview-navigated", handler);
      unsub();
    };
  },
  onViewLoaded: (callback) => {
    const handler = (e) => callback(e.detail);
    window.addEventListener("app:webview-loaded", handler);
    const unsub = events.onViewLoaded(callback);
    return () => {
      window.removeEventListener("app:webview-loaded", handler);
      unsub();
    };
  },
  onPaneFirstPaint: (callback) => {
    const handler = (e) => callback(e.detail);
    window.addEventListener("pane.first-paint", handler);
    const unsub = events.onPaneFirstPaint((d) => {
      callback(d);
      window.dispatchEvent(new CustomEvent("pane.first-paint", { detail: d }));
    });
    return () => {
      window.removeEventListener("pane.first-paint", handler);
      unsub();
    };
  },
  onViewConsoleMessage: (callback) => {
    const handler = (e) => callback(e.detail);
    window.addEventListener("app:webview-console-message", handler);
    return () => window.removeEventListener("app:webview-console-message", handler);
  },
  onViewNetworkError: (callback) => {
    const handler = (e) => callback(e.detail);
    window.addEventListener("app:webview-network-error", handler);
    const ipcHandler = (_, data) => callback(data);
    electron.ipcRenderer.on("pane.load-error", ipcHandler);
    return () => {
      window.removeEventListener("app:webview-network-error", handler);
      electron.ipcRenderer.removeListener("pane.load-error", ipcHandler);
    };
  },
  onPaneFocused: (callback) => {
    const handler = (e) => callback(e.detail);
    window.addEventListener("app:webview-focused", handler);
    const ipcHandler = (_, id) => callback(id);
    electron.ipcRenderer.on("pane.focused", ipcHandler);
    return () => {
      window.removeEventListener("app:webview-focused", handler);
      electron.ipcRenderer.removeListener("pane.focused", ipcHandler);
    };
  },
  onToast: (callback) => {
    const handler = (e) => callback(e.detail);
    window.addEventListener("app:webview-toast", handler);
    const unToast = events.onToast((t) => callback(t));
    return () => {
      window.removeEventListener("app:webview-toast", handler);
      unToast();
    };
  },
  onPaneContextMenu: (callback) => {
    const handler = (e) => callback(e.detail);
    window.addEventListener("app:webview-context-menu", handler);
    return () => window.removeEventListener("app:webview-context-menu", handler);
  },
  invokeTrpc: (path2, input, type = "query") => electron.ipcRenderer.invoke("trpc-ipc", { path: path2, input, type }),
  onScreenShareRequest: (callback) => {
    const handler = (_e, d) => callback(d);
    electron.ipcRenderer.on("screen-share:request", handler);
    return () => electron.ipcRenderer.removeListener("screen-share:request", handler);
  },
  onPaneHibernated: (callback) => {
    const handler = (_e, d) => callback(d);
    electron.ipcRenderer.on("app:pane-hibernated", handler);
    return () => electron.ipcRenderer.removeListener("app:pane-hibernated", handler);
  },
  onPaneRestored: (callback) => {
    const handler = (_e, d) => callback(d);
    electron.ipcRenderer.on("app:pane-restored", handler);
    return () => electron.ipcRenderer.removeListener("app:pane-restored", handler);
  },
  onPaneFrozen: (callback) => {
    const handler = (_e, d) => callback(d);
    electron.ipcRenderer.on("app:pane-frozen", handler);
    return () => electron.ipcRenderer.removeListener("app:pane-frozen", handler);
  },
  onPaneThawed: (callback) => {
    const handler = (_e, d) => callback(d);
    electron.ipcRenderer.on("app:pane-thawed", handler);
    return () => electron.ipcRenderer.removeListener("app:pane-thawed", handler);
  }
};
electron.ipcRenderer.on("app:env", (_e, env) => {
  api.isNativeViews = !!env.nativeViews;
  if (api.isNativeViews) {
    installGapPointerForwarding();
    installCursorMirror();
  }
});
electron.ipcRenderer.on("communicator.unread-updated", (_e, data) => {
  window.dispatchEvent(new CustomEvent("communicator.unread-updated", { detail: data }));
});
electron.ipcRenderer.on("pane.notification-posted", (_e, data) => {
  window.dispatchEvent(new CustomEvent("pane.notification-posted", { detail: data }));
});
electron.ipcRenderer.on("pane.unread-badge", (_e, data) => {
  window.dispatchEvent(new CustomEvent("pane.unread-badge", { detail: data }));
});
electron.ipcRenderer.on("pane.found-in-page", (_e, data) => {
  window.dispatchEvent(new CustomEvent("pane.found-in-page", { detail: data }));
});
electron.ipcRenderer.on("audio:active-sources-changed", (_e, data) => {
  window.dispatchEvent(new CustomEvent("app:audio-sources-changed", { detail: data }));
});
electron.ipcRenderer.on("app:dynamic-media-status", (_e, data) => {
  window.dispatchEvent(new CustomEvent("app:dynamic-media-status", { detail: data }));
});
electron.ipcRenderer.on("app:window-restored", () => {
  window.dispatchEvent(new CustomEvent("app:window-restored"));
});
electron.ipcRenderer.on("pane.request-bounds", (_e, paneId) => {
  window.dispatchEvent(new CustomEvent("pane.force-sync-bounds", { detail: paneId }));
});
if (process.contextIsolated) {
  try {
    electron.contextBridge.exposeInMainWorld("electron", preload.electronAPI);
    electron.contextBridge.exposeInMainWorld("api", api);
  } catch (error) {
    console.error(error);
  }
} else {
  window.electron = preload.electronAPI;
  window.api = api;
}
if (api.isNativeViews === true) {
  installGapPointerForwarding();
  installCursorMirror();
}
