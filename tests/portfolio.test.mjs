import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8')
const css = await readFile(new URL('../src/reference.css', import.meta.url), 'utf8')

test('portfolio includes required numbered sections', () => {
  for (const id of ['about', 'experience', 'projects', 'skills', 'education', 'interests', 'contact']) {
    assert.match(main, new RegExp(`id="${id}"`))
  }
  assert.doesNotMatch(main, /id="gallery"/)
  assert.doesNotMatch(main, /\b08\b/)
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

test('portfolio omits gallery and hero actions', () => {
  assert.doesNotMatch(main, /Gallery/i)
  assert.doesNotMatch(main, /View Projects/) 
  assert.doesNotMatch(main, /Email me/) 
  assert.doesNotMatch(css, /\.hero-actions|\.primary-link|\.text-link|\.gallery-grid/) 
})

test('portfolio uses the reference dark theme and accessible menu', () => {
  assert.match(main, /aria-label="Open navigation menu"/)
  assert.match(main, /aria-controls="primary-nav"/)
  assert.match(css, /--cyan: #70eedc/) 
  assert.match(css, /radial-gradient/) 
  assert.match(css, /\.hero-media/) 
  assert.match(css, /@media \(min-width: 768px\)/) 
})
