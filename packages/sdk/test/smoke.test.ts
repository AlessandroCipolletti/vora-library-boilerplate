import assert from 'node:assert/strict'
import test from 'node:test'
import { PACKAGE_VERSION, ping } from '../dist/index.js'

test('ping returns ok', () => {
  assert.equal(ping(), 'ok')
})

test('PACKAGE_VERSION matches semver shape', () => {
  assert.match(PACKAGE_VERSION, /^\d+\.\d+\.\d+(-[0-9A-Za-z.]+)?$/)
})