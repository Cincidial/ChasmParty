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
