import { S3Client, DeleteObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { PutObjectCommand } from '@aws-sdk/client-s3'

export function getB2Client() {
  const config = useRuntimeConfig()
  if (!config.b2KeyId || !config.b2AppKey || !config.b2Endpoint) {
    throw createError({ statusCode: 503, message: 'B2 storage is not configured. Set B2_KEY_ID, B2_APP_KEY, and B2_ENDPOINT.' })
  }
  return new S3Client({
    endpoint:        config.b2Endpoint,
    region:          'auto',
    credentials: {
      accessKeyId:     config.b2KeyId,
      secretAccessKey: config.b2AppKey,
    },
    forcePathStyle: true,
  })
}

export async function b2PresignPut(key: string, mimeType: string, size: number): Promise<string> {
  const config = useRuntimeConfig()
  const client  = getB2Client()
  const cmd     = new PutObjectCommand({
    Bucket:        config.b2Bucket,
    Key:           key,
    ContentType:   mimeType,
    ContentLength: size,
  })
  return getSignedUrl(client, cmd, { expiresIn: 300 })
}

export async function b2Delete(key: string): Promise<void> {
  const config = useRuntimeConfig()
  const client  = getB2Client()
  await client.send(new DeleteObjectCommand({ Bucket: config.b2Bucket, Key: key }))
}

export function b2PublicUrl(key: string): string {
  const config = useRuntimeConfig()
  const cdn    = config.b2Cdn?.replace(/\/$/, '')
  if (cdn) return `${cdn}/${key}`
  return `${config.b2Endpoint?.replace(/\/$/, '')}/${config.b2Bucket}/${key}`
}
