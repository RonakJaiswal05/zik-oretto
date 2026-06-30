// Manually sign a PutBucketCors request to B2's S3-compatible endpoint
const https = require('https')
const crypto = require('crypto')

const KEY_ID   = '0eb2900fb262'
const APP_KEY  = '00560f17c7d49a3417aae8b8a6a448edc2488be8ab'
const BUCKET   = 'oretto-media'
const REGION   = 'us-east-005'
const HOST     = `s3.${REGION}.backblazeb2.com`

const corsXml = `<?xml version="1.0" encoding="UTF-8"?>
<CORSConfiguration>
  <CORSRule>
    <AllowedOrigin>*</AllowedOrigin>
    <AllowedMethod>GET</AllowedMethod>
    <AllowedMethod>PUT</AllowedMethod>
    <AllowedMethod>HEAD</AllowedMethod>
    <AllowedHeader>*</AllowedHeader>
    <ExposeHeader>ETag</ExposeHeader>
    <MaxAgeSeconds>3600</MaxAgeSeconds>
  </CORSRule>
</CORSConfiguration>`

function hmac(key, data) {
  return crypto.createHmac('sha256', key).update(data).digest()
}
function hash(data) {
  return crypto.createHash('sha256').update(data).digest('hex')
}
function sign(secret, date, region, service, stringToSign) {
  const kDate    = hmac('AWS4' + secret, date)
  const kRegion  = hmac(kDate, region)
  const kService = hmac(kRegion, service)
  const kSigning = hmac(kService, 'aws4_request')
  return hmac(kSigning, stringToSign).toString('hex')
}

const now       = new Date()
const amzDate   = now.toISOString().replace(/[:-]|\.\d{3}/g, '').slice(0, 15) + 'Z'
const dateStamp = amzDate.slice(0, 8)
const payloadHash = hash(corsXml)

const canonicalUri     = `/${BUCKET}`
const canonicalQuery   = 'cors='
const canonicalHeaders = `content-type:application/xml\nhost:${HOST}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`
const signedHeaders    = 'content-type;host;x-amz-content-sha256;x-amz-date'

const canonicalRequest = [
  'PUT',
  canonicalUri,
  canonicalQuery,
  canonicalHeaders,
  signedHeaders,
  payloadHash,
].join('\n')

const credentialScope = `${dateStamp}/${REGION}/s3/aws4_request`
const stringToSign = [
  'AWS4-HMAC-SHA256',
  amzDate,
  credentialScope,
  hash(canonicalRequest),
].join('\n')

const signature = sign(APP_KEY, dateStamp, REGION, 's3', stringToSign)
const authHeader = `AWS4-HMAC-SHA256 Credential=${KEY_ID}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`

const opts = {
  hostname: HOST,
  path:     `/${BUCKET}?cors=`,
  method:   'PUT',
  headers: {
    'Content-Type':          'application/xml',
    'Content-Length':        Buffer.byteLength(corsXml),
    'x-amz-date':            amzDate,
    'x-amz-content-sha256':  payloadHash,
    'Authorization':         authHeader,
  },
}

const req = https.request(opts, res => {
  let data = ''
  res.on('data', c => data += c)
  res.on('end', () => {
    if (res.statusCode >= 200 && res.statusCode < 300) {
      console.log('CORS set successfully via S3 API (status', res.statusCode + ')')
    } else {
      console.error('Failed (HTTP', res.statusCode + '):')
      console.error(data)
    }
  })
})
req.on('error', e => console.error('Request error:', e.message))
req.write(corsXml)
req.end()
