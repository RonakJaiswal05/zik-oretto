import { S3Client, PutBucketCorsCommand } from '@aws-sdk/client-s3'
import { config } from 'dotenv'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dir = dirname(fileURLToPath(import.meta.url))
config({ path: resolve(__dir, '../apps/admin/.env') })

const client = new S3Client({
  endpoint:       process.env.B2_ENDPOINT,
  region:         'auto',
  credentials: {
    accessKeyId:     process.env.B2_KEY_ID,
    secretAccessKey: process.env.B2_APP_KEY,
  },
  forcePathStyle: true,
})

await client.send(new PutBucketCorsCommand({
  Bucket: process.env.B2_BUCKET,
  CORSConfiguration: {
    CORSRules: [
      {
        AllowedOrigins: ['*'],
        AllowedMethods: ['GET', 'PUT', 'HEAD'],
        AllowedHeaders: ['*'],
        ExposeHeaders:  ['ETag'],
        MaxAgeSeconds:  3600,
      },
    ],
  },
}))

console.log('CORS configured successfully on', process.env.B2_BUCKET)
