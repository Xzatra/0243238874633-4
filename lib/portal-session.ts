// Keeps the contributor passcode and email for this browser tab only, so moving
// between the portal landing page and the two forms doesn't re-prompt.
const PASS = "go-portal-pass";
const EMAIL = "go-portal-email";

export function getPortalPass() { try { return sessionStorage.getItem(PASS) ?? ""; } catch { return ""; } }
export function setPortalPass(v: string) { try { sessionStorage.setItem(PASS, v); } catch { /* ignore */ } }
export function getPortalEmail() { try { return sessionStorage.getItem(EMAIL) ?? ""; } catch { return ""; } }
export function setPortalEmail(v: string) { try { sessionStorage.setItem(EMAIL, v); } catch { /* ignore */ } }
