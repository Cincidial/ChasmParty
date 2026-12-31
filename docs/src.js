class FilterFormAbilities extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-filter-form-abilities-template')

        this.is_primival_checkbox = this.getElementById('is_primival_checkbox')
        this.name_dropdown = this.getElementById('name_dropdown')
        this.desc_input = this.getElementById('desc_input')

        this.name_dropdown.populate(Object.values(pbs_data.abilities).map((x) => x._Data.Name))
    }

    set on_change(func) {
        this.is_primival_checkbox.onchange = func
        this.name_dropdown.onchange = func
        this.desc_input.oninput = func
    }

    getFilters() {
        const filters = []
        if (this.is_primival_checkbox.checked) {
            filters.push(FilterConfig.AbilityPrimevalFilter(true, () => (this.is_primival_checkbox.checked = false)))
        }

        if (this.name_dropdown.value) {
            filters.push(FilterConfig.AbilityNameFilter(this.name_dropdown.value, () => (this.name_dropdown.value = '')))
        }

        if (this.desc_input.value) {
            filters.push(FilterConfig.AbilityDescFilter(this.desc_input.value.trim(), () => (this.desc_input.value = '')))
        }

        return filters
    }
}
customElements.define('party-filter-form-abilities', FilterFormAbilities)

class FilterFormMoves extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-filter-form-moves-template')

        this.is_primival_checkbox = this.getElementById('is_primival_checkbox')
        this.name_dropdown = this.getElementById('name_dropdown')
        this.desc_input = this.getElementById('desc_input')

        this.name_dropdown.populate(Object.values(pbs_data.moves).map((x) => x._Data.Name))
    }

    set on_change(func) {
        this.is_primival_checkbox.onchange = func
        this.name_dropdown.onchange = func
        this.desc_input.oninput = func
    }

    getFilters() {
        const filters = []
        if (this.is_primival_checkbox.checked) {
            filters.push(FilterConfig.MovePrimevalFilter(true, () => (this.is_primival_checkbox.checked = false)))
        }

        if (this.name_dropdown.value) {
            filters.push(FilterConfig.MoveNameFilter(this.name_dropdown.value, () => (this.name_dropdown.value = '')))
        }

        if (this.desc_input.value) {
            filters.push(FilterConfig.MoveDescFilter(this.desc_input.value.trim(), () => (this.desc_input.value = '')))
        }

        return filters
    }
}
customElements.define('party-filter-form-moves', FilterFormMoves)

class Checkbox extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-checkbox-template')

        this.checkbox = this.getElementById('checkbox')
    }

    set onchange(func) {
        this.checkbox.onchange = func
    }

    get checked() {
        return this.checkbox.checked
    }

    set checked(value) {
        this.checkbox.checked = value
    }
}
customElements.define('party-checkbox', Checkbox)

class LoadingSplash extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-loading-splash-template')
    }
}
customElements.define('party-loading-splash', LoadingSplash)

class RadioGroup extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-radio-group-template')

        this.container = this.getElementById('container')
    }

    get checkedKey() {
        return this.container.children.filter((x) => x.checked)[0].value
    }

    setup(key_value_list, on_change_func) {
        this.container.replaceChildren(
            ...key_value_list.map(([k, v], i) => {
                const radio = document.createElement('input')
                radio.type = 'radio'
                radio.name = 'groupedRadios'
                radio.value = k
                radio.onchange = on_change_func
                radio.checked = i == 0

                const label = document.createElement('label')
                label.appendChild(document.createTextNode(v))
                label.appendChild(radio)

                return label
            }),
        )

        return this
    }
}
customElements.define('party-radio-group', RadioGroup)

class FilterFormPokemon extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-filter-form-pokemon-template')

        this.generation_select = this.getElementById('generation_select')
        this.generation_select.replaceChildren(
            ...['Any', ...pbs_data.generations].map((gen) => {
                var element = document.createElement('option')
                element.value = gen
                element.innerHTML = gen
                return element
            }),
        )

        this.evolution_select = this.getElementById('evolution_select')
        this.only_legendary_checkbox = this.getElementById('only_legendary_checkbox')
        this.hide_legendary_checkbox = this.getElementById('hide_legendary_checkbox')
        this.starter_only_checkbox = this.getElementById('starter_only_checkbox')
        this.search_dropdown = this.getElementById('search_dropdown')

        this.search_dropdown.populate(Object.values(pbs_data.pokemon).map((x) => x._Data.Name))
    }

    set on_change(func) {
        this.generation_select.onchange = func
        this.evolution_select.onchange = func
        this.only_legendary_checkbox.onchange = func
        this.hide_legendary_checkbox.onchange = func
        this.starter_only_checkbox.onchange = func
        this.search_dropdown.onchange = func
    }

    getFilters() {
        const filters = []
        if (this.generation_select.value != 'Any') {
            filters.push(FilterConfig.PokemonGenerationFilter(this.generation_select.value, () => (this.generation_select.value = 'Any')))
        }

        if (this.evolution_select.value != 'Any') {
            filters.push(FilterConfig.PokemonEvolutionFilter(this.evolution_select.value, () => (this.evolution_select.value = 'Any')))
        }

        if (this.only_legendary_checkbox.checked) {
            filters.push(FilterConfig.PokemonOnlyLegendsFilter(true, () => (this.only_legendary_checkbox.checked = false)))
        }

        if (this.hide_legendary_checkbox.checked) {
            filters.push(FilterConfig.PokemonHideLegendsFilter(true, () => (this.hide_legendary_checkbox.checked = false)))
        }

        if (this.starter_only_checkbox.checked) {
            filters.push(FilterConfig.PokemonStartersOnlyFilter(true, () => (this.starter_only_checkbox.checked = false)))
        }

        if (this.search_dropdown.value) {
            filters.push(FilterConfig.PokemonSearchFilter(this.search_dropdown.value, () => (this.search_dropdown.value = '')))
        }

        return filters
    }
}
customElements.define('party-filter-form-pokemon', FilterFormPokemon)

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

class FilterGroupDisplay extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-filter-group-display-template')

        this.header_div = this.getElementById('header_div')
        this.data_div = this.getElementById('data_div')
    }

    setup(group_name, filter_configs, remove_callback) {
        this.header_div.replaceChildren(group_name)
        this.data_div.replaceChildren(
            ...filter_configs.map((x) => {
                var text = x.value
                if (text === true) {
                    text = 'True'
                } else if (text === false) {
                    text = 'False'
                }

                return new Capsule().setup(text, x, remove_callback)
            }),
        )
    }
}
customElements.define('party-filter-group-display', FilterGroupDisplay)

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

class AtlasImg extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-atlas-img-template')
    }
}
customElements.define('party-atlas-img', AtlasImg)

function getAtlasSliceImgData(set_key, slice_id) {
    return sliced_atlas_data[`${set_key}${PersistedDataHandler.ATLAS_SLICE_DELIMITER}${slice_id}`]
}

function getAtlasImg(img_data, scale = new Vec2(1.0, 1.0), tooltip = '', hue = 0) {
    if (!img_data) return // TODO: Set this up to return the missing icon

    const element = new AtlasImg()
    const img = element.getElementById('img')

    img.width = Math.ceil(img_data.w * scale.x)
    img.height = Math.ceil(img_data.h * scale.y)
    img.title = tooltip

    element.style.width = `${img.width}px`
    element.style.height = `${img.height}px`

    const ctx = img.getContext('2d')
    ctx.scale(scale.x, scale.y)
    if (hue != 0) {
        ctx.filter = `hue-rotate(${hue}deg)`
    }
    ctx.drawImage(img_data.img, 0, 0)

    return element
}

function getTypeIcon(id, scale = 0.35) {
    return id ? getAtlasImg(getAtlasSliceImgData('Type', id), new Vec2(scale, scale), pbs_data.types[id]._Data.Name) : undefined
}

