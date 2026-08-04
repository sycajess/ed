import { MEDIA_DB_NAME, MEDIA_PREFIX, MEDIA_STORE } from './types'

export type MediaRecord = {
  id: string
  blob: Blob
  name: string
  mimeType: string
  createdAt: number
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(MEDIA_DB_NAME, 1)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(MEDIA_STORE)) {
        db.createObjectStore(MEDIA_STORE, { keyPath: 'id' })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

function txDone(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
    tx.onabort = () => reject(tx.error)
  })
}

export function isMediaSrc(src: string) {
  return src.startsWith(MEDIA_PREFIX)
}

export function mediaIdFromSrc(src: string) {
  return src.slice(MEDIA_PREFIX.length)
}

export function mediaSrcFromId(id: string) {
  return `${MEDIA_PREFIX}${id}`
}

export async function saveMedia(file: File): Promise<string> {
  const id = crypto.randomUUID()
  const record: MediaRecord = {
    id,
    blob: file,
    name: file.name,
    mimeType: file.type || 'image/jpeg',
    createdAt: Date.now(),
  }
  const db = await openDb()
  const tx = db.transaction(MEDIA_STORE, 'readwrite')
  tx.objectStore(MEDIA_STORE).put(record)
  await txDone(tx)
  db.close()
  return mediaSrcFromId(id)
}

export async function saveMediaMany(files: File[]): Promise<string[]> {
  const srcs: string[] = []
  for (const file of files) {
    srcs.push(await saveMedia(file))
  }
  return srcs
}

export async function getMedia(id: string): Promise<MediaRecord | undefined> {
  const db = await openDb()
  const tx = db.transaction(MEDIA_STORE, 'readonly')
  const request = tx.objectStore(MEDIA_STORE).get(id)
  const record = await new Promise<MediaRecord | undefined>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result as MediaRecord | undefined)
    request.onerror = () => reject(request.error)
  })
  await txDone(tx)
  db.close()
  return record
}

export async function deleteMedia(id: string): Promise<void> {
  const db = await openDb()
  const tx = db.transaction(MEDIA_STORE, 'readwrite')
  tx.objectStore(MEDIA_STORE).delete(id)
  await txDone(tx)
  db.close()
}

export async function listMedia(): Promise<MediaRecord[]> {
  const db = await openDb()
  const tx = db.transaction(MEDIA_STORE, 'readonly')
  const request = tx.objectStore(MEDIA_STORE).getAll()
  const records = await new Promise<MediaRecord[]>((resolve, reject) => {
    request.onsuccess = () => resolve((request.result as MediaRecord[]) ?? [])
    request.onerror = () => reject(request.error)
  })
  await txDone(tx)
  db.close()
  return records.sort((a, b) => b.createdAt - a.createdAt)
}

export async function clearAllMedia(): Promise<void> {
  const db = await openDb()
  const tx = db.transaction(MEDIA_STORE, 'readwrite')
  tx.objectStore(MEDIA_STORE).clear()
  await txDone(tx)
  db.close()
}
