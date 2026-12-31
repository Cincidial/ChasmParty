class AtlasImg extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-atlas-img-template')
    }
}
customElements.define('party-atlas-img', AtlasImg)

function getAtlasSliceImgData(set_key, slice_id) {
    return sliced_atlas_data[`${set_key}${PersistedDataHandler.ATLAS_SLICE_DELIMITER}${slice_id}`]
}

function getAtlasImg(img_data, scale = new Vec2(1.0, 1.0), tooltip = '', hue = 0) {
    if (!img_data) return // TODO: Set this up to return the missing icon

    const element = new AtlasImg()
    const img = element.getElementById('img')

    img.width = Math.ceil(img_data.w * scale.x)
    img.height = Math.ceil(img_data.h * scale.y)
    img.title = tooltip

    element.style.width = `${img.width}px`
    element.style.height = `${img.height}px`

    const ctx = img.getContext('2d')
    ctx.scale(scale.x, scale.y)
    if (hue != 0) {
        ctx.filter = `hue-rotate(${hue}deg)`
    }
    ctx.drawImage(img_data.img, 0, 0)

    return element
}

function getTypeIcon(id, scale = 0.35) {
    return id ? getAtlasImg(getAtlasSliceImgData('Type', id), new Vec2(scale, scale), pbs_data.types[id]._Data.Name) : undefined
}

function getItemIcon(id, desired_size_vec2 = null) {
    const img_data = getAtlasSliceImgData('Item', pbs_data.items[id]._Data.SpriteID)
    const scale = desired_size_vec2 ? desired_size_vec2.divide(new Vec2(img_data.w, img_data.h)) : new Vec2(1.0, 1.0)

    return getAtlasImg(img_data, scale, pbs_data.items[id]._Data.Name)
}

function getCategoryIcon(id, scale = 1.0) {
    return getAtlasImg(getAtlasSliceImgData('MoveCategory', id), new Vec2(scale, scale), id)
}

function getPokemonIconImg(id) {
    return getAtlasImg(getAtlasSliceImgData('Icon', id), new Vec2(1.0, 1.0), pbs_data.pokemon[id]._Data.Name)
}

function getPokemonFrontImg(id, scale = 1.0) {
    return getAtlasImg(getAtlasSliceImgData('Front', id), new Vec2(scale, scale), pbs_data.pokemon[id]._Data.Name)
}

function getTileImgData(tilset_id, tile_id) {
    return getAtlasSliceImgData('Tileset', `${tilset_id}_${tile_id}`)
}

function getOverworldImgData(id, direction) {
    return getAtlasSliceImgData('Overworld', `${id}-${direction / 2 - 1}`)
}

function getEventImg(map, event, desired_size_vec2) {
    if (!event.Graphic) return undefined

    const img_data = event.Graphic.Sprite
        ? getOverworldImgData(event.Graphic.Sprite, event.Graphic.Direction)
        : getTileImgData(map._Data.TilesetId, event.Graphic.TileId)
    if (!img_data) return undefined

    const scale = desired_size_vec2.divide(new Vec2(img_data.w, img_data.h))
    return getAtlasImg(img_data, scale, '', event.Graphic.Hue)
}

function highlightImg(ctx, point, dimen) {
    const new_img_data = ctx.getImageData(point.x, point.y, dimen.x, dimen.y)
    for (let i = 0; i < new_img_data.data.length; i += 4 /*+4 for RGBA*/) {
        const r = new_img_data.data[i]
        const g = new_img_data.data[i + 1]
        const b = new_img_data.data[i + 2]

        new_img_data.data[i] = Math.min(Math.round(0.593 * r + 0.869 * g + 0.389 * b), 255)
        new_img_data.data[i + 1] = Math.min(Math.round(0.549 * r + 0.786 * g + 0.368 * b), 255)
        new_img_data.data[i + 2] = Math.min(Math.round(0.472 * r + 0.634 * g + 0.331 * b), 255)
    }
    ctx.putImageData(new_img_data, point.x, point.y)
}

function redShiftImg(ctx, point, dimen) {
    const new_img_data = ctx.getImageData(point.x, point.y, dimen.x, dimen.y)
    for (let i = 0; i < new_img_data.data.length; i += 4 /*+4 for RGBA*/) {
        const r = new_img_data.data[i]
        const g = new_img_data.data[i + 1]
        const b = new_img_data.data[i + 2]

        new_img_data.data[i] = 255
        new_img_data.data[i + 1] = 0
        new_img_data.data[i + 2] = 0
    }
    ctx.putImageData(new_img_data, point.x, point.y)
}

function invertImg(ctx, point, dimen) {
    const new_img_data = ctx.getImageData(point.x, point.y, dimen.x, dimen.y)
    for (let i = 0; i < new_img_data.data.length; i += 4 /*+4 for RGBA*/) {
        const r = new_img_data.data[i]
        const g = new_img_data.data[i + 1]
        const b = new_img_data.data[i + 2]

        new_img_data.data[i] = 255 - r
        new_img_data.data[i + 1] = 255 - g
        new_img_data.data[i + 2] = 255 - b
    }
    ctx.putImageData(new_img_data, point.x, point.y)
}