function getItemIcon(id, desired_size_vec2 = null) {
    const img_data = getAtlasSliceImgData('Item', pbs_data.items[id]._Data.SpriteID)
    const scale = desired_size_vec2 ? desired_size_vec2.divide(new Vec2(img_data.w, img_data.h)) : new Vec2(1.0, 1.0)

    return getAtlasImg(img_data, scale, pbs_data.items[id]._Data.Name)
}

function getCategoryIcon(id, scale = 1.0) {
    return getAtlasImg(getAtlasSliceImgData('MoveCategory', id), new Vec2(scale, scale), id)
}

function getPokemonIconImg(id) {
    return getAtlasImg(getAtlasSliceImgData('Icon', id), new Vec2(1.0, 1.0), pbs_data.pokemon[id]._Data.Name)
}

function getPokemonFrontImg(id, scale = 1.0) {
    return getAtlasImg(getAtlasSliceImgData('Front', id), new Vec2(scale, scale), pbs_data.pokemon[id]._Data.Name)
}

function getTileImgData(tilset_id, tile_id) {
    return getAtlasSliceImgData('Tileset', `${tilset_id}_${tile_id}`)
}

function getOverworldImgData(id, direction) {
    return getAtlasSliceImgData('Overworld', `${id}-${direction / 2 - 1}`)
}

function getEventImg(map, event, desired_size_vec2) {
    if (!event.Graphic) return undefined

    const img_data = event.Graphic.Sprite
        ? getOverworldImgData(event.Graphic.Sprite, event.Graphic.Direction)
        : getTileImgData(map._Data.TilesetId, event.Graphic.TileId)
    if (!img_data) return undefined

    const scale = desired_size_vec2.divide(new Vec2(img_data.w, img_data.h))
    return getAtlasImg(img_data, scale, '', event.Graphic.Hue)
}

function highlightImg(ctx, point, dimen) {
    const new_img_data = ctx.getImageData(point.x, point.y, dimen.x, dimen.y)
    for (let i = 0; i < new_img_data.data.length; i += 4 /*+4 for RGBA*/) {
        const r = new_img_data.data[i]
        const g = new_img_data.data[i + 1]
        const b = new_img_data.data[i + 2]

        new_img_data.data[i] = Math.min(Math.round(0.593 * r + 0.869 * g + 0.389 * b), 255)
        new_img_data.data[i + 1] = Math.min(Math.round(0.549 * r + 0.786 * g + 0.368 * b), 255)
        new_img_data.data[i + 2] = Math.min(Math.round(0.472 * r + 0.634 * g + 0.331 * b), 255)
    }
    ctx.putImageData(new_img_data, point.x, point.y)
}

function redShiftImg(ctx, point, dimen) {
    const new_img_data = ctx.getImageData(point.x, point.y, dimen.x, dimen.y)
    for (let i = 0; i < new_img_data.data.length; i += 4 /*+4 for RGBA*/) {
        const r = new_img_data.data[i]
        const g = new_img_data.data[i + 1]
        const b = new_img_data.data[i + 2]

        new_img_data.data[i] = 255
        new_img_data.data[i + 1] = 0
        new_img_data.data[i + 2] = 0
    }
    ctx.putImageData(new_img_data, point.x, point.y)
}

function invertImg(ctx, point, dimen) {
    const new_img_data = ctx.getImageData(point.x, point.y, dimen.x, dimen.y)
    for (let i = 0; i < new_img_data.data.length; i += 4 /*+4 for RGBA*/) {
        const r = new_img_data.data[i]
        const g = new_img_data.data[i + 1]
        const b = new_img_data.data[i + 2]

        new_img_data.data[i] = 255 - r
        new_img_data.data[i + 1] = 255 - g
        new_img_data.data[i + 2] = 255 - b
    }
    ctx.putImageData(new_img_data, point.x, point.y)
}

class TableColumn {
    constructor(header_element, width_percentage, element_func) {
        this.header_element = header_element // Note - Sortable non-text element are not supported because the header needs to be text when adding the asc/desc icon
        this.width_percentage = width_percentage
        this.sort_value_func = null
        this.element_func = element_func
        this.th = null
    }

    sameSortAsElement() {
        this.sort_value_func = this.element_func
        return this
    }

    setSortValueFunc(sort_value_func) {
        this.sort_value_func = sort_value_func
        return this
    }
}

class Table extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-table-template')

        this.table_scroll = this.getElementById('table_scroll')
        this.table_space = this.getElementById('table_space')
        this.table = this.getElementById('table')
        this.thead = this.getElementById('thead')
        this.tbody = this.getElementById('tbody')

        this.data = undefined
        this.table_column_list = []
        this.row_height = 0
        this.row_onclick_func = undefined
        this.sort_descending = false
        this.sort_col = null

        this.table_scroll.addEventListener('scroll', () => this.render())
        this.handle_resize = () => this.updateScrollContainerHeight()
    }

    connectedCallback() {
        this.updateScrollContainerHeight()
        window.addEventListener('resize', this.handle_resize)
    }

    disconnectedCallback() {
        window.removeEventListener('resize', this.handle_resize)
    }

    updateScrollContainerHeight() {
        const topPosition = this.table_scroll.getBoundingClientRect().top + this.row_height / 3
        this.table_scroll.style = `height: ${window.innerHeight - topPosition}px`

        this.render()
    }

    setup(table_column_list, row_height, row_onclick_func, width = null) {
        this.table_column_list = table_column_list
        this.row_height = row_height
        this.row_onclick_func = row_onclick_func
        this.sort_descending = false
        this.table.style.width = width ?? '95vw'
        this.table.style.maxWidth = this.table.style.width

        const header_row = this.thead.insertRow()
        header_row.replaceChildren(
            ...table_column_list.map((col) => {
                const th = document.createElement('th')
                th.replaceChildren(col.header_element)
                th.style.width = `${col.width_percentage}%`

                if (col.sort_value_func) {
                    if (!this.sort_col) {
                        this.sort_col = col
                        th.textContent = `↑ ${col.header_element}`
                    }

                    th.classList.add('sortable')
                    th.onclick = () => {
                        const old_col = this.sort_col
                        const new_col = col

                        if (this.sort_col == col) {
                            this.sort_descending = !this.sort_descending
                        } else {
                            this.sort_col = col
                            this.sort_descending = false
                        }

                        old_col.th.textContent = old_col.header_element
                        new_col.th.textContent = `${this.sort_descending ? '↓' : '↑'} ${col.header_element}`
                        this.updateData()
                    }
                }

                col.th = th
                return th
            }),
        )

        return this
    }

    setData(data) {
        this.data = data
        this.updateData()

        return this
    }

    updateData() {
        if (this.sort_col) {
            this.data = this.data.sort((a, b) => {
                const value_a = this.sort_col.sort_value_func(a) ?? ''
                const value_b = this.sort_col.sort_value_func(b) ?? ''

                return (value_a === value_b ? 0 : value_a > value_b ? 1 : -1) * (this.sort_descending ? -1 : 1)
            })
        }

        this.table_scroll.scrollTo({ top: 0, behavior: 'smooth' })
        this.render()
    }

    render() {
        const header_height = this.thead ? this.thead.getBoundingClientRect().height : 0
        const scroll_top = Math.max(0, this.table_scroll.scrollTop - header_height)
        const viewport_height = this.table_scroll.getBoundingClientRect().height - header_height

        const start = Math.max(Math.floor(scroll_top / this.row_height) - 1, 0)
        const end = Math.min(start + Math.ceil(viewport_height / this.row_height) + 1, this.data.length)

        if (this.data && this.row_height && this.table_space) {
            const spacing_height = `${this.data.length * this.row_height + header_height + 15}px`
            if (this.table_space.style.height != spacing_height) this.table_space.style.height = spacing_height
        }

        this.tbody.replaceChildren()
        const row_count = end - start + 1
        Array.from({ length: row_count }).forEach((_, i) => {
            const data_index = start + i
            if (data_index >= this.data.length) return

            const data = this.data[data_index]
            const tr = this.tbody.insertRow()

            tr.classList.add(data_index % 2 == 0 ? 'tr_even' : 'tr_odd')
            tr.style.height = `${this.row_height}px`
            tr.style.transform = `translateY(${start * this.row_height}px)`

            if (this.row_onclick_func) {
                tr.onclick = () => this.row_onclick_func(data)
                tr.setAttribute('has-onclick', '')
            }

            this.table_column_list.forEach((col) => {
                const cell = tr.insertCell()
                cell.replaceChildren(col.element_func(data, cell) ?? '')
            })
        })

        const remaining_height = Math.max(0, (this.data.length - row_count) * this.row_height)
        if (remaining_height > 0) {
            const filler = this.tbody.insertRow()
            filler.style.height = `${remaining_height}px`
        }
    }
}
customElements.define('party-table', Table)

