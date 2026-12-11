/// <reference types="vite/client" />

// ISO dates injected at build time from git history in vite.config.ts.
declare const __SITE_UPDATED__: string | null
declare const __TAB_UPDATED__: Record<string, string | null>
