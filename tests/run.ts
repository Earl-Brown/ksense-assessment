const tests = [
  () => import('./config.ts'),
  () => import('./fetcher.ts')
]

for (const test of tests) {
  test().then(module => {
    module.default()
  }).catch(err => {
    console.error('Error running tests:', err)
  })
}