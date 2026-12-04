class TypeChartCell extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-type-chart-cell-template')

        this.div = this.getElementById('div')
    }

    setup(multiplier, td) {
        this.div.innerText = multiplier
        if (multiplier > 2) {
            this.div.title = 'Hyper Effective'
            td.style = 'background-color: #00c275;'
        } else if (multiplier > 1) {
            this.div.title = 'Super Effective'
            td.style = 'background-color: #04f07a; color: #38393b;'
        } else if (multiplier == 0) {
            this.div.title = 'Immune'
            td.style = 'background-color: #1b1919; color: #e8eadd'
        } else if (multiplier < 0.5) {
            this.div.title = 'Barely Effective'
            td.style = 'background-color: #fbb05f;'
        } else if (multiplier < 1) {
            this.div.title = 'Not Very Effective'
            td.style = 'background-color: #d77e63; color: #38393b;'
        } else if (multiplier == 1) {
            this.div.innerText = ''
        }

        return this
    }
}
customElements.define('party-type-chart-cell', TypeChartCell)
