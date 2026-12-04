class AtlasImg extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-atlas-img-template')
    }
}
customElements.define('party-atlas-img', AtlasImg)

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
    return id ? getAtlasImg(sliced_atlas_data[`Type_${id}`], scale, pbs_data.types[id]._Data.Name) : undefined
}

function getItemIcon(id, scale = 1.0) {
    return getAtlasImg(sliced_atlas_data[`Item_${pbs_data.items[id]._Data.SpriteID}`], scale, pbs_data.items[id]._Data.Name)
}

function getCategoryIcon(id, scale = 1.0) {
    return getAtlasImg(sliced_atlas_data[`MoveCategory_${id}`], scale, id)
}

function getPokemonIconImg(id) {
    return getAtlasImg(sliced_atlas_data[`Icon_${id}`], 1.0, pbs_data.pokemon[id]._Data.Name)
}

function getPokemonFrontImg(id, scale = 1.0) {
    return getAtlasImg(sliced_atlas_data[`Front_${id}`], scale, pbs_data.pokemon[id]._Data.Name)
}