class FilterOption extends HTMLElement {
    static get observedAttributes() {
        return ['key']
    }

    constructor() {
        super()
        setupElement(this, 'party-filter-option-template')

        this.header = this.getElementById('header')
    }

    set active(value) {
        if (value === true) {
            this.setAttribute('active', '')
        } else {
            this.removeAttribute('active')
        }
    }

    attributeChangedCallback(name, _, new_value) {
        if (name === 'key') {
            this.key = new_value
        }
    }
}
customElements.define('party-filter-option', FilterOption)

class Dropdown extends HTMLElement {
    static get observedAttributes() {
        return ['placeholder']
    }

    constructor() {
        super()
        setupElement(this, 'party-dropdown-template')

        this.datalist = this.getElementById('data')
        this.list = this.getElementById('list')
    }

    get value() {
        return this.list.value.trim()
    }

    set value(value) {
        this.list.value = value
    }

    set onchange(func) {
        this.list.addEventListener('input', (e) => func())
    }

    attributeChangedCallback(name, _, new_value) {
        if (name === 'placeholder') {
            this.list.setAttribute('placeholder', new_value || '')
        }
    }

    populate(options) {
        this.datalist.replaceChildren(
            ...options.map((option) => {
                var element = document.createElement('option')
                element.value = option
                return element
            }),
        )
    }
}
customElements.define('party-drop-down', Dropdown)

class Capsule extends HTMLElement {
    static get observedAttributes() {
        return ['removable']
    }

    constructor() {
        super()
        setupElement(this, 'party-capsule-template')

        this.text_span = this.getElementById('text_span')
    }

    setup(display_value, data, on_remove_callback = null) {
        var text = display_value
        if (text instanceof TextWithTooltip) {
            text = display_value.text
            this.text_span.title = display_value.tooltip
        }

        this.text_span.innerHTML = text
        this.data = data

        if (on_remove_callback !== null) {
            this.setAttribute('removable', '')
            this.onclick = () => on_remove_callback(this.data)
        }

        return this
    }
}
customElements.define('party-capsule', Capsule)

class TextWithTooltip {
    constructor(text, tooltip) {
        this.text = text
        this.tooltip = tooltip
    }
}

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

class PbsTribe {
    constructor(k, v) {
        setDataClassBaseMembers(this, k, v)
    }

    get capsule_element() {
        return new Capsule().setup(new TextWithTooltip(this._Data.Name, this._Data.Description), this)
    }
}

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

class PbsAbility {
    constructor(k, v) {
        setDataClassBaseMembers(this, k, v)
    }

    get capsule_element() {
        return new Capsule().setup(new TextWithTooltip(this._Data.Name, this._Data.Description), this)
    }
}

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

class PbsMove {
    constructor(k, v) {
        setDataClassBaseMembers(this, k, v)

        this.type = pbs_data.types[this._Data.Type]
        this.display_flags = this._Data.Flags?.filter((x) => !local_data.ignored_move_flags.includes(x))?.join(', ') ?? ''
    }

    get category_icon() {
        return getCategoryIcon(this._Data.Category)
    }
}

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

class PersistedDataHandler {
    static ATLAS_SLICES_TABLE_KEY = 'AtlasSlices'
    static DATA_VERSION_KEY = 'DataVersion'

    static ATLAS_SLICE_DELIMITER = '_'

    static getDbConnection() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('ChasmPartyDB')
            request.onupgradeneeded = (event) => {
                const db = event.target.result
                if (!db.objectStoreNames.contains(this.ATLAS_SLICES_TABLE_KEY)) {
                    db.createObjectStore(this.ATLAS_SLICES_TABLE_KEY)
                }
            }

            request.onsuccess = () => resolve(request.result)
            request.onerror = () => reject(request.error)
        })
    }

    static async sliceAndStoreAtlas(data_version, atlas_meta_data) {
        const response = await fetch(atlas_meta_data.Artifact)
        const blob = await response.blob()
        const atlas_bitmap = await createImageBitmap(blob)

        const canvas = new OffscreenCanvas(atlas_bitmap.width, atlas_bitmap.height)
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        ctx.drawImage(atlas_bitmap, 0, 0)

        const slices = {}
        Object.entries(atlas_meta_data).forEach(([k1, v1]) => {
            if (k1 != 'Artifact') {
                Object.entries(v1).forEach(([k2, v2]) => {
                    const img_data = ctx.getImageData(v2.x, v2.y, v2.w, v2.h)
                    const img_bytes = new Uint8ClampedArray(img_data.data)

                    slices[`${k1}${PersistedDataHandler.ATLAS_SLICE_DELIMITER}${k2}`] = {
                        w: v2.w,
                        h: v2.h,
                        img_bytes: img_bytes,
                    }
                })
            }
        })

        // Free resources as soon as possible
        canvas.width = 0
        canvas.height = 0
        atlas_bitmap.close()

        const db = await this.getDbConnection()
        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.ATLAS_SLICES_TABLE_KEY, 'readwrite')
            const store = tx.objectStore(this.ATLAS_SLICES_TABLE_KEY)

            tx.oncomplete = () => resolve()
            tx.onerror = () => reject(tx.error)
            tx.onabort = () => reject(tx.error || new Error('Sprite Bitmap Save Transaction Aborted'))

            store.clear()
            store.put(data_version, this.DATA_VERSION_KEY)
            Object.entries(slices).forEach(([k, v]) => store.put(v, k))
        })
    }

    static async loadAllSlicedBitmaps(data_version, batch_size = 500) {
        const db = await this.getDbConnection()
        const slices = await new Promise((resolve, reject) => {
            const tx = db.transaction(this.ATLAS_SLICES_TABLE_KEY, 'readonly')
            tx.onerror = () => reject(tx.error)

            const store = tx.objectStore(this.ATLAS_SLICES_TABLE_KEY)
            const keys_req = store.getAllKeys()
            const values_req = store.getAll()

            tx.oncomplete = () => {
                const keys = keys_req.result
                const values = values_req.result

                const slices = []
                for (let i = 0; i < keys.length; i++) {
                    if (keys[i] == this.DATA_VERSION_KEY) {
                        if (values[i] != data_version) {
                            resolve({})
                            return
                        }

                        continue
                    }

                    slices.push([keys[i], values[i]])
                }

                resolve(slices)
            }
        })

        const result = {}
        for (let i = 0; i < slices.length; i += batch_size) {
            const batch = slices.slice(i, i + batch_size)
            await Promise.all(
                batch.map(async ([k, v]) => {
                    result[k] = {
                        w: v.w,
                        h: v.h,
                        img: await createImageBitmap(new ImageData(v.img_bytes, v.w, v.h)),
                    }
                }),
            )
        }

        return result
    }

    static async clearSpriteBitmaps() {
        const db = await this.getDbConnection()
        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.ATLAS_SLICES_TABLE_KEY, 'readwrite')
            const store = tx.objectStore(this.ATLAS_SLICES_TABLE_KEY)

            tx.oncomplete = () => resolve()
            tx.onerror = () => reject(tx.error)
            tx.onabort = () => reject(tx.error || new Error('Sprite Bitmap Save Transaction Aborted'))

            store.clear()
        })
    }
}

