const https = require('https')

const KEY_ID = '0eb2900fb262'
const APP_KEY = '00560f17c7d49a3417aae8b8a6a448edc2488be8ab'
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
  // Step 1: Authorize
  const auth = Buffer.from(KEY_ID + ':' + APP_KEY).toString('base64')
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
  console.log('Auth OK, accountId:', accountId, 'apiUrl:', apiUrl)

  // Step 2: Get bucket ID
  const listRes = await req(`${apiUrl}/b2api/v3/b2_list_buckets?accountId=${accountId}&bucketName=${BUCKET_NAME}`, {
    method: 'GET',
    headers: { Authorization: authorizationToken }
  })

  if (listRes.status !== 200) {
    console.error('List buckets failed:', JSON.stringify(listRes.body, null, 2))
    process.exit(1)
  }

  const bucket = listRes.body.buckets[0]
  console.log('Bucket:', bucket.bucketName, 'id:', bucket.bucketId)

  // Step 3: Update bucket with CORS rules
  const corsBody = JSON.stringify({
    accountId,
    bucketId: bucket.bucketId,
    corsRules: [
      {
        corsRuleName: 'allowAll',
        allowedOrigins: ['*'],
        allowedOperations: ['b2_upload_file', 'b2_download_file_by_name', 'b2_download_file_by_id', 's3_put', 's3_get', 's3_head'],
        allowedHeaders: ['*'],
        exposeHeaders: ['ETag', 'x-amz-request-id'],
        maxAgeSeconds: 3600,
      }
    ]
  })

  const updateRes = await req(`${apiUrl}/b2api/v3/b2_update_bucket`, {
    method: 'POST',
    headers: {
      Authorization: authorizationToken,
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(corsBody),
    }
  }, corsBody)

  if (updateRes.status !== 200) {
    console.error('Update failed:', JSON.stringify(updateRes.body, null, 2))
    process.exit(1)
  }

  console.log('CORS set successfully on', BUCKET_NAME)
}

main().catch(e => { console.error(e); process.exit(1) })
