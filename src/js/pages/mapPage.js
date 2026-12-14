class Vec2 {
    constructor(x, y) {
        this.x = x
        this.y = y
    }

    equal(other) {
        return this.x == other.x && this.y == other.y
    }
}

class MapPage extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-map-page-template')

        this.title_h1 = this.getElementById('title_h1')
        this.map_canvas = this.getElementById('map_canvas')

        this.map_canvas.addEventListener('mousemove', (e) => this.canvasMouseMoveHandler(e))

        this.tw = undefined
        this.th = undefined
        this.current_cursor_img_data = null
        this.current_cursor_vec2 = new Vec2(-1, -1)
    }

    setup(rx_map) {
        this.rx_map = rx_map
        this.title_h1.textContent = rx_map._Data.Name

        this.tw = server_data.Atlas.SpriteAtlas.Tileset.w
        this.th = server_data.Atlas.SpriteAtlas.Tileset.h
        this.map_canvas.width = rx_map._Data.Width * this.tw
        this.map_canvas.height = rx_map._Data.Height * this.th

        const ctx = this.map_canvas.getContext('2d')
        for (let row = 0; row < rx_map._Data.Height; row++) {
            for (let col = 0; col < rx_map._Data.Width; col++) {
                const huffman_key = rx_map._Data.Tiles[row][col]
                const terrain_tag = server_data.RxData.TileStackTerrainTags[rx_map._Data.TilesetId][huffman_key]
                server_data.RxData.Huffman[huffman_key]
                    .split(',')
                    .map((x) => getAtlasSliceImgData('Tileset', `${rx_map._Data.TilesetId}_${x}`))
                    .filter((x) => x)
                    .forEach((x) => ctx.drawImage(x.img, col * this.tw, row * this.th, this.tw, this.th))
            }
        }

        return this
    }

    canvasMouseMoveHandler(e) {
        const ctx = this.map_canvas.getContext('2d')
        const point = new Vec2(e.offsetX - (e.offsetX % this.tw), e.offsetY - (e.offsetY % this.th))

        if (!this.current_cursor_vec2.equal(point)) {
            if (this.current_cursor_img_data != null) {
                ctx.putImageData(this.current_cursor_img_data, this.current_cursor_vec2.x, this.current_cursor_vec2.y)
            }

            this.current_cursor_img_data = ctx.getImageData(point.x, point.y, this.tw, this.th)
            this.current_cursor_vec2 = point

            const new_img_data = ctx.getImageData(point.x, point.y, this.tw, this.th)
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
    }
}
customElements.define('party-map-page', MapPage)