class FilterConfig {
    constructor(id, value, in_prog_reset_func, filter_func) {
        this.id = id
        this.value = value
        this.in_progress = in_prog_reset_func ? true : false
        this.in_prog_reset_func = in_prog_reset_func
        this.filter_func = filter_func // Filter funcs always indicate the value passes the filter (return true)
    }

    static {
        // Only get filter funcs, doesn't matter what value is passed as we won't be calling them here
        this.static_filter_functions_lookup = Object.fromEntries(
            Object.getOwnPropertyNames(FilterConfig)
                .filter((prop) => typeof FilterConfig[prop] === 'function' && FilterConfig[prop](0)?.id)
                .map((prop) => [FilterConfig[prop](0).id, FilterConfig[prop]]),
        )
    }

    static allToUrlQuery(filters) {}

    static fromUrlQuery(query) {}

    static PokemonGenerationFilter(value, in_prog_reset_func = null) {
        return new FilterConfig('Generation', value, in_prog_reset_func, (d, fv) => {
            switch (d.constructor) {
                case PbsPokemon:
                    return fv.includes(`${d._Data.Generation ?? -1}`)
            }

            return false
        })
    }

    static PokemonEvolutionFilter(value, in_prog_reset_func = null) {
        return new FilterConfig('Evolution', value, in_prog_reset_func, (d, fv) => {
            switch (d.constructor) {
                case PbsPokemon:
                    if (fv.includes('First') && d.is_first_stage) return true
                    if (fv.includes('Final') && d.is_final_stage) return true
                    if (fv.includes('Single') && d.has_no_evo_line) return true
                    break
            }

            return false
        })
    }

    static PokemonOnlyLegendsFilter(value, in_prog_reset_func = null) {
        return new FilterConfig('Only Legends', value, in_prog_reset_func, (d, fv) => {
            switch (d.constructor) {
                case PbsPokemon:
                    return fv.includes(true) && d.is_legend
            }

            return false
        })
    }

    static PokemonHideLegendsFilter(value, in_prog_reset_func = null) {
        return new FilterConfig('Hide Legends', value, in_prog_reset_func, (d, fv) => {
            switch (d.constructor) {
                case PbsPokemon:
                    return fv.includes(true) && !d.is_legend
            }

            return false
        })
    }

    static PokemonStartersOnlyFilter(value, in_prog_reset_func = null) {
        return new FilterConfig('Starters Only', value, in_prog_reset_func, (d, fv) => {
            switch (d.constructor) {
                case PbsPokemon:
                    return fv.includes(true) && d.is_starter
            }

            return false
        })
    }

    static PokemonSearchFilter(value, in_prog_reset_func = null) {
        return new FilterConfig('Pokemon Search', value, in_prog_reset_func, (d, fv) => {
            switch (d.constructor) {
                case PbsPokemon:
                    return fv.some((x) => d._Data.Name.toLowerCase().includes(x.toLowerCase()))
            }

            return false
        })
    }

    static AbilityPrimevalFilter(value, in_prog_reset_func = null) {
        return new FilterConfig('Primeval Ability', value, in_prog_reset_func, (d, fv) => {
            switch (d.constructor) {
                case PbsAbility:
                    return fv.includes(true) && d._Data.IsPrimeval
            }

            return false
        })
    }

    static AbilityNameFilter(value, in_prog_reset_func = null) {
        return new FilterConfig('Ability Name', value, in_prog_reset_func, (d, fv) => {
            switch (d.constructor) {
                case PbsPokemon:
                    const ability_names = d.abilities.map((a) => a._Data.Name.toLowerCase())
                    return fv.some((x) => ability_names.some((a) => a.includes(x.toLowerCase())))
                case PbsAbility:
                    return fv.some((x) => d._Data.Name.toLowerCase().includes(x.toLowerCase()))
            }

            return false
        })
    }

    static AbilityDescFilter(value, in_prog_reset_func = null) {
        return new FilterConfig('Ability Description', value, in_prog_reset_func, (d, fv) => {
            switch (d.constructor) {
                case PbsPokemon:
                    const ability_descs = d.abilities.map((a) => a._Data.Description.toLowerCase())
                    return fv.some((x) => ability_descs.some((a) => a.includes(x.toLowerCase())))
                case PbsAbility:
                    return fv.some((x) => d._Data.Description.toLowerCase().includes(x.toLowerCase()))
            }

            return false
        })
    }

    static MovePrimevalFilter(value, in_prog_reset_func = null) {
        return new FilterConfig('Primeval Move', value, in_prog_reset_func, (d, fv) => {
            switch (d.constructor) {
                case PbsMove:
                    return fv.includes(true) && d._Data.IsPrimeval
            }

            return false
        })
    }

    static MoveNameFilter(value, in_prog_reset_func = null) {
        return new FilterConfig('Move Name', value, in_prog_reset_func, (d, fv) => {
            switch (d.constructor) {
                case PbsPokemon:
                    const names = d.all_moves.map((x) => x._Data.Name.toLowerCase())
                    return fv.some((x) => names.some((y) => y.includes(x.toLowerCase())))
                case PbsMove:
                    return fv.some((x) => d._Data.Name.toLowerCase().includes(x.toLowerCase()))
            }

            return false
        })
    }

    static MoveDescFilter(value, in_prog_reset_func = null) {
        return new FilterConfig('Move Description', value, in_prog_reset_func, (d, fv) => {
            switch (d.constructor) {
                case PbsPokemon:
                    const names = d.all_moves.map((x) => x._Data.Description.toLowerCase())
                    return fv.some((x) => names.some((y) => y.includes(x.toLowerCase())))
                case PbsMove:
                    return fv.some((x) => d._Data.Description.toLowerCase().includes(x.toLowerCase()))
            }

            return false
        })
    }
}

function setupElement(element, templateId) {
    const template = document.getElementById(templateId).content
    const node = document.importNode(template, true)

    const shadow_link = document.createElement('link')
    shadow_link.rel = 'stylesheet'
    shadow_link.type = 'text/css'
    shadow_link.href = 'style.css'

    element.root = element.attachShadow({ mode: 'open' })
    element.root.appendChild(shadow_link)
    element.root.appendChild(node)

    element.getElementById = (id) => element.root.getElementById(id)
}

class RxMapEventTableData {
    constructor(display_type, pos_ids, info_element) {
        this.display_type = display_type
        this.pos_ids = pos_ids
        this.info_element = info_element
    }
}

class RxMap {
    constructor(k, v) {
        setDataClassBaseMembers(this, k, v)
        this.encounters = [] // This is populated as the PBSEncouters are processed
        this.event_position_map = Object.fromEntries(this._Data.Events.map((e) => [this.getPositionalId(new Vec2(e.X, e.Y)), e])) // Lookup for events via {x,y} as an ID
        this.event_table_data = []
        this.items = this._Data.Events.filter((e) => e.Known?.Type == 'Item')
        this.trades = this._Data.Events.filter((e) => e.Known?.Type == 'PokemonTrade')
        this.pokemon = this._Data.Events.filter((e) => e.Known?.Type == 'Pokemon')
        this.exp = this._Data.Events.filter((e) => e.Known?.Type == 'Exp')
        this.rocks = this._Data.Events.filter((e) => e.Known?.Type == 'DynamiteRock')
        this.doubles = this._Data.Events.filter((e) => e.Known?.Type == 'Doubles')
        this.singles = this._Data.Events.filter((e) => e.Known?.Type == 'Singles')
        this.transitions = this._Data.Events.filter((e) => e.Known?.Type == 'MapChange')
        this.avatars = this._Data.Events.filter((e) => e.Known?.Type == 'Avatar')
        this.tutors = this._Data.Events.filter((e) => e.Known?.Type == 'Tutor')
        this.shops = this._Data.Events.filter((e) => e.Known?.Type == 'Shop')
    }

