class MapPage extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-map-page-template')
    }
}
customElements.define('party-map-page', MapPage)
