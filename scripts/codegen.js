import { execFileSync } from 'node:child_process'
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const target = 'src/api/generated'
const check = process.argv.includes('--check')
// Keep the temporary output inside the project so Prettier finds the same config.
const output = check ? mkdtempSync('.codegen-') : target

function snapshot(directory) {
  const files = readdirSync(directory, { recursive: true, withFileTypes: true })
  return files
    .filter((file) => file.isFile())
    .map((file) => {
      const path = join(file.parentPath, file.name)
      return [path.slice(directory.length + 1), readFileSync(path, 'utf8')]
    })
    .sort(([a], [b]) => a.localeCompare(b))
}

try {
  execFileSync('orqc', ['-i', 'src/api/openapi.json', '-o', output], {
    stdio: 'inherit',
  })
  execFileSync('prettier', ['--write', output], { stdio: 'inherit' })
  if (check && JSON.stringify(snapshot(target)) !== JSON.stringify(snapshot(output))) {
    throw new Error('Generated API files are out of date. Run npm run codegen.')
  }
} finally {
  if (check) rmSync(output, { recursive: true, force: true })
}