    postProcessing() {
        const table_img_size_vec2 = new Vec2(32, 32)

        this.min_level_cap = Math.min(...this.encounters.map((x) => x.min_level_cap))
        for (let row = 0; row < this._Data.Height; row++) {
            for (let col = 0; col < this._Data.Width; col++) {
                const huffman_key = this._Data.Tiles[row][col]
                const terrain_tag = server_data.RxData.TileStackTerrainTags[this._Data.TilesetId][huffman_key]
                const terrain_name = server_data.Constants.EncounterTileTerrainMap[terrain_tag]

                if (terrain_name && this.encounters.includes((x) => x.zone == terrain_name)) {
                    const pos_id = this.getPositionalId(new Vec2(col, row))
                    this.event_position_map[pos_id] ??= {
                        X: col,
                        Y: row,
                        Name: 'ZoneEncounter',
                        Pages: [],
                        Known: { Type: 'ZoneEncounter', Zone: terrain_name },
                    }
                }
            }
        }

        this.event_table_data.push(
            ...this.items.flatMap((x) =>
                x.Known.Keys.map(
                    (y) =>
                        new RxMapEventTableData(
                            'Item',
                            [this.getPositionalIdFromEvent(x)],
                            new Stack().hort([
                                `Get [${x.Known.Count}] ${pbs_data.items[y]._Data.Name}`,
                                getItemIcon(y, table_img_size_vec2),
                                'from',
                                getEventImg(this, x, table_img_size_vec2),
                            ]),
                        ),
                ),
            ),
        )
        this.event_table_data.push(
            ...arrayUnique(
                this.transitions.map(
                    (x) =>
                        new RxMapEventTableData(
                            'Location',
                            [this.getPositionalIdFromEvent(x)],
                            `Travel to: ${rx_data.maps[x.Known.DestId]._Data.Name}`,
                        ),
                ),
                (x) => x.info_element,
            ),
        )
        if (this.rocks.length > 0) {
            this.event_table_data.push(
                new RxMapEventTableData(
                    'Dynamite Rock',
                    this.rocks.map((x) => this.getPositionalIdFromEvent(x)),
                    new Stack().hort([`There are a total of [${this.rocks.length}]`, getEventImg(this, this.rocks[0], table_img_size_vec2)]),
                ),
            )
        }
        if (this.exp.length > 0) {
            this.event_table_data.push(
                new RxMapEventTableData(
                    'Exp Rock',
                    this.exp.map((x) => this.getPositionalIdFromEvent(x)),
                    new Stack().hort([`There are a total of [${this.exp.length}]`, getEventImg(this, this.exp[0], table_img_size_vec2)]),
                ),
            )
        }
    }

    getPositionalId(vec2) {
        return vec2.x + vec2.y * this._Data.Width
    }

    getPositionalIdFromEvent(event) {
        return this.getPositionalId(new Vec2(event.X, event.Y))
    }

    getPositionFromId(id) {
        return new Vec2(Math.trunc(id % this._Data.Width), Math.trunc(id / this._Data.Width))
    }
}

class MapPage extends HTMLElement {
    MAP_KEY_SCROLL_SPEED = 35

    constructor() {
        super()
        setupElement(this, 'party-map-page-template')

        this.title_h1 = this.getElementById('title_h1')
        this.map_scroll = this.getElementById('map_scroll')
        this.map_canvas = this.getElementById('map_canvas')
        this.map_data_container = this.getElementById('map_data_container')

        this.map_scroll.addEventListener('pointerdown', (e) => this.canvasScrollPointerDown(e))
        this.map_scroll.addEventListener('pointermove', (e) => this.canvasScrollPointerMove(e))
        this.map_scroll.addEventListener('pointerup', (e) => this.stopDrag(e))
        this.map_scroll.addEventListener('pointercancel', (e) => this.stopDrag(e))
        this.map_canvas.addEventListener('pointermove', (e) => this.canvasPointerMoveHandler(e))

        this.tw = Object.entries(server_data.Atlas.SpriteAtlas.Tileset)[0][1].w
        this.th = Object.entries(server_data.Atlas.SpriteAtlas.Tileset)[0][1].h
        this.dimen = new Vec2(this.tw, this.th)
        this.current_cursor_img_data = null
        this.current_cursor_vec2 = new Vec2(-1, -1)

        this.is_dragging = false
        this.scroll_velocity = new Vec2(0, 0)

        this.map_data_table = new Table().setup(
            [new TableColumn('Type', 15, (x) => x.display_type).sameSortAsElement(), new TableColumn('Info', 85, (x) => x.info_element)],
            50,
            () => {},
            '50vw',
        )
    }

    connectedCallback() {
        document.addEventListener('keydown', this.canvasKeyDownHandler)
        document.addEventListener('keyup', this.canvasKeyUpHandler)
    }

    disconnectedCallback() {
        document.removeEventListener('keydown', this.canvasKeyDownHandler)
        document.removeEventListener('keyup', this.canvasKeyUpHandler)
    }

    setup(rx_map) {
        const ctx = this.map_canvas.getContext('2d')
        this.rx_map = rx_map
        this.title_h1.textContent = rx_map._Data.Name
        this.map_canvas.width = rx_map._Data.Width * this.tw
        this.map_canvas.height = rx_map._Data.Height * this.th

        // Draw the tiles first
        for (let row = 0; row < rx_map._Data.Height; row++) {
            for (let col = 0; col < rx_map._Data.Width; col++) {
                const px = col * this.tw
                const py = row * this.th
                const ppoint = new Vec2(px, py)
                const huffman_key = rx_map._Data.Tiles[row][col]
                const event = rx_map.event_position_map[rx_map.getPositionalId(new Vec2(col, row))]

                server_data.RxData.Huffman[huffman_key]
                    .split(',')
                    .map((x) => getTileImgData(rx_map._Data.TilesetId, x))
                    .filter((x) => x)
                    .forEach((x) => ctx.drawImage(x.img, px, py, this.tw, this.th))

                if (event && !event.Known) {
                    if (event.Unknown.length > 0) redShiftImg(ctx, ppoint, this.dimen)
                    else invertImg(ctx, ppoint, this.dimen)
                }
            }
        }

        // Next draw event graphics so they don't get drawn over by tiles
        for (let row = 0; row < rx_map._Data.Height; row++) {
            for (let col = 0; col < rx_map._Data.Width; col++) {
                const px = col * this.tw
                const py = row * this.th
                const event = rx_map.event_position_map[rx_map.getPositionalId(new Vec2(col, row))]
                const graphic = event?.Graphic ?? event?.Pages[0]?.Graphic

                if (graphic) {
                    const event_img_data =
                        graphic.TileId != 0
                            ? getTileImgData(rx_map._Data.TilesetId, graphic.TileId)
                            : graphic.Sprite != ''
                              ? getOverworldImgData(graphic.Sprite, graphic.Direction)
                              : null
                    if (event_img_data) {
                        const draw_x_offset = event_img_data.w > this.tw ? -this.tw / 2 : 0
                        const draw_y_offset = event_img_data.h > this.th ? -this.th : 0

                        ctx.save()
                        if (graphic.Hue != 0) {
                            ctx.filter = `hue-rotate(${graphic.Hue}deg)`
                        }

                        ctx.drawImage(event_img_data.img, px + draw_x_offset, py + draw_y_offset, event_img_data.w, event_img_data.h)
                        ctx.restore()
                    }
                }
            }
        }

        this.updateMapDataDisplay()
        return this
    }

    updateMapDataDisplay(filter_event = null) {
        const pos_id = filter_event?.Known && filter_event.Known.Type != 'Graphic' ? this.rx_map.getPositionalIdFromEvent(filter_event) : undefined
        this.map_data_container.replaceChildren(
            this.map_data_table.setData(this.rx_map.event_table_data.filter((x) => !pos_id || x.pos_ids.includes(pos_id))),
        )
    }

    canvasScrollPointerDown(e) {
        if (e.button !== 0) return

        this.is_dragging = true
        this.map_scroll.setPointerCapture(e.pointerId)
        this.map_scroll.style.cursor = 'grabbing'
    }

