class PbsItem {
    constructor(k, v) {
        setPbsBaseMembers(this, k, v)
    }

    get item_icon() {
        return getItemIcon(this._ID)
    }
}
