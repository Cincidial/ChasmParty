class Vec2 {
    constructor(x, y) {
        this.x = x
        this.y = y
    }

    divide(other) {
        return new Vec2(this.x / other.x, this.y / other.y)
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
        this.map_canvas.addEventListener('click', (e) => this.canvasClickHandler(e))

        this.tw = Object.entries(server_data.Atlas.SpriteAtlas.Tileset)[0][1].w
        this.th = Object.entries(server_data.Atlas.SpriteAtlas.Tileset)[0][1].h
        this.dimen = new Vec2(this.tw, this.th)
        this.current_cursor_img_data = null
        this.current_cursor_vec2 = new Vec2(-1, -1)
    }

    setup(rx_map) {
        const ctx = this.map_canvas.getContext('2d')
        this.rx_map = rx_map
        this.title_h1.textContent = rx_map._Data.Name
        this.map_canvas.width = rx_map._Data.Width * this.tw
        this.map_canvas.height = rx_map._Data.Height * this.th

        // Draw the tiles first
        for (let row = 0; row < rx_map._Data.Height; row++) {
            for (let col = 0; col < rx_map._Data.Width; col++) {
                const px = col * this.tw
                const py = row * this.th
                const ppoint = new Vec2(px, py)
                const huffman_key = rx_map._Data.Tiles[row][col]
                const event = rx_map.event_position_map[rx_map.getPositionalId(new Vec2(col, row))]

                server_data.RxData.Huffman[huffman_key]
                    .split(',')
                    .map((x) => getTileImgData(rx_map._Data.TilesetId, x))
                    .filter((x) => x)
                    .forEach((x) => ctx.drawImage(x.img, px, py, this.tw, this.th))

                if (event && !event.Known) {
                    if (event.Unknown.length > 0) redShiftImg(ctx, ppoint, this.dimen)
                    else invertImg(ctx, ppoint, this.dimen)
                }
            }
        }

        // Next draw event graphics so they don't get drawn over by tiles
        for (let row = 0; row < rx_map._Data.Height; row++) {
            for (let col = 0; col < rx_map._Data.Width; col++) {
                const px = col * this.tw
                const py = row * this.th
                const huffman_key = rx_map._Data.Tiles[row][col]
                const terrain_tag = server_data.RxData.TileStackTerrainTags[rx_map._Data.TilesetId][huffman_key]
                const event = rx_map.event_position_map[rx_map.getPositionalId(new Vec2(col, row))]
                const graphic = event?.Graphic ?? event?.Pages[0]?.Graphic

                if (graphic) {
                    const event_img_data =
                        graphic.TileId != 0
                            ? getTileImgData(rx_map._Data.TilesetId, graphic.TileId)
                            : graphic.Sprite != ''
                              ? getOverworldImgData(graphic.Sprite, graphic.Direction)
                              : null
                    if (event_img_data) {
                        const draw_x_offset = event_img_data.w > this.tw ? -this.tw / 2 : 0
                        const draw_y_offset = event_img_data.h > this.th ? -this.th : 0
                        ctx.drawImage(event_img_data.img, px + draw_x_offset, py + draw_y_offset, event_img_data.w, event_img_data.h)
                    }
                }
            }
        }

        return this
    }

    canvasMouseMoveHandler(e) {
        const ctx = this.map_canvas.getContext('2d')
        const point = this.getMousePointOnCanvas(e)

        if (!this.current_cursor_vec2.equal(point)) {
            if (this.current_cursor_img_data != null) {
                ctx.putImageData(this.current_cursor_img_data, this.current_cursor_vec2.x, this.current_cursor_vec2.y)
            }

            this.current_cursor_img_data = ctx.getImageData(point.x, point.y, this.tw, this.th)
            this.current_cursor_vec2 = point
            invertImg(ctx, point, this.dimen)
        }
    }

    canvasClickHandler(e) {
        const point = this.getMousePointOnCanvas(e).divide(this.dimen)
        const event = this.rx_map.event_position_map[this.rx_map.getPositionalId(point)]
        console.log(event)
    }

    getMousePointOnCanvas(e) {
        return new Vec2(e.offsetX - (e.offsetX % this.tw), e.offsetY - (e.offsetY % this.th))
    }
}
customElements.define('party-map-page', MapPage)
