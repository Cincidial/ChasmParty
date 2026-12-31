class RxMapEventTableData {
    constructor(display_type, pos_ids, info_element) {
        this.display_type = display_type
        this.pos_ids = pos_ids
        this.info_element = info_element
    }
}

class RxMap {
    constructor(k, v) {
        setDataClassBaseMembers(this, k, v)
        this.encounters = [] // This is populated as the PBSEncouters are processed
        this.event_position_map = Object.fromEntries(this._Data.Events.map((e) => [this.getPositionalId(new Vec2(e.X, e.Y)), e])) // Lookup for events via {x,y} as an ID
        this.event_table_data = []
        this.items = this._Data.Events.filter((e) => e.Known?.Type == 'Item')
        this.trades = this._Data.Events.filter((e) => e.Known?.Type == 'PokemonTrade')
        this.pokemon = this._Data.Events.filter((e) => e.Known?.Type == 'Pokemon')
        this.exp = this._Data.Events.filter((e) => e.Known?.Type == 'Exp')
        this.rocks = this._Data.Events.filter((e) => e.Known?.Type == 'DynamiteRock')
        this.doubles = this._Data.Events.filter((e) => e.Known?.Type == 'Doubles')
        this.singles = this._Data.Events.filter((e) => e.Known?.Type == 'Singles')
        this.transitions = this._Data.Events.filter((e) => e.Known?.Type == 'MapChange')
        this.avatars = this._Data.Events.filter((e) => e.Known?.Type == 'Avatar')
        this.tutors = this._Data.Events.filter((e) => e.Known?.Type == 'Tutor')
        this.shops = this._Data.Events.filter((e) => e.Known?.Type == 'Shop')
    }

    postProcessing() {
        const table_img_size_vec2 = new Vec2(32, 32)

        this.min_level_cap = Math.min(...this.encounters.map((x) => x.min_level_cap))
        for (let row = 0; row < this._Data.Height; row++) {
            for (let col = 0; col < this._Data.Width; col++) {
                const huffman_key = this._Data.Tiles[row][col]
                const terrain_tag = server_data.RxData.TileStackTerrainTags[this._Data.TilesetId][huffman_key]
                const terrain_name = server_data.Constants.EncounterTileTerrainMap[terrain_tag]

                if (terrain_name && this.encounters.includes((x) => x.zone == terrain_name)) {
                    const pos_id = this.getPositionalId(new Vec2(col, row))
                    this.event_position_map[pos_id] ??= {
                        X: col,
                        Y: row,
                        Name: 'ZoneEncounter',
                        Pages: [],
                        Known: { Type: 'ZoneEncounter', Zone: terrain_name },
                    }
                }
            }
        }

        this.event_table_data.push(
            ...this.items.flatMap((x) =>
                x.Known.Keys.map(
                    (y) =>
                        new RxMapEventTableData(
                            'Item',
                            [this.getPositionalIdFromEvent(x)],
                            new Stack().hort([
                                `Get [${x.Known.Count}] ${pbs_data.items[y]._Data.Name}`,
                                getItemIcon(y, table_img_size_vec2),
                                'from',
                                getEventImg(this, x, table_img_size_vec2),
                            ]),
                        ),
                ),
            ),
        )
        this.event_table_data.push(
            ...arrayUnique(
                this.transitions.map(
                    (x) =>
                        new RxMapEventTableData(
                            'Location',
                            [this.getPositionalIdFromEvent(x)],
                            `Travel to: ${rx_data.maps[x.Known.DestId]._Data.Name}`,
                        ),
                ),
                (x) => x.info_element,
            ),
        )
        if (this.rocks.length > 0) {
            this.event_table_data.push(
                new RxMapEventTableData(
                    'Dynamite Rock',
                    this.rocks.map((x) => this.getPositionalIdFromEvent(x)),
                    new Stack().hort([`There are a total of [${this.rocks.length}]`, getEventImg(this, this.rocks[0], table_img_size_vec2)]),
                ),
            )
        }
        if (this.exp.length > 0) {
            this.event_table_data.push(
                new RxMapEventTableData(
                    'Exp Rock',
                    this.exp.map((x) => this.getPositionalIdFromEvent(x)),
                    new Stack().hort([`There are a total of [${this.exp.length}]`, getEventImg(this, this.exp[0], table_img_size_vec2)]),
                ),
            )
        }
    }

    getPositionalId(vec2) {
        return vec2.x + vec2.y * this._Data.Width
    }

    getPositionalIdFromEvent(event) {
        return this.getPositionalId(new Vec2(event.X, event.Y))
    }

    getPositionFromId(id) {
        return new Vec2(Math.trunc(id % this._Data.Width), Math.trunc(id / this._Data.Width))
    }
}
