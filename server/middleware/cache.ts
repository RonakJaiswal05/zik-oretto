export default defineEventHandler((event) => {
  const url = event.path
  const oneYear = 'public, max-age=31536000, immutable'
  const oneDay = 'public, max-age=86400'

  if (url.match(/\.(webm|mp4|webp|svg|woff2|woff)$/i)) {
    setResponseHeader(event, 'cache-control', oneYear)
  } else if (url.match(/\.(js|css)$/) && url.startsWith('/_nuxt/')) {
    setResponseHeader(event, 'cache-control', oneYear)
  } else if (url.startsWith('/_ipx/')) {
    setResponseHeader(event, 'cache-control', oneYear)
  } else if (url === '/' || url.match(/\.html?$/)) {
    setResponseHeader(event, 'cache-control', oneDay)
  }
})