    canvasScrollPointerMove(e) {
        if (!this.is_dragging) return

        this.map_scroll.scrollLeft -= e.movementX
        this.map_scroll.scrollTop -= e.movementY
    }

    stopDrag(e) {
        if (!this.is_dragging) return
        this.is_dragging = false

        this.map_scroll.releasePointerCapture(e.pointerId)
        this.map_scroll.style.cursor = 'grab'
    }

    canvasPointerMoveHandler(e) {
        const ctx = this.map_canvas.getContext('2d')
        const point = new Vec2(e.offsetX - (e.offsetX % this.tw), e.offsetY - (e.offsetY % this.th))

        if (!this.current_cursor_vec2.equal(point)) {
            if (this.current_cursor_img_data != null) {
                ctx.putImageData(this.current_cursor_img_data, this.current_cursor_vec2.x, this.current_cursor_vec2.y)
            }

            const prev_event = this.rx_map.event_position_map[this.rx_map.getPositionalId(this.current_cursor_vec2.divide(this.dimen))]
            this.current_cursor_img_data = ctx.getImageData(point.x, point.y, this.tw, this.th)
            this.current_cursor_vec2 = point
            invertImg(ctx, point, this.dimen)

            const event = this.rx_map.event_position_map[this.rx_map.getPositionalId(point.divide(this.dimen))]
            console.log(event)
            if ((event?.Known && event.Known.Type != 'Graphic') || (prev_event?.Known && prev_event.Known.Type != 'Graphic')) {
                this.updateMapDataDisplay(event)
            }
        }
    }

    canvasKeyDownHandler = (e) => {
        if (!e.repeat) {
            if (e.code === 'KeyW' || e.code === 'ArrowUp') {
                this.scroll_velocity = this.scroll_velocity.add(new Vec2(0, -this.MAP_KEY_SCROLL_SPEED))
            } else if (e.code === 'KeyS' || e.code === 'ArrowDown') {
                this.scroll_velocity = this.scroll_velocity.add(new Vec2(0, this.MAP_KEY_SCROLL_SPEED))
            } else if (e.code === 'KeyA' || e.code === 'ArrowLeft') {
                this.scroll_velocity = this.scroll_velocity.add(new Vec2(-this.MAP_KEY_SCROLL_SPEED, 0))
            } else if (e.code === 'KeyD' || e.code === 'ArrowRight') {
                this.scroll_velocity = this.scroll_velocity.add(new Vec2(this.MAP_KEY_SCROLL_SPEED, 0))
            }
        }

        this.map_scroll.scrollLeft += this.scroll_velocity.x
        this.map_scroll.scrollTop += this.scroll_velocity.y
    }

    canvasKeyUpHandler = (e) => {
        if (e.code === 'KeyW' || e.code === 'ArrowUp') {
            this.scroll_velocity = this.scroll_velocity.add(new Vec2(0, this.MAP_KEY_SCROLL_SPEED))
        } else if (e.code === 'KeyS' || e.code === 'ArrowDown') {
            this.scroll_velocity = this.scroll_velocity.add(new Vec2(0, -this.MAP_KEY_SCROLL_SPEED))
        } else if (e.code === 'KeyA' || e.code === 'ArrowLeft') {
            this.scroll_velocity = this.scroll_velocity.add(new Vec2(this.MAP_KEY_SCROLL_SPEED, 0))
        } else if (e.code === 'KeyD' || e.code === 'ArrowRight') {
            this.scroll_velocity = this.scroll_velocity.add(new Vec2(-this.MAP_KEY_SCROLL_SPEED, 0))
        }
    }
}
customElements.define('party-map-page', MapPage)

// This is the data for one of the filter cards
class FilterFormCard {
    constructor(dex_page, id, new_form_func) {
        this.id = id
        this.new_form_func = new_form_func
        this.in_progress_form = null

        dex_page.getElementById(this.id).onclick = (_) => dex_page.setFilterForm(this)
    }
}

// This is data for how to sort the target list
class SortOption {
    constructor(key, value, get_sort_value_func) {
        this.key = key
        this.value = value
        this.get_sort_value_func = get_sort_value_func
    }
}

// This is the target set of data that the filter will be used on
class TargetData {
    constructor(dex_page, option_id, table, data) {
        this.option_id = option_id
        this.option_element = dex_page.getElementById(this.option_id)
        this.table = table
        this.data = data

        this.option_element.onclick = () => {
            dex_page.current_target_data.option_element.active = false
            dex_page.current_target_data = this
            this.option_element.active = true

            dex_page.updateDisplay()
        }
    }

    onclick() {
        this.option_element.onclick()
    }
}

