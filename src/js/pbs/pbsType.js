class PbsType {
    static chart = {} // This is setup as `chart[atk][def] = multiplier`
    static init(pbs_types) {
        pbs_types.forEach((x) => (this.chart[x._ID] = Object.fromEntries(pbs_types.map((x) => [x._ID, 1.0]))))
        pbs_types.filter((x) => x._Data.Resistances).forEach((x) => x._Data.Resistances.forEach((y) => (this.chart[y][x._ID] = 0.5)))
        pbs_types.filter((x) => x._Data.Immunities).forEach((x) => x._Data.Immunities.forEach((y) => (this.chart[y][x._ID] = 0)))
        pbs_types.filter((x) => x._Data.Weaknesses).forEach((x) => x._Data.Weaknesses.forEach((y) => (this.chart[y][x._ID] = 2)))
    }

    static get non_pseudo_list() {
        return Object.values(pbs_data.types).filter((x) => !x._Data.IsPseudoType)
    }

    constructor(k, v) {
        setDataClassBaseMembers(this, v.InternalName, v)
    }
}
