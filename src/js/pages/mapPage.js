class MapPage extends HTMLElement {
    MAP_KEY_SCROLL_SPEED = 35

    constructor() {
        super()
        setupElement(this, 'party-map-page-template')

        this.title_h1 = this.getElementById('title_h1')
        this.map_scroll = this.getElementById('map_scroll')
        this.map_canvas = this.getElementById('map_canvas')
        this.map_data_container = this.getElementById('map_data_container')

        this.map_scroll.addEventListener('pointerdown', (e) => this.canvasScrollPointerDown(e))
        this.map_scroll.addEventListener('pointermove', (e) => this.canvasScrollPointerMove(e))
        this.map_scroll.addEventListener('pointerup', (e) => this.stopDrag(e))
        this.map_scroll.addEventListener('pointercancel', (e) => this.stopDrag(e))
        this.map_canvas.addEventListener('pointermove', (e) => this.canvasPointerMoveHandler(e))

        this.tw = Object.entries(server_data.Atlas.SpriteAtlas.Tileset)[0][1].w
        this.th = Object.entries(server_data.Atlas.SpriteAtlas.Tileset)[0][1].h
        this.dimen = new Vec2(this.tw, this.th)
        this.current_cursor_img_data = null
        this.current_cursor_vec2 = new Vec2(-1, -1)

        this.is_dragging = false
        this.scroll_velocity = new Vec2(0, 0)

        this.map_data_table = new Table().setup(
            [new TableColumn('Type', 15, (x) => x.display_type).sameSortAsElement(), new TableColumn('Info', 85, (x) => x.info_element)],
            50,
            () => {},
            '50vw',
        )
    }

    connectedCallback() {
        document.addEventListener('keydown', this.canvasKeyDownHandler)
        document.addEventListener('keyup', this.canvasKeyUpHandler)
    }

    disconnectedCallback() {
        document.removeEventListener('keydown', this.canvasKeyDownHandler)
        document.removeEventListener('keyup', this.canvasKeyUpHandler)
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

                        ctx.save()
                        if (graphic.Hue != 0) {
                            ctx.filter = `hue-rotate(${graphic.Hue}deg)`
                        }

                        ctx.drawImage(event_img_data.img, px + draw_x_offset, py + draw_y_offset, event_img_data.w, event_img_data.h)
                        ctx.restore()
                    }
                }
            }
        }

        this.updateMapDataDisplay()
        return this
    }

    updateMapDataDisplay(filter_event = null) {
        const pos_id = filter_event?.Known && filter_event.Known.Type != 'Graphic' ? this.rx_map.getPositionalIdFromEvent(filter_event) : undefined
        this.map_data_container.replaceChildren(
            this.map_data_table.setData(this.rx_map.event_table_data.filter((x) => !pos_id || x.pos_ids.includes(pos_id))),
        )
    }

    canvasScrollPointerDown(e) {
        if (e.button !== 0) return

        this.is_dragging = true
        this.map_scroll.setPointerCapture(e.pointerId)
        this.map_scroll.style.cursor = 'grabbing'
    }

    canvasScrollPointerMove(e) {
        if (!this.is_dragging) return

        this.map_scroll.scrollLeft -= e.movementX
        this.map_scroll.scrollTop -= e.movementY
    }

    stopDrag(e) {
        if (!this.is_dragging) return
        this.is_dragging = false

        this.map_scroll.releasePointerCapture(e.pointerId)
        this.map_scroll.style.cursor = 'grab'
    }

    canvasPointerMoveHandler(e) {
        const ctx = this.map_canvas.getContext('2d')
        const point = new Vec2(e.offsetX - (e.offsetX % this.tw), e.offsetY - (e.offsetY % this.th))

        if (!this.current_cursor_vec2.equal(point)) {
            if (this.current_cursor_img_data != null) {
                ctx.putImageData(this.current_cursor_img_data, this.current_cursor_vec2.x, this.current_cursor_vec2.y)
            }

            const prev_event = this.rx_map.event_position_map[this.rx_map.getPositionalId(this.current_cursor_vec2.divide(this.dimen))]
            this.current_cursor_img_data = ctx.getImageData(point.x, point.y, this.tw, this.th)
            this.current_cursor_vec2 = point
            invertImg(ctx, point, this.dimen)

            const event = this.rx_map.event_position_map[this.rx_map.getPositionalId(point.divide(this.dimen))]
            console.log(event)
            if ((event?.Known && event.Known.Type != 'Graphic') || (prev_event?.Known && prev_event.Known.Type != 'Graphic')) {
                this.updateMapDataDisplay(event)
            }
        }
    }

    canvasKeyDownHandler = (e) => {
        if (!e.repeat) {
            if (e.code === 'KeyW' || e.code === 'ArrowUp') {
                this.scroll_velocity = this.scroll_velocity.add(new Vec2(0, -this.MAP_KEY_SCROLL_SPEED))
            } else if (e.code === 'KeyS' || e.code === 'ArrowDown') {
                this.scroll_velocity = this.scroll_velocity.add(new Vec2(0, this.MAP_KEY_SCROLL_SPEED))
            } else if (e.code === 'KeyA' || e.code === 'ArrowLeft') {
                this.scroll_velocity = this.scroll_velocity.add(new Vec2(-this.MAP_KEY_SCROLL_SPEED, 0))
            } else if (e.code === 'KeyD' || e.code === 'ArrowRight') {
                this.scroll_velocity = this.scroll_velocity.add(new Vec2(this.MAP_KEY_SCROLL_SPEED, 0))
            }
        }

        this.map_scroll.scrollLeft += this.scroll_velocity.x
        this.map_scroll.scrollTop += this.scroll_velocity.y
    }

    canvasKeyUpHandler = (e) => {
        if (e.code === 'KeyW' || e.code === 'ArrowUp') {
            this.scroll_velocity = this.scroll_velocity.add(new Vec2(0, this.MAP_KEY_SCROLL_SPEED))
        } else if (e.code === 'KeyS' || e.code === 'ArrowDown') {
            this.scroll_velocity = this.scroll_velocity.add(new Vec2(0, -this.MAP_KEY_SCROLL_SPEED))
        } else if (e.code === 'KeyA' || e.code === 'ArrowLeft') {
            this.scroll_velocity = this.scroll_velocity.add(new Vec2(this.MAP_KEY_SCROLL_SPEED, 0))
        } else if (e.code === 'KeyD' || e.code === 'ArrowRight') {
            this.scroll_velocity = this.scroll_velocity.add(new Vec2(-this.MAP_KEY_SCROLL_SPEED, 0))
        }
    }
}
customElements.define('party-map-page', MapPage)