class DexPage extends HTMLElement {
    constructor() {
        super()
        setupElement(this, 'party-dex-page-template')

        this.add_filter_button = this.getElementById('add_filter_button')
        this.filter_form = this.getElementById('filter_form')
        this.applied_filters_list = this.getElementById('applied_filters_list')
        this.filtered_data_container = this.getElementById('filtered_data_container')

        this.add_filter_button.onclick = () => this.addCurrentFilter()

        this.filter_form_cards = [
            new FilterFormCard(this, 'filter_option_pokemon', () => new FilterFormPokemon()),
            new FilterFormCard(this, 'filter_option_ability', () => new FilterFormAbilities()),
            new FilterFormCard(this, 'filter_option_move', () => new FilterFormMoves()),
        ]
        this.target_data_list = [
            new TargetData(
                this,
                'filter_show_pokemon',
                new Table().setup(
                    [
                        new TableColumn('Dex #', 13, (x) => new Stack().vert([x.dex_num, x._Data.Name])).setSortValueFunc((x) => x.dex_num),
                        new TableColumn('', 10, (x) => x.icon),
                        new TableColumn('Type 1', 7, (x) => getTypeIcon(x.type1._ID)).setSortValueFunc((x) => x.type1._ID),
                        new TableColumn('Type 2', 7, (x) => getTypeIcon(x.type2?._ID)).setSortValueFunc((x) => x.type2?._ID ?? '_'),
                        new TableColumn('Abilities', 15, (x) => new Stack().vert(x.abilities.map((y) => y.capsule_element))),
                        new TableColumn('Tribes', 15, (x) => new Stack().vert(x.tribes.map((x) => x.capsule_element))),
                        new TableColumn('HP', 9, (x) => x._Data.BaseStats.HP).sameSortAsElement(),
                        new TableColumn('Atk', 9, (x) => x._Data.BaseStats.Atk).sameSortAsElement(),
                        new TableColumn('Def', 9, (x) => x._Data.BaseStats.Def).sameSortAsElement(),
                        new TableColumn('SpAtk', 9, (x) => x._Data.BaseStats.SpAtk).sameSortAsElement(),
                        new TableColumn('SpDef', 9, (x) => x._Data.BaseStats.SpDef).sameSortAsElement(),
                        new TableColumn('Speed', 9, (x) => x._Data.BaseStats.Spe).sameSortAsElement(),
                        new TableColumn('BST', 9, (x) => x.bst).sameSortAsElement(),
                    ],
                    100,
                ),
                Object.values(pbs_data.pokemon),
            ),
            new TargetData(
                this,
                'filter_show_abilities',
                new Table().setup(
                    [
                        new TableColumn('Name', 15, (x) => x._Data.Name).sameSortAsElement(),
                        new TableColumn('Description', 75, (x) => x._Data.Description),
                        new TableColumn('Is Primeval', 10, (x) => boolCheckDisplay(x._Data.IsPrimeval)).sameSortAsElement(),
                    ],
                    100,
                    (x) => this.addFilter(FilterConfig.AbilityNameFilter(x._Data.Name), this.target_data_list[0]),
                ),
                Object.values(pbs_data.abilities),
            ),
            new TargetData(
                this,
                'filter_show_tribes',
                new Table().setup(
                    [
                        new TableColumn('Name', 15, (x) => x._Data.Name).sameSortAsElement(),
                        new TableColumn('Description', 85, (x) => x._Data.Description),
                    ],
                    100,
                ),
                Object.values(pbs_data.tribes),
            ),
            new TargetData(
                this,
                'filter_show_moves',
                new Table().setup(
                    [
                        new TableColumn('Name', 10, (x) => x._Data.Name).sameSortAsElement(),
                        new TableColumn('Type', 5, (x) => getTypeIcon(x.type._ID)).setSortValueFunc((x) => x._Data.Type),
                        new TableColumn('Category', 5, (x) => x.category_icon).setSortValueFunc((x) => x._Data.Category),
                        new TableColumn('Pow', 5, (x) => x._Data.Power).sameSortAsElement(),
                        new TableColumn('Acc', 5, (x) => (x._Data.Accuracy ? x._Data.Accuracy : '')).sameSortAsElement(),
                        new TableColumn('PP', 3, (x) => x._Data.TotalPP).sameSortAsElement(),
                        new TableColumn('Prio', 5, (x) => x._Data.Priority).sameSortAsElement(),
                        new TableColumn('Flags', 10, (x) => x.display_flags).sameSortAsElement(),
                        new TableColumn('%', 5, (x) => ((x._Data.EffectChance ?? 100) == 100 ? '' : x._Data.EffectChance)).sameSortAsElement(),
                        new TableColumn('Primeval', 7, (x) => boolCheckDisplay(x._Data.IsPrimeval)).sameSortAsElement(),
                        new TableColumn('Description', 40, (x) => x._Data.Description),
                    ],
                    100,
                    (x) => this.addFilter(FilterConfig.MoveNameFilter(x._Data.Name), this.target_data_list[0]),
                ),
                Object.values(pbs_data.moves),
            ),
            new TargetData(
                this,
                'filter_show_items',
                new Table().setup(
                    [
                        new TableColumn('Name', 10, (x) => x._Data.Name).sameSortAsElement(),
                        new TableColumn('', 5, (x) => x.item_icon),
                        new TableColumn('Held', 5, (x) => boolCheckDisplay(x._Data.IsHeld)).sameSortAsElement(),
                        new TableColumn('Clothing', 7, (x) => boolCheckDisplay(x._Data.IsClothing)).sameSortAsElement(),
                        new TableColumn('Herb', 5, (x) => boolCheckDisplay(x._Data.IsHerb)).sameSortAsElement(),
                        new TableColumn('Berry', 5, (x) => boolCheckDisplay(x._Data.IsBerry)).sameSortAsElement(),
                        new TableColumn('Gem', 5, (x) => boolCheckDisplay(x._Data.IsGem)).sameSortAsElement(),
                        new TableColumn('TM', 5, (x) => boolCheckDisplay(x._Data.IsTM)).sameSortAsElement(),
                        new TableColumn('Price', 5, (x) => (x._Data.Price == 0 ? '' : x._Data.Price)).sameSortAsElement(),
                        new TableColumn('Description', 48, (x) => x._Data.Description),
                    ],
                    100,
                ),
                Object.values(pbs_data.items),
            ),
            new TargetData(
                this,
                'filter_show_types',
                new Table().setup(
                    [
                        new TableColumn(new Stack().vert(['Def →', 'Atk ↓']), 5, (x) => getTypeIcon(x._ID, 0.25)),
                        ...PbsType.non_pseudo_list.map(
                            (def) =>
                                new TableColumn(getTypeIcon(def._ID, 0.25), 5, (atk, td) =>
                                    new TypeChartCell().setup(PbsType.chart[atk._ID][def._ID], td),
                                ),
                        ),
                    ],
                    Object.entries(server_data.Atlas.SpriteAtlas.Type)[0][1].h * 0.25 + 5,
                    () => {},
                ),
                Object.values(PbsType.non_pseudo_list),
            ),
            new TargetData(
                this,
                'filter_show_maps',
                new Table().setup(
                    [
                        new TableColumn('Min Level Cap', 10, (x) => x.min_level_cap).sameSortAsElement(),
                        new TableColumn('Name', 90, (x) => x._Data.Name).sameSortAsElement(),
                        new TableColumn('Dev Order', 10, (x) => x._Data.ListOrder).sameSortAsElement(),
                    ],
                    50,
                    (x) => pushPage(new MapPage().setup(x)),
                ),
                Object.values(rx_data.maps).sort((a, b) => a._Data.ListOrder > b._Data.ListOrder),
            ),
            new TargetData(
                this,
                'filter_show_encounters',
                new Table().setup(
                    [
                        new TableColumn('Pokémon', 10, (x) =>
                            new Stack().vert([getPokemonIconImg(x.pokemon._ID), x.pokemon._Data.Name]),
                        ).setSortValueFunc((x) => x.pokemon._Data.Name),
                        new TableColumn('Location', 10, (x) => x.map._Data.Name).sameSortAsElement(),
                        new TableColumn('Spot', 10, (x) => x.display_zone).sameSortAsElement(),
                        new TableColumn('Min Lvl Cap', 10, (x) => x.min_level_cap).sameSortAsElement(),
                        new TableColumn('Level', 10, (x) => `${x.min_level} - ${x.max_level ?? x.min_level}`).setSortValueFunc((x) => x.min_level),
                    ],
                    100,
                ),
                Object.values(Object.values(pbs_data.pokemon).flatMap((x) => x.encounters)),
            ),
        ]

        this.current_filter_form_card = null
        this.current_target_data = this.target_data_list[0]
        this.applied_filters = []

        this.setFilterForm(this.filter_form_cards[0])
        this.current_target_data.onclick()
    }

    updateDisplay() {
        const target_data = this.current_target_data
        const filter_configs = [
            ...this.applied_filters,
            ...this.filter_form_cards.filter((x) => x.in_progress_form).flatMap((x) => x.in_progress_form.getFilters()),
        ]

        // Filters of the same ID should be grouped as ORs, different filters should be applied as ANDs
        const grouped_filters = filter_configs.reduce((acc, data) => {
            const list = (acc[data.id] ??= [])
            list.push(data)

            return acc
        }, {})

        this.filtered_data_container.replaceChildren(
            this.current_target_data.table.setData(
                target_data.data.filter((d) => {
                    if (grouped_filters.length == 0) return true

                    for (const grouped_filter of Object.values(grouped_filters)) {
                        const fv = grouped_filter.map((x) => x.value)
                        if (!grouped_filter[0].filter_func(d, fv)) return false
                    }

                    return true
                }),
            ),
        )

        this.applied_filters_list.replaceChildren(
            ...Object.entries(grouped_filters).map((kv) => {
                const filter_group_display = new FilterGroupDisplay()
                filter_group_display.setup(kv[0], kv[1], (filter_config) => this.removeFilter(filter_config))

                return filter_group_display
            }),
        )
    }

    setFilterForm(filter_form_card) {
        if (this.current_filter_form_card == filter_form_card) return

        if (this.current_filter_form_card != null) this.getElementById(this.current_filter_form_card.id).active = false
        this.getElementById(filter_form_card.id).active = true

        filter_form_card.in_progress_form = filter_form_card.in_progress_form ?? filter_form_card.new_form_func()
        filter_form_card.in_progress_form.on_change = () => this.updateDisplay()

        this.current_filter_form_card = filter_form_card
        this.filter_form.replaceChildren(filter_form_card.in_progress_form)
    }

    addCurrentFilter() {
        this.filter_form_cards
            .filter((x) => x.in_progress_form)
            .forEach((card) => {
                card.in_progress_form.getFilters().forEach((fc) => {
                    fc.in_progress = false
                    this.applied_filters.push(fc)
                })
                card.in_progress_form = null
            })

        this.current_filter_form_card.in_progress_form = this.current_filter_form_card.new_form_func()
        this.current_filter_form_card.in_progress_form.on_change = () => this.updateDisplay()

        this.filter_form.replaceChildren(this.current_filter_form_card.in_progress_form)
        this.updateDisplay()
    }

