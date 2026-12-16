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

function getAtlasImg(img_data, scale = 1.0, tooltip = '') {
    if (!img_data) return // TODO: Set this up to return the missing icon

    const element = new AtlasImg()
    const img = element.getElementById('img')

    img.width = Math.ceil(img_data.w * scale)
    img.height = Math.ceil(img_data.h * scale)
    img.title = tooltip

    element.style.width = `${img.width}px`
    element.style.height = `${img.height}px`

    const ctx = img.getContext('2d')
    ctx.scale(scale, scale)
    ctx.drawImage(img_data.img, 0, 0)

    return element
}

function getTypeIcon(id, scale = 0.35) {
    return id ? getAtlasImg(getAtlasSliceImgData('Type', id), scale, pbs_data.types[id]._Data.Name) : undefined
}

function getItemIcon(id, scale = 1.0) {
    return getAtlasImg(getAtlasSliceImgData('Item', id), scale, pbs_data.items[id]._Data.Name)
}

function getCategoryIcon(id, scale = 1.0) {
    return getAtlasImg(getAtlasSliceImgData('MoveCategory', id), scale, id)
}

function getPokemonIconImg(id) {
    return getAtlasImg(getAtlasSliceImgData('Icon', id), 1.0, pbs_data.pokemon[id]._Data.Name)
}

function getPokemonFrontImg(id, scale = 1.0) {
    return getAtlasImg(getAtlasSliceImgData('Front', id), scale, pbs_data.pokemon[id]._Data.Name)
}

function getTileImgData(tilset_id, tile_id) {
    return getAtlasSliceImgData('Tileset', `${tilset_id}_${tile_id}`)
}

function getOverworldImgData(id, direction) {
    return getAtlasSliceImgData('Overworld', `${id}-${direction / 2 - 1}`)
}
