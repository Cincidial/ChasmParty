class RxMap {
    constructor(k, v) {
        setDataClassBaseMembers(this, k, v)
        this.from_map = undefined
        this.to_maps = []
        this.encounters = []
        this.items = this._Data.Events.filter((e) => e.Known?.Type == 'Item')
        this.trades = this._Data.Events.filter((e) => e.Known?.Type == 'PokemonTrade')
        this.pokemon = this._Data.Events.filter((e) => e.Known?.Type == 'Pokemon')
        this.exp = this._Data.Events.filter((e) => e.Known?.Type == 'Exp')
        this.rocks = this._Data.Events.filter((e) => e.Known?.Type == 'DynamiteRock')
        this.doubles = this._Data.Events.filter((e) => e.Known?.Type == 'Doubles')
        this.singles = this._Data.Events.filter((e) => e.Known?.Type == 'Singles')
        this.map_changes = this._Data.Events.filter((e) => e.Known?.Type == 'MapChange')
        this.avatars = this._Data.Events.filter((e) => e.Known?.Type == 'Avatar')
        this.tutors = this._Data.Events.filter((e) => e.Known?.Type == 'Tutor')
        this.shops = this._Data.Events.filter((e) => e.Known?.Type == 'Shop')
        this.trainers = {}
        this.event_position_map = Object.fromEntries(this._Data.Events.map((e) => [this.getPositionalId(new Vec2(e.X, e.Y)), e])) // Lookup for events via {x,y} as an ID
    }

    postProcessing() {
        this.from_map = rx_data.maps[this._Data.FromMapId]
        this.to_maps = this._Data.ToMapIds.map((x) => rx_data.maps[x])
        this.min_level_cap = Math.min(...this.encounters.map((x) => x.min_level_cap))
    }

    getPositionalId(vec2) {
        return vec2.x + vec2.y * this._Data.Width
    }

    getPositionFromId(id) {
        return new Vec2(Math.trunc(id % this._Data.Width), Math.trunc(id / this._Data.Width))
    }
}
