class PersistedDataHandler {
    static ATLAS_SLICES_TABLE_KEY = 'AtlasSlices'
    static DATA_VERSION_KEY = 'DataVersion'

    static ATLAS_SLICE_DELIMITER = '_'

    static getDbConnection() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('ChasmPartyDB')
            request.onupgradeneeded = (event) => {
                const db = event.target.result
                if (!db.objectStoreNames.contains(this.ATLAS_SLICES_TABLE_KEY)) {
                    db.createObjectStore(this.ATLAS_SLICES_TABLE_KEY)
                }
            }

            request.onsuccess = () => resolve(request.result)
            request.onerror = () => reject(request.error)
        })
    }

    static async sliceAndStoreAtlas(data_version, atlas_meta_data) {
        const response = await fetch(atlas_meta_data.Artifact)
        const blob = await response.blob()
        const atlas_bitmap = await createImageBitmap(blob)

        const canvas = new OffscreenCanvas(atlas_bitmap.width, atlas_bitmap.height)
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        ctx.drawImage(atlas_bitmap, 0, 0)

        const slices = {}
        Object.entries(atlas_meta_data).forEach(([k1, v1]) => {
            if (k1 != 'Artifact') {
                Object.entries(v1).forEach(([k2, v2]) => {
                    if (k2 != 'w' && k2 != 'h') {
                        const img_data = ctx.getImageData(v2.x, v2.y, v1.w, v1.h)
                        const img_bytes = new Uint8ClampedArray(img_data.data)

                        slices[`${k1}${PersistedDataHandler.ATLAS_SLICE_DELIMITER}${k2}`] = {
                            w: v1.w,
                            h: v1.h,
                            img_bytes: img_bytes,
                        }
                    }
                })
            }
        })

        // Free resources as soon as possible
        canvas.width = 0
        canvas.height = 0
        atlas_bitmap.close()

        const db = await this.getDbConnection()
        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.ATLAS_SLICES_TABLE_KEY, 'readwrite')
            const store = tx.objectStore(this.ATLAS_SLICES_TABLE_KEY)

            tx.oncomplete = () => resolve()
            tx.onerror = () => reject(tx.error)
            tx.onabort = () => reject(tx.error || new Error('Sprite Bitmap Save Transaction Aborted'))

            store.clear()
            store.put(data_version, this.DATA_VERSION_KEY) // TODO: Not sure for multiple atlases to store. They can all be here, but can the same key be put?
            Object.entries(slices).forEach(([k, v]) => store.put(v, k))
        })
    }

    static async loadAllSlicedBitmaps(data_version, batch_size = 500) {
        const db = await this.getDbConnection()
        const slices = await new Promise((resolve, reject) => {
            const tx = db.transaction(this.ATLAS_SLICES_TABLE_KEY, 'readonly')
            tx.onerror = () => reject(tx.error)

            const store = tx.objectStore(this.ATLAS_SLICES_TABLE_KEY)
            const keys_req = store.getAllKeys()
            const values_req = store.getAll()

            tx.oncomplete = () => {
                const keys = keys_req.result
                const values = values_req.result

                const slices = []
                for (let i = 0; i < keys.length; i++) {
                    if (keys[i] == this.DATA_VERSION_KEY) {
                        if (values[i] != data_version) {
                            resolve({})
                            return
                        }

                        continue
                    }

                    slices.push([keys[i], values[i]])
                }

                resolve(slices)
            }
        })

        const result = {}
        for (let i = 0; i < slices.length; i += batch_size) {
            const batch = slices.slice(i, i + batch_size)
            await Promise.all(
                batch.map(async ([k, v]) => {
                    result[k] = {
                        w: v.w,
                        h: v.h,
                        img: await createImageBitmap(new ImageData(v.img_bytes, v.w, v.h)),
                    }
                }),
            )
        }

        return result
    }

    // Debug helper
    static async clearSpriteBitmaps() {
        const db = await this.getDbConnection()
        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.ATLAS_SLICES_TABLE_KEY, 'readwrite')
            const store = tx.objectStore(this.ATLAS_SLICES_TABLE_KEY)

            tx.oncomplete = () => resolve()
            tx.onerror = () => reject(tx.error)
            tx.onabort = () => reject(tx.error || new Error('Sprite Bitmap Save Transaction Aborted'))

            store.clear()
        })
    }
}
