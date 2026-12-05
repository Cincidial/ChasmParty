class PbsEncounter {
    static processPbsData(k, v) {
        const map = rx_data.maps[k]
        v.Tables.forEach((x) => {
            x.Encounters.forEach((y) => {
                new PbsEncounter(map, x, y)
            })
        })
    }

    constructor(map, table, encounter) {
        this.map = map
        this.map.encounters.push(this)

        this.zone = table.Zone
        this.display_zone = local_data.encounter_zone_display_names[this.zone]
        this.is_trade = this.zone == 'Special'
        this.rate = this.is_trade ? 0 : table.Rate
        this.min_level_cap = table.MinLvlCap
        this.normal_level_cap = table.NormalLvlCap

        this.weight = encounter.Weight
        this.min_level = encounter.MinLvl
        this.max_level = encounter.MaxLvl
        this.pokemon = pbs_data.pokemon[encounter.Pokemon]
        this.pokemon.encounters.push(this)
    }
}
