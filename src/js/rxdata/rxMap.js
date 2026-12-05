class RxMap {
    constructor(k, v) {
        setDataClassBaseMembers(this, k, v)
        this.from_map = undefined
        this.to_maps = []
        this.encounters = []
        this.items = {}
        this.trainers = {}
    }

    postProcessing() {
        this.from_map = rx_data.maps[this._Data.FromMapId]
        this.to_maps = this._Data.ToMapIds.map((x) => rx_data.maps[x])

        this.min_level_cap = Math.min(...this.encounters.map((x) => x.min_level_cap))
    }
}
