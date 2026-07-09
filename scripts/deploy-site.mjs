#!/usr/bin/env node
/**
 * Build locally and publish dist/ to the public GitHub Pages repo.
 *
 * Usage:
 *   npm run deploy
 *   BASE_PATH=/ npm run deploy          # custom domain (site at domain root)
 *   BASE_PATH=/98construction-site/ npm run deploy  # default github.io project URL
 */
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const distDir = path.join(root, 'dist')

const SITE_REPO = process.env.SITE_REPO ?? 'git@github.com:johnvic/98construction-site.git'
const SITE_BRANCH = process.env.SITE_BRANCH ?? 'main'
/** Project Pages path on Free plan; set BASE_PATH=/ when using a custom domain at apex. */
const BASE_PATH = process.env.BASE_PATH ?? '/98construction-site/'

function run(cmd, args, opts = {}) {
  const result = spawnSync(cmd, args, {
    stdio: 'inherit',
    encoding: 'utf8',
    ...opts,
  })
  if (result.status !== 0) {
    process.exit(result.status ?? 1)
  }
  return result
}

function runCapture(cmd, args, opts = {}) {
  const result = spawnSync(cmd, args, {
    encoding: 'utf8',
    ...opts,
  })
  if (result.status !== 0) {
    console.error(result.stderr || result.stdout)
    process.exit(result.status ?? 1)
  }
  return (result.stdout || '').trim()
}

console.log(`\n→ Building (base: ${BASE_PATH})…`)
run('npm', ['run', 'build'], {
  cwd: root,
  env: { ...process.env, BASE_PATH },
})

if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  console.error('dist/index.html missing after build')
  process.exit(1)
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), '98construction-site-'))
console.log(`\n→ Cloning ${SITE_REPO} (${SITE_BRANCH})…`)

const clone = spawnSync('git', ['clone', '--depth', '1', '--branch', SITE_BRANCH, SITE_REPO, tmp], {
  encoding: 'utf8',
})

if (clone.status !== 0) {
  // Empty or missing branch — clone default then checkout/create branch
  console.log('Branch missing or empty repo — initializing…')
  run('git', ['clone', '--depth', '1', SITE_REPO, tmp])
  run('git', ['checkout', '-B', SITE_BRANCH], { cwd: tmp })
}

// Remove tracked files except .git
for (const entry of fs.readdirSync(tmp)) {
  if (entry === '.git') continue
  fs.rmSync(path.join(tmp, entry), { recursive: true, force: true })
}

// Copy dist contents
run('cp', ['-a', `${distDir}/.`, tmp])

// Drop PDF source renders (large, not needed on the live site)
const sourceImages = path.join(tmp, 'images', 'source')
if (fs.existsSync(sourceImages)) {
  fs.rmSync(sourceImages, { recursive: true, force: true })
}

// Placeholder CNAME breaks github.io project Pages — only keep a real domain
const cnamePath = path.join(tmp, 'CNAME')
if (fs.existsSync(cnamePath)) {
  const cname = fs.readFileSync(cnamePath, 'utf8').trim()
  if (!cname || cname === 'yourdomain.com') {
    fs.unlinkSync(cnamePath)
    console.log('→ Skipped placeholder CNAME (add a real domain when ready)')
  }
}

// Ensure no-jekyll so underscore/asset paths work on Pages
fs.writeFileSync(path.join(tmp, '.nojekyll'), '')

// Deploy-only README
fs.writeFileSync(
  path.join(tmp, 'README.md'),
  `# 98 Construction — public site

Deploy-only repository for GitHub Pages.

**Do not edit files here.** Build and publish from the private source repo:

\`\`\`bash
# in johnvic/98construction
npm run deploy
\`\`\`

Site URL (project Pages): https://johnvic.github.io/98construction-site/

Enable Pages: Settings → Pages → Deploy from branch \`${SITE_BRANCH}\` / root.
`,
)

function gitConfigOr(key, fallback) {
  const result = spawnSync('git', ['config', key], { cwd: root, encoding: 'utf8' })
  const value = (result.stdout || '').trim()
  return value || fallback
}

run('git', ['config', 'user.name', gitConfigOr('user.name', '98 Construction Deploy')], { cwd: tmp })
run('git', ['config', 'user.email', gitConfigOr('user.email', 'deploy@98construction.local')], {
  cwd: tmp,
})

run('git', ['add', '-A'], { cwd: tmp })

const status = runCapture('git', ['status', '--porcelain'], { cwd: tmp })
if (!status) {
  console.log('\n✓ Nothing to deploy — site already up to date.')
  fs.rmSync(tmp, { recursive: true, force: true })
  process.exit(0)
}

const stamp = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z')
run('git', ['commit', '-m', `deploy: ${stamp}`], { cwd: tmp })

console.log(`\n→ Pushing to ${SITE_REPO} (${SITE_BRANCH})…`)
run('git', ['push', '-u', 'origin', SITE_BRANCH], { cwd: tmp })

fs.rmSync(tmp, { recursive: true, force: true })

console.log(`
✓ Deployed.

  Preview: https://johnvic.github.io/98construction-site/
  Repo:    https://github.com/johnvic/98construction-site

  First time? In the public repo: Settings → Pages → Branch: ${SITE_BRANCH} / (root)
  Custom domain later? Rebuild with: BASE_PATH=/ npm run deploy
`)
