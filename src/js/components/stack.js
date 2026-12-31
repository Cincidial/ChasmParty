class Stack extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-stack-template')

        this.container = this.getElementById('container')
    }

    hort(list) {
        this.container.style.flexDirection = 'row'
        return this.vert(list)
    }

    vert(list) {
        this.container.replaceChildren(
            ...list.map((x) => {
                if (x instanceof HTMLElement) return x

                const div = document.createElement('div')
                div.innerHTML = x
                return div
            }),
        )
        return this
    }
}
customElements.define('party-stack', Stack)
