class PbsItem {
    constructor(k, v) {
        setDataClassBaseMembers(this, k, v)
        this.move = this._Data.Move ? pbs_data.moves[this._Data.Move] : undefined
        this._Data.Name = this.move?._Data?.Name ?? this._Data.Name
        this._Data.Description = this.move?._Data?.Description ?? this._Data.Description
    }

    get item_icon() {
        return getItemIcon(this._ID)
    }
}
