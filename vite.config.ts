import { execFileSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))

function lastCommitDate(paths: string[]): string | null {
  try {
    const date = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...paths], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    return date || null
  } catch {
    return null
  }
}

// Tab ids match their file names case-insensitively (rcash -> RCashTab.tsx).
const tabDates: Record<string, string | null> = {}
for (const file of readdirSync(join(root, 'src', 'tabs'))) {
  const match = /^(.+)Tab\.tsx$/.exec(file)
  if (match) tabDates[match[1].toLowerCase()] = lastCommitDate([`src/tabs/${file}`])
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react()],
  define: {
    __SITE_UPDATED__: JSON.stringify(lastCommitDate(['src'])),
    __TAB_UPDATED__: JSON.stringify(tabDates),
  },
})
