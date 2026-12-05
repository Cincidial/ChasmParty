class PbsPokemonLevelMove {
    constructor(lvl, id) {
        this.lvl = lvl
        this.move = pbs_data.moves[id]
    }
}

class PbsPokemonWildItem {
    constructor(id) {
        this.item = pbs_data.items[id]
        this.chance = 0
    }

    addChance(chance) {
        this.chance += chance
        return this
    }
}

class PbsPokemon {
    constructor(k, v, i) {
        setDataClassBaseMembers(this, k, v)

        this.dex_num = i + 1
        this.root_evolution = this._Data.Prevo == undefined ? this : undefined
        this.is_starter = false // Note - this is setup later in data post-processing
        this.type1 = pbs_data.types[this._Data.Type1]
        this.type2 = this._Data.Type2 ? pbs_data.types[this._Data.Type2] : undefined
        this.abilities = this._Data.Abilities.map((x) => pbs_data.abilities[x])
        this.tribes = this._Data.Tribes.map((x) => pbs_data.tribes[x])
        this.bst = Object.values(this._Data.BaseStats).reduce((a, cv) => a + cv, 0)
        this.is_legend = this._Data.Flags?.some((x) => x == 'Legendary') ?? false
        this.is_first_stage = this._Data.Prevo == undefined && this._Data.Evolutions
        this.is_final_stage = this._Data.Prevo && this._Data.Evolutions == undefined
        this.has_no_evo_line = this._Data.Prevo == undefined && this._Data.Evolutions == undefined
        this.level_moves = this._Data.Moves?.map((x) => new PbsPokemonLevelMove(x.Lvl, x.ID)) ?? []
        this.teachable_moves = this._Data.LineMoves?.map((x) => pbs_data.moves[x]) ?? []
        this.evo_moves = this._Data.UponEvoMoves?.map((x) => pbs_data.moves[x]) ?? []
        this.all_moves = [...new Set([...this.level_moves.map((x) => x.move), ...this.teachable_moves, ...this.evo_moves])]
        this.wild_items = [
            [this._Data.WildItemCommon, server_data.Constants.WildItemChance.Common],
            [this._Data.WildItemUncommon, server_data.Constants.WildItemChance.Uncommon],
            [this._Data.WildItemRare, server_data.Constants.WildItemChance.Rare],
        ]
            .filter(([k, _]) => k)
            .reduce((acc, [k, v]) => {
                acc[k] = (acc[k] ?? new PbsPokemonWildItem(k, 0)).addChance(v)
                return acc
            }, {})
        this.encounters = []
    }

    get icon() {
        return getPokemonIconImg(this._ID)
    }
}
