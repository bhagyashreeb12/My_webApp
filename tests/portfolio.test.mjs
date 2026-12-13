import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8')
const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8')

test('portfolio includes required numbered sections', () => {
  for (const id of ['about', 'experience', 'projects', 'skills', 'education', 'interests', 'gallery', 'contact']) {
    assert.match(main, new RegExp(`id="${id}"`))
  }
})

test('portfolio uses Bhagyashree resume identity and omits reference identity', () => {
  assert.match(main, /Bhagyashree Barde/) 
  assert.match(main, /UST Global/) 
  assert.match(main, /GS Lab/) 
  assert.match(main, /Mphasis/) 
  assert.doesNotMatch(main, /Purushottam Barde/) 
})

test('navigation and portrait accessibility hooks are present', () => {
  assert.match(main, /aria-expanded="false"/) 
  assert.match(main, /Bhagyashree Barde in a focused head-and-shoulders portrait/) 
  assert.match(css, /prefers-reduced-motion/) 
})
