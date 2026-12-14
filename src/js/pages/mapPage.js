class MapPage extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-map-page-template')

        this.title_h1 = this.getElementById('title_h1')
        this.map_canvas = this.getElementById('map_canvas')
    }

    setup(rx_map) {
        this.rx_map = rx_map
        this.title_h1.textContent = rx_map._Data.Name

        const tw = server_data.Atlas.SpriteAtlas.Tileset.w
        const th = server_data.Atlas.SpriteAtlas.Tileset.h
        this.map_canvas.width = rx_map._Data.Width * tw
        this.map_canvas.height = rx_map._Data.Height * th

        const ctx = this.map_canvas.getContext('2d')
        for (let row = 0; row < rx_map._Data.Height; row++) {
            for (let col = 0; col < rx_map._Data.Width; col++) {
                const huffman_key = rx_map._Data.Tiles[row][col]
                const terrain_tag = server_data.RxData.TileStackTerrainTags[rx_map._Data.TilesetId][huffman_key]
                server_data.RxData.Huffman[huffman_key]
                    .split(',')
                    .map((x) => getAtlasSliceImgData('Tileset', `${rx_map._Data.TilesetId}_${x}`))
                    .filter((x) => x)
                    .forEach((x) => ctx.drawImage(x.img, col * tw, row * th, tw, th))
            }
        }

        return this
    }
}
customElements.define('party-map-page', MapPage)
