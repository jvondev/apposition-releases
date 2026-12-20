// src/preload/authGuard.ts
/**
* Document-start WebAuthn availability suppression for dedicated auth windows
* (modal + OAuth popups).
*
* Runs in the page's MAIN world because those windows load with
* contextIsolation disabled - that is the entire point: the patch must be
* visible to Google's own scripts before hydration. The file intentionally
* contains NOTHING else: no requires, no bridges, no secrets. Combined with
* sandbox:true, exposure equals a page-level <script>.
*
* Availability probes only. navigator.credentials.get/create are never
* touched - rejecting them is what previously stalled Google sign-in.
*/
try {
	if (window.PublicKeyCredential) {
		PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable = () => Promise.resolve(false);
		PublicKeyCredential.isConditionalMediationAvailable = () => Promise.resolve(false);
	}
} catch {}