    addFilter(filter, nav_to_target_data = null) {
        this.applied_filters.push(filter)
        if (nav_to_target_data) {
            nav_to_target_data.onclick()
            window.scrollTo({ top: 0, behavior: 'smooth' }) // If we are changing data we should go back to the top
        }

        this.updateDisplay()
    }

    removeFilter(filter_config) {
        if (filter_config.in_progress) {
            filter_config.in_prog_reset_func()
        } else {
            this.applied_filters = this.applied_filters.filter((x) => x !== filter_config)
        }
        this.updateDisplay()
    }
}
customElements.define('party-dex-page', DexPage)

let page_map = {}
let server_data = {}
let sliced_atlas_data = {}
let rx_data = {}
let pbs_data = {}
let local_data = {
    ignored_move_flags: [
        'CanProtect',
        'ForceSignature',
        'Uninvocable',
        'Staple',
        'HalfDamageToAllies',
        'AvatarSignature',
        'Empowered',
        'CanSnatch',
        'CanRandomCrit',
        'DoubleCritChance',
        'CanMagicCoat',
        'FakeRandomEffect',
    ],
    encounter_zone_display_names: {
        Special: 'Trade / Gift / Other',
        Land: 'Grass',
        LandTinted: 'Secret Grass',
        FloweryGrass: 'Yellow Flowers',
        LandTall: 'Tall Grass',
        DarkCave: 'Dark Ground',
        LandSparse: 'Sparse Grass',
        Puddle: 'Puddle',
        Mud: 'Mud',
        FloweryGrass2: 'Blue Flowers',
        SewerFloor: 'Dirty Floor',
        SewerWater: 'Sewage',
        Cloud: 'Dark Clouds',
        ActiveWater: 'Deep Water',
        FishingContest: 'Surfing',
        WaterGrass: 'Water Grass',
    },
    move_target_text_map: {
        NearOther: 'Near',
        User: '',
        None: '',
        AllNearOthers: 'All Near',
        AllNearFoes: 'All Near',
        UserAndAllies: 'User & Allies',
        NearAlly: 'Near',
        NearFoe: 'Near',
        Ally: '',
        ClosestNearFoe: '',
        AllBattlers: 'All',
        UserSide: '',
        BothSides: '',
        FoeSide: '',
        UserOrNearOther: '',
    },
}

function pushPage(page) {
    const is_first = Object.keys(page_map).length == 0
    const id = crypto.randomUUID()
    page_map[id] = page

    if (is_first) {
        navigation.updateCurrentEntry({ state: { id } })
        document.body.appendChild(page)
        return
    }

    navigation.navigate(location.href, { state: { id }, history: 'push' })
}

async function getServerData() {
    const loading_splash = document.getElementById('loading_splash')

    function convertDataListToHash(data) {
        return Object.fromEntries(data.map((x) => [x._ID, x]))
    }

    async function handleData() {
        const response = await fetch('data.json')
        server_data = await response.json()
        const data_version = server_data.Atlas.SpriteAtlas.Artifact

        // Slice and store the atlas
        sliced_atlas_data = await PersistedDataHandler.loadAllSlicedBitmaps(data_version)
        if (Object.keys(sliced_atlas_data).length === 0) {
            await PersistedDataHandler.clearSpriteBitmaps()
            await PersistedDataHandler.sliceAndStoreAtlas(data_version, server_data.Atlas.SpriteAtlas)
            sliced_atlas_data = await PersistedDataHandler.loadAllSlicedBitmaps(data_version)
        }

        // Build all the PBS data classes
        pbs_data.generations = [...new Set(Object.values(server_data.PBS.Pokemon).map((x) => x.Generation))].filter((x) => x).sort()
        pbs_data.types = convertDataListToHash(Object.entries(server_data.PBS.Types).map(([k, v]) => new PbsType(k, v)))
        pbs_data.abilities = convertDataListToHash(Object.entries(server_data.PBS.Abilities).map(([k, v]) => new PbsAbility(k, v)))
        pbs_data.tribes = convertDataListToHash(Object.entries(server_data.PBS.Tribes).map(([k, v]) => new PbsTribe(k, v)))
        pbs_data.moves = convertDataListToHash(Object.entries(server_data.PBS.Moves).map(([k, v]) => new PbsMove(k, v)))
        pbs_data.items = convertDataListToHash(
            Object.entries(server_data.PBS.Items)
                .filter(([k, v]) => !v.IsSuper)
                .map(([k, v]) => new PbsItem(k, v)),
        )
        pbs_data.pokemon = convertDataListToHash(Object.entries(server_data.PBS.Pokemon).map(([k, v], i) => new PbsPokemon(k, v, i)))

        // Build all the RX data classes
        rx_data.maps = convertDataListToHash(Object.entries(server_data.RxData.Maps).map(([k, v]) => new RxMap(k, v)))

        // Process encounters - unlike other data, these are distributed to their associated pokemon & maps
        Object.entries(server_data.PBS.Encounters).forEach(([k, v]) => PbsEncounter.processPbsData(k, v))

        // Post-Processing
        Object.values(rx_data.maps).forEach((x) => x.postProcessing())
        PbsType.init(Object.values(pbs_data.types))

        const evolutions_to_process = Object.values(pbs_data.pokemon).filter((x) => x.root_evolution)
        while (evolutions_to_process.length > 0) {
            const mon = evolutions_to_process.pop()
            if (mon._Data.Evolutions) {
                mon._Data.Evolutions.forEach((evo) => {
                    pbs_data.pokemon[evo.Pokemon].root_evolution = mon.root_evolution
                    evolutions_to_process.push(pbs_data.pokemon[evo.Pokemon])
                })
            }
        }

        const starters = new Set(
            Object.values(server_data.PBS.Encounters)
                .filter((x) => x.Name.includes('Starter'))
                .flatMap((x) => x.Tables[0].Encounters.map((y) => y.Pokemon)),
        )
        Object.values(pbs_data.pokemon)
            .filter((x) => starters.has(x.root_evolution._ID))
            .forEach((x) => (x.is_starter = true))
    }

    try {
        await handleData()
        loading_splash.remove()
        pushPage(new DexPage())

        console.log(
            Object.values(rx_data.maps)
                .flatMap((x) => x._Data.Events.map((y) => ({ Map: x._Data.Name, MapId: x._ID, Event: y })))
                .filter((x) => !x.Event.Known)
                .sort((a, b) => a.Name > b.Name),
        )
    } catch (error) {
        console.log(`Data load error: ${error}`)
    }
}

function arrayUnique(arr, predicate) {
    const set = new Set()
    return arr.filter((item) => {
        const key = predicate(item)
        if (set.has(key)) return false

        set.add(key)
        return true
    })
}

function boolCheckDisplay(value) {
    // Since sort ascending is the first mode of a column click, we want the non-set value to be a non-displayable code point that comes after the check
    return value ? '✓' : '\u2800'
}

function setDataClassBaseMembers(self, k, v) {
    // No a base class cannot be used because the build script might not put the base class first in src.js
    // Yes, this is very janky, but so is writing this website in pure JS
    self._ID = k
    self._Data = v
}

document.addEventListener('DOMContentLoaded', getServerData)
navigation.addEventListener('navigate', (event) => {
    if ((event.navigationType !== 'push' && event.navigationType !== 'traverse') || !event.canIntercept) {
        return
    }

    const current_state = navigation.currentEntry.getState()
    const next_state = event.destination.getState()

    event.intercept({
        async handler() {
            const current_page = page_map[current_state.id]
            const next_page = page_map[next_state.id]

            if (current_page) current_page.remove()

            if (next_page) document.body.appendChild(next_page)
            else document.body.appendChild(new DexPage())
        },
    })
})

class Vec2 {
    constructor(x, y) {
        this.x = x
        this.y = y
    }

    add(other) {
        return new Vec2(this.x + other.x, this.y + other.y)
    }

    divide(other) {
        return new Vec2(this.x / other.x, this.y / other.y)
    }

    equal(other) {
        return this.x == other.x && this.y == other.y
    }
}

