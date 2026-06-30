const https = require('https')

const MASTER_KEY_ID = '0eb2900fb262'
const MASTER_APP_KEY = '00560f17c7d49a3417aae8b8a6a448edc2488be8ab'
const BUCKET_NAME = 'oretto-media'

function req(url, options, body) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(url)
    const r = https.request({
      hostname: parsed.hostname,
      path: parsed.pathname + parsed.search,
      method: options.method || 'GET',
      headers: options.headers || {},
    }, res => {
      let data = ''
      res.on('data', c => data += c)
      res.on('end', () => {
        try { resolve({ status: res.statusCode, body: JSON.parse(data) }) }
        catch { resolve({ status: res.statusCode, body: data }) }
      })
    })
    r.on('error', reject)
    if (body) r.write(body)
    r.end()
  })
}

async function main() {
  // Step 1: Authorize with master key
  const auth = Buffer.from(MASTER_KEY_ID + ':' + MASTER_APP_KEY).toString('base64')
  const authRes = await req('https://api.backblazeb2.com/b2api/v3/b2_authorize_account', {
    method: 'GET',
    headers: { Authorization: 'Basic ' + auth }
  })

  if (authRes.status !== 200) {
    console.error('Auth failed:', JSON.stringify(authRes.body, null, 2))
    process.exit(1)
  }

  const { apiInfo, authorizationToken, accountId } = authRes.body
  const apiUrl = apiInfo.storageApi.apiUrl
  console.log('Authorized. Account:', accountId)

  // Step 2: Get bucket ID
  const listRes = await req(`${apiUrl}/b2api/v3/b2_list_buckets?accountId=${accountId}&bucketName=${BUCKET_NAME}`, {
    method: 'GET',
    headers: { Authorization: authorizationToken }
  })

  const bucket = listRes.body.buckets[0]
  if (!bucket) { console.error('Bucket not found'); process.exit(1) }
  console.log('Bucket ID:', bucket.bucketId)

  // Step 3: Create application key scoped to this bucket
  const keyBody = JSON.stringify({
    accountId,
    keyName: 'oretto-admin-s3',
    bucketId: bucket.bucketId,
    capabilities: ['listBuckets', 'listFiles', 'readFiles', 'writeFiles', 'deleteFiles'],
    validDurationInSeconds: null, // never expires
  })

  const keyRes = await req(`${apiUrl}/b2api/v3/b2_create_key`, {
    method: 'POST',
    headers: {
      Authorization: authorizationToken,
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(keyBody),
    }
  }, keyBody)

  if (keyRes.status !== 200) {
    console.error('Create key failed:', JSON.stringify(keyRes.body, null, 2))
    process.exit(1)
  }

  const { applicationKeyId, applicationKey, keyName } = keyRes.body
  console.log('\n=== NEW APPLICATION KEY ===')
  console.log('keyName:', keyName)
  console.log('applicationKeyId:', applicationKeyId)
  console.log('applicationKey:', applicationKey)
  console.log('\nAdd to .env:')
  console.log(`B2_KEY_ID=${applicationKeyId}`)
  console.log(`B2_APP_KEY=${applicationKey}`)
}

main().catch(e => { console.error(e); process.exit(1) })
