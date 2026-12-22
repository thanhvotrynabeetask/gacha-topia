/**
 * Unique visual archetypes, evolution silhouettes (distinct F1 -> F2 -> F3 poses),
 * and special chroma warnings for all 75 A/B/C creatures in src/data/creatures.json.
 * S-tier designs stay inside batch_sprite_pipeline.mjs untouched.
 */

export const SPECIAL_NOTES = {
  moc_diep: "Cảnh báo chroma: dù tên 'Bảy Sắc', dùng cánh xanh ngọc/vàng/lam/trắng — CẤM hồng cánh sen #FF00FF.",
  moc_nam: "Cảnh báo chroma: mũ nấm đỏ cam + chấm kem + cổ rêu xanh lá — CẤM hồng #FF00FF.",
  moc_la: "Cảnh báo chroma: phong điệp lá xanh ngọc chuyển vàng thu — CẤM hồng/tím hồng #FF00FF.",
  moc_co_nho: "Cảnh báo chroma: hoa cỏ ba lá trắng/vàng nhạt — CẤM hồng #FF00FF.",
  thuy_ech: "Cảnh báo chroma: ếch băng màu xanh dương/cyan/trắng tuyết — CẤM da ếch xanh lá vì nền chroma #00FF00.",
  kim_cuc: "Cảnh báo chroma: nam châm thép bạc + cực đỏ/xanh lam — CẤM xanh lá.",
  thuy_vit: "Cảnh báo chroma: vịt mưa áo vàng cam/xanh lam biển — CẤM xanh lá.",
  tho_chim_dat: "Cảnh báo chroma: chim đất nâu cát/vàng đất khô — CẤM cỏ xanh lá.",
};

export const EXTRA_SPECIES_DESIGN = {
  // ==================== A-TIER (17) ====================
  kim_ho: {
    f1: "sleek white-silver tiger cub crouching facing left, small smooth steel claw-caps, closed mouth, tiny silver blade stripe on forehead, short straight tail, 1 diamond glint",
    f2: "prowling Silver War Tiger mid-stride facing left with right paw slashing forward, jagged steel cheek guards, armored shoulder plates with gold rivets, glowing cyan forehead rune, whipping bladed tail",
    f3: "airborne lunging Heaven-Cleaver White Tiger leaping diagonally left from upper-right, roaring jaws, massive curved twin platinum energy claws trailing cyan slash arcs, ornate gold-and-indigo spine armor, soaring serrated blade tail",
  },
  kim_giap_tuong: {
    f1: "compact chibi golden squire golem standing firmly facing left, round visor helm with tiny plume, light brass buckler shield, short stubby bronze sword, closed visor, 1 bright glint",
    f2: "heroic Golden Armor Knight planted in defensive diagonal stance facing left, crested winged helm, tower shield with cyan diamond emblem, gleaming steel-gold halberd angled forward",
    f3: "commanding floating Radiant Marshal towering facing left with cape billowing skyward, grand sun-crest helm, dual golden-indigo wing-shields unfolding behind back, massive lightning-wreathed poleaxe raised overhead, crackling cyan arcs",
  },
  kim_kiet: {
    f1: "compact steel-feathered baby falcon perched upright facing left, glossy silver wings tucked half-open, sharp cyan eyes, tiny bronze leg-bands, short forked tail, 1 tiny electric spark",
    f2: "streamlined Shadow-Volt Hawk banking steeply forward facing left, sleek razor-edged steel wingtips glowing cyan, bright gold chestplate gorget, static lightning rings around talons",
    f3: "high-speed diving Storm-Thunder Sky Falcon plunging diagonally toward lower-left with wings swept dramatically back like jet blades, roaring hooked gold beak, blazing cyan-white lightning contrails wrapping entire body",
  },
  moc_long: {
    f1: "gentle coiled wooden forest wyrmling resting facing left, smooth brown bark snout, tiny twin twig horns with 2 emerald leaves, closed mouth, short sprout tail, 1 glowing jade bud",
    f2: "serpentine Vine-Clad Forest Drake rising in S-curve facing left, blooming golden-amber woodland blossoms along mossy mane, wooden bark ridge scales, floating jade leaf halo around neck",
    f3: "colossal ascending Ancient Forest Dragon soaring upward in sweeping spiral across canvas facing left, grand branching tree-antler crown hung with radiant golden lanterns, massive leafy emerald wings unfurled wide, cascading vine tail dripping lime spores",
  },
  moc_chien_binh: {
    f1: "sturdy little green-bark sprout knight standing facing left, simple leaf-cap helmet, small round wooden shield, short thorny twig spear, closed face guard, 1 tiny jade glint",
    f2: "nimble Thornwood Commander braced in forward lunge facing left, crested horned bark helm, jagged reinforced shield edged with amber thorns, long glowing poisoned-jade glaive thrust low",
    f3: "majestic Forest Sovereign Warrior leaping tall facing left with cloak of layered emerald leaves flaring wide, antlered oak-gold crown, towering ornate thorn tower-shield, colossal emerald vine-halberd raised high trailing swirling spore ribbons",
  },
  moc_diep: {
    f1: "cute plump glowing forest caterpillar-moth facing left, oversized soft amber antennae, small translucent emerald-jade rounded wings, closed eyes-smiling calm, 1 warm golden dust mote",
    f2: "graceful hovering Seven-Hue Spirit Butterfly angled left, larger scalloped wings patterned in emerald, jade, bright lime, sky-gold bands (NO pink or magenta), glowing gold thorax collar, trailing shimmering pollen",
    f3: "regal floating Dream Butterfly Empress seen in dramatic high diagonal tilt facing left, colossal symmetrical stained-glass-style wings in emerald-jade-cyan-amber gold (NO pink or magenta), ornate golden crown-antennae, swirling luminous sleep-pollen vortex below",
  },
  thuy_long: {
    f1: "compact frost sea-serpent hatchling coiled low facing left, pale ice-blue scales, stubby crystalline dorsal fins, closed mouth, tiny frozen droplet tail tip, 1 frost sparkle",
    f2: "rearing Ice Dragon King arching its long serpentine neck forward facing left, sharp translucent icicle horns, broad sapphire pectoral fins fanned wide, jagged frost spikes running down curved spine",
    f3: "towering spiraling Oceanic Frost Dragon coiling vertically high across canvas facing left, roaring crystal jaws, sweeping translucent aurora-ice wing-fins, ornate sapphire-and-gold tide collar, explosive icy crest wave arcing behind tail",
  },
  thuy_huyen: {
    f1: "sleek dark-sapphire sea eel pup swimming horizontally facing left, smooth glossy indigo back, pale cyan belly stripe, tiny glowing lantern lure dot on forehead, 1 bubble glint",
    f2: "coiling Abyssal Sea Serpent rearing forward facing left in aggressive strike coil, spiky dark-navy hood fins flaring wide, sharp pale fangs, glowing cyan bioluminescent stripe pattern along ribs",
    f3: "colossal rising Abyssal Tide Leviathan bursting vertically out of sweeping circular wave silhouette facing left, gaping armored fang jaws, twin spiked sea-dragon horns, glowing cyan-violet deep-sea lanterns arrayed down massive serpentine coils",
  },
  thuy_bach_tuoc: {
    f1: "cute round glowing-star baby octopus floating facing left, smooth domed sapphire mantle, 4 tiny curled tentacles visible, bright cyan eyes, 1 floating icy bubble",
    f2: "agile Eight-Armed Tide Kraken hovering higher facing left with 6 tentacles fanned asymmetrically outward, glowing constellation runes across deep-indigo hood, sharp ice-ink jet swirling from lower arms",
    f3: "towering Abyssal Frost Kraken spreading wide across entire canvas facing left like a crown of tentacles, giant armored crystalline crown-mantle blazing with cyan star runes, sweeping spiral of dark-sapphire ink tentacles gripping jagged ice shards",
  },
  thuy_bang_hau: {
    f1: "fluffy pale-blue snow wolf pup sitting alert facing left, big pointed ears tipped in ice cyan, thick frosted neck ruff, short bushy tail, closed mouth, 1 snowflake glint",
    f2: "fierce Frost Wolf Lord stalking low on jagged lunge facing left, sleek angular ice armor plates over shoulders, glowing cyan eyes, long crystalline frost tail arcing over back",
    f3: "majestic howling Arctic Wolf King perched high atop an arched leaping silhouette facing left, massive glowing aurora-cyan and violet ice mane flaring upward, ornate sapphire-gold collar crest, billowing blizzard frost-shards trailing hind legs",
  },
  hoa_phung: {
    f1: "compact crimson ember chick facing left, soft orange cheek tufts, stubby fiery crest, rounded red-gold wings half tucked, short fanned flame tail, 1 rising ember",
    f2: "soaring Fire Phoenix swooping forward facing left with wide swept orange-crimson wings, bright yellow-gold beak and talons, flowing dual golden ribbon tails blazing hot",
    f3: "ascendant Vermilion Heaven Phoenix exploding straight upward diagonally facing left, colossal multi-tiered sunset-crimson to yellow-white wings filling canvas width, blazing crown crest, long curling triple solar tail plumes encircling a fiery halo",
  },
  hoa_kiem_si: {
    f1: "compact hooded ember swordsman cub standing upright facing left, cloth headband, simple wooden-hilted practice blade tinted warm orange, closed stoic visor, 1 spark",
    f2: "agile Blazing Ronin lunging low forward facing left, billowing dark-crimson scarf, armored shoulder guard with gold trim, glowing red-hot katana sweeping back leaving a curved ember arc",
    f3: "mid-air spinning Crimson Flame Blade Saint striking downward-left in dynamic X-pose, horned obsidian-gold samurai helm, dual blazing greatsword sweeping a huge molten crescent ring, roaring solar cloak flares fanning behind back",
  },
  hoa_bo_cap: {
    f1: "sturdy little red-shelled ember scorpion crouching low facing left, stubby rounded pincers, short upright orange stinger tail, glossy crimson carapace, 1 tiny spark",
    f2: "aggressive Crimson War Scorpion reared up facing left with twin serrated fiery pincers extended forward, obsidian-gold armor bands on segments, tall curving tail tipping a glowing yellow magma stinger",
    f3: "colossal Infernal Scorpion King arching vertically huge facing left with giant molten pincer-claws opened wide like jaws, spiked volcanic-gold dorsal crown, towering multi-jointed stinger tail curving over its head blazing with yellow-white venom fire",
  },
  hoa_te_giac: {
    f1: "chubby stout basalt-red rhino calf facing left, smooth dark-obsidian hide, small stubby glowing orange nose horn, thick stubby legs, closed mouth, 1 warm ember",
    f2: "charging Magma Great-Horn Rhino leaning heavily forward facing left, cracked crimson-lava fissures glowing across rocky shoulders, larger curved molten-gold horn, flared flame cheek spikes",
    f3: "colossal erupting Volcano Rhino Overlord rearing high on hind legs facing left, massive twin glowing magma horns blazing white-yellow, volcanic crater vent roaring flames from armored obsidian backplates, lava-dripping heavy gold leg greaves",
  },
  tho_su_tu: {
    f1: "brave compact sandstone lion cub sitting facing left, tiny chunky stone ruff mane, stubby paws, short tufted brown tail, closed mouth, 1 floating pebble",
    f2: "mighty Golden-Rock Lion King striding powerfully facing left with raised paw, jagged layered granite-amber mane glowing with warm runes, bronze-gold shoulder wraps, long whip tail with heavy rock mace tip",
    f3: "towering roaring Desert Sovereign Lion leaping high forward facing left, monumental radial crown-mane of floating golden-sandstone monolith shards, ornate bronze chestplate with blazing amber core, roaring jaws venting swirling sandstorm vortex",
  },
  tho_ma_thuat: {
    f1: "cute floating ancient stone-mask apprentice facing left, simple carved brown rune robe, tiny stubby floating rock hands, glowing amber slit eyes, 1 small rune spark",
    f2: "levitating Stone-Lion Gravity Mage angled forward facing left, tall horned monolith hood, rune-carved sandstone staff emitting concentric amber rings, swirling small orbit pebbles around waist",
    f3: "grand ascending Earth-Core Archsage hovering tall in cross-armed cosmic pose facing left, ornate stepped golden-stone halo ring spinning behind shoulders, layered slate-bronze ceremonial armor, glowing yellow-amber gravity sigil suspended beneath levitating robes",
  },
  tho_chim_da: {
    f1: "compact round sandstone pebble bird perched low facing left, small segmented brown stone wings, tiny golden beak, chunky stone feet, 1 tiny floating pebble",
    f2: "heavy hovering Mountain Guardian Bird angled forward facing left, separated floating granite wing-slabs bound by glowing amber magnetic lines, sturdy carved stone chest crest",
    f3: "colossal floating Sandstorm Titan Bird soaring wide horizontally-diagonal facing left, vast disconnected cathedral-stone wing feathers magnetized by blazing amber-gold energy arcs, regal horned mask-beak, swirling ring of orbit boulders and desert gale",
  },

  // ==================== B-TIER (24) ====================
  kim_ung: {
    f1: "compact silver-feathered steel hawk chick perched facing left, tucked metallic wings, small bronze beak, alert cyan eyes, 1 glint",
    f2: "soaring Blade-Wing Hawk gliding forward facing left, gleaming angled razor steel wing feathers with gold leading edge, streamlined silver crest",
    f3: "diving Sky-Blade Falcon swooping sharply lower-left with wings spread like swept swords, gleaming platinum talons extended, triple steel feather-knives fanning beside wings, crisp cyan slipstream",
  },
  kim_kiem_nho: {
    f1: "cute tiny tin squire standing straight facing left, oversized rounded iron helmet peeking cyan eyes, holding a short notched lead sword upright, closed visor",
    f2: "determined Iron Swordsman stepping forward facing left in guard stance, polished steel shoulder pauldron, bright scarf trim, straight gleaming steel longsword thrust diagonally ahead",
    f3: "leaping Elite Platinum Knight lunging high left mid-slash, sleek winged indigo-gold helm, billowing royal cape, blazing cyan-edged broadsword curving a bright metallic strike trail",
  },
  kim_nhen: {
    f1: "compact shiny silver spider crouched low facing left, round steel abdomen with cyan dot, 4 small metallic legs visible per side, neat tiny fangs, 1 glint",
    f2: "sleek Mechanical Clockwork Spider reared forward facing left, sharp jointed chrome legs tipped gold, armored indigo thorax, geometric thin silver wire filaments trailing behind",
    f3: "towering elevated Metal-Silk Spider Queen perched high on tall razor-thin spider legs facing left, ornate golden crown-abdomen with glowing cyan core, fierce twin blade-mandibles, glistening angular metallic web-frame arcing behind",
  },
  kim_slime: {
    f1: "cute bouncy liquid-mercury blob facing left, glossy chrome-blue dome silhouette, tiny curious cyan eyes, 1 small droplet bouncing off top, pure shiny highlight",
    f2: "dynamic shifting Liquid-Metal Core rising tall facing left, elongated mercury splash-arms reaching forward, floating silver rings orbiting glistening body, gold band halo",
    f3: "grand floating Silver-Sphere Sovereign suspended high facing left, swirling crown of liquefied platinum ribbons spiraling around a glowing cyan diamond nucleus, ornate indigo-gold floating base spikes",
  },
  kim_bo_hung: {
    f1: "cute round brass beetle facing left, glossy domed copper-gold carapace, single tiny curved stubby nose horn, small neat legs, closed mandibles, 1 shine",
    f2: "charging Bronze Ram Beetle lowered aggressively facing left, thick layered brass armor shields on wings, large jagged upward gold horn, dark indigo leg greaves",
    f3: "colossal flying Golden Great-Armor Beetle soaring diagonally upward-left with iridescent steel wing-cases popped wide open, sweeping serrated twin stag-and-rhino golden horns, glowing cyan power seam down armored back",
  },
  moc_ho: {
    f1: "cute agile forest fox kit sitting facing left, pointed emerald-tipped ears, warm golden chest tuft, single fluffy leafy green tail curled neatly, 1 tiny jade glint",
    f2: "sleek Emerald Spirit Fox leaping gracefully facing left, bright wooden cheek charms, 3 fanned glowing jade-and-amber leaf tails, drifting firefly spore motes",
    f3: "majestic Nine-Tail Woodland Kitsune soaring lightly facing left, ornate ancient amber-wood collar, massive billowing fan of 9 emerald-to-lime glowing leaf-tails wrapping behind silhouette, floating golden seed lanterns",
  },
  moc_sau: {
    f1: "plump cute jade-green caterpillar arched forward facing left, tiny soft lime spines along rounded segments, happy dark eyes, 2 small leaf feelers",
    f2: "graceful Emerald Crystal Butterfly hovering upright facing left, scalloped lime-and-forest-green wings edged in golden sunlight, tiny jade crystal thorax (NO pink or magenta)",
    f3: "radiant soaring Green-Leaf Fairy Moth sweeping diagonally upper-left, large gossamer layered emerald-jade-gold wings shaped like curved leaves, flowing dual ribbon tail tips, drifting amber spore stars (NO pink or magenta)",
  },
  moc_ong: {
    f1: "chubby round golden-honey forest bee hovering facing left, striped dark-brown and amber body, tiny clear lime-tinted rounded wings, small blunt stinger, 1 glint",
    f2: "sleek agile Needle-Sting Warrior Bee darting forward facing left, sharp armored golden mandibles, sleek swept amber-and-bark stripes, glowing jade needle stinger aimed ahead",
    f3: "regal towering Forest Queen Bee hovering diagonally high facing left, ornate layered golden crown-crest, 4 majestic sharp leaf-veined translucent wings spread wide, gleaming amber honey-lance abdomen trailing glowing green pollen",
  },
  moc_rua: {
    f1: "cute small moss-backed turtle standing facing left, smooth brown shell topped by a neat patch of bright lime moss, chunky stubby feet, cheerful calm eyes",
    f2: "sturdy Grass-Shell Tortoise stepping boldly facing left, layered fern fronds and 2 tiny golden buds sprouting from rugged bark-stone shell, heavy clawed feet",
    f3: "ancient towering Timber-Shell Great Tortoise towering high facing left, lush miniature curved bonsai ancient tree blooming golden amber blossoms across wide rocky-moss shell, hanging jade vine beard from wise reptile snout",
  },
  moc_ran: {
    f1: "cute slender bright-green grass snake curled cleanly in small coil facing left, glossy lime-emerald scales, tiny rounded snout, simple dark eyes, 1 leaf tuft",
    f2: "coiling Jungle Emerald Viper rearing tall in S-posture facing left, flared leaf-like hood collar behind neck, sharper golden eyes, patterned deep-forest diamond scales",
    f3: "soaring colossal Emerald-Wood Python arcing dramatically high across canvas facing left, wide horned bamboo-leaf crest hood, golden amber throat plates, sinuous muscular tail spiraling behind bursting lime-jade energy motes",
  },
  thuy_cua: {
    f1: "cute compact pale-blue ice crab standing low facing left, rounded frosty shell, one slightly larger icy left pincer raised gently, bright cute eyes",
    f2: "armored Tide-Claw Crab braced sideways-left, jagged sapphire-crystal carapace, massive oversized crystalline crusher pincer glowing cyan at jagged edge, frost vents on back",
    f3: "colossal Ice-King Giant Crab reared towering high facing left on tall spiked crystal legs, twin huge ornate glacier pincers crossed dramatically overhead, spiky golden-and-sapphire crown shell swirling mist",
  },
  thuy_ech: {
    f1: "cute plump frost-blue frog sitting alert facing left, strictly sapphire-cyan-white skin (NO green anywhere!), tiny white frosty cheek pouches, small webbed feet, 1 bubble",
    f2: "dynamic leaping Mist-Blue Frog springing diagonally left, sleek glossy indigo-cyan markings, bright glowing ice crest ridge on back, whipping translucent water-stream tongue curled out",
    f3: "regal towering Blue-Tide Frog King perched high on swirling wave splash facing left, ornate golden crown-fin between bright eyes, huge armored sapphire throat sac glowing cyan, sweeping frost-ribbon sash arcs",
  },
  thuy_chim_canh_cut: {
    f1: "cute chubby baby ice penguin waddling facing left, soft navy-blue back and crisp snow-white belly, tiny bright yellow beak, small stubby flippers",
    f2: "heroic Sea-Ice Penguin Knight sliding forward facing left, gleaming cyan-ice crest scarf fluttering back, sturdy mini sapphire chestplate and frost lance flipper",
    f3: "majestic Emperor White-Frost Penguin standing tall in wide heroic cloak-pose facing left, ornate golden crown-helm, sweeping translucent ice-crystal cape billowing like royal wings, glowing cyan frost scepter raised high",
  },
  thuy_ca_map: {
    f1: "cute sleek baby blue shark hovering swimming left, round snout, bright cyan dorsal fin, white underbelly, playful calm closed mouth, 1 bubble",
    f2: "fierce leaping Wave-Blade Shark curving upward-left, serrated sapphire dorsal armor fin, sleek glowing cyan gill slits, fierce grinning jaws, churning ring of bright water foam",
    f3: "colossal soaring Raging-Sea Shark King lunging diagonally across canvas facing left, massive spiked glacier-and-gold armored shoulder fins, roaring toothy maw, dramatic spiraling frost-wave vortex wrapping tail",
  },
  hoa_ti: {
    f1: "cute tiny glowing ember fox-spark leaping playfully facing left, soft warm orange fur, bright yellow flickering ear tips, short flame tail, 1 spark",
    f2: "agile blazing Fire-Fox Striker bounding low facing left, sleek dark-crimson paw guards, sweeping fiery yellow-orange scarf mane, glowing claws trailing embers",
    f3: "fierce soaring Flame-Wolf King leaping high diagonally upper-left, massive blazing solar mane crowning horned obsidian mask, wide arching fire-flame tail blazing white-yellow, roaring jaws",
  },
  hoa_doi: {
    f1: "cute small ember bat fluttering facing left, plump dark-plum round body, bright orange-glowing ear rims, small rounded crimson wings, tiny cute fangs",
    f2: "agile Fire-Wing Demon Bat swooping forward facing left, jagged flame-edged bat wings glowing hot orange along inner membranes, dark obsidian crest, trailing ash cinders",
    f3: "towering Night-Inferno Vampire Bat hovering wide spread facing left, colossal scalloped crimson-to-gold burning wings spanning canvas, regal gold ear-crown, glowing solar chest gem, swirling ember vortex beneath claws",
  },
  hoa_ky_nhong: {
    f1: "cute compact orange-red fire gecko standing facing left, glossy warm scales, small yellow spots along back, curled stubby tail tip with tiny flame",
    f2: "agile Flame-Crest Salamander lunging low facing left, flaring jagged red-gold heat sails rising along spine, fierce golden eyes, glowing magma throat",
    f3: "powerful towering Magma Dragon-Salamander rearing upright on hind legs facing left, massive roaring solar sail-fin radiating white-hot embers along arched back, obsidian armored shoulder spikes, lava-crusted whip tail",
  },
  hoa_slime: {
    f1: "cute warm glowing magma slime bobbing facing left, rounded glossy orange-red jelly dome, bright yellow core glow inside, happy calm eyes, 1 rising ember",
    f2: "bubbling Heat-Sphere Spirit rising taller facing left, twin molten splash-fists reaching outward, floating obsidian rock fragments orbiting core, blazing top plume",
    f3: "towering Flame-Soul Demon Sovereign floating high facing left, jagged obsidian crown ring framing radiant white-yellow solar furnace face, sweeping twin magma ribbon-arms erupting embers",
  },
  hoa_khi: {
    f1: "cute playful little ember monkey crouching facing left, warm crimson-gold fur, bouncy fluffy orange ear tufts, curled flame-tipped tail, cheeky grin",
    f2: "nimble Martial Fire Monkey balanced dynamically on one foot facing left, bright golden headband, agile crimson wrist wraps, swirling glowing ember staff held diagonally",
    f3: "epic leaping Sun-Wukong Flame Monkey King soaring mid-air upper-left, grand feathered golden crown-circlet, billowing red-gold cloud scarf, ornate obsidian-gold armor, massive blazing golden cudgel crashing diagonally downward trailing fire rings",
  },
  tho_giap: {
    f1: "sturdy little gray-brown rock rhino calf standing solidly facing left, chunky boulder hide, stubby sandy nose horn, short thick legs, closed mouth",
    f2: "charging Stone-Horn Armored Rhino lunging low facing left, jagged stacked slate armor plates on back, thick curved amber-tipped horn, cracked glowing ground fissures at hooves",
    f3: "colossal Earth-Quake Rhino King rearing high towering left, massive glowing amber-core boulder shoulder armor, huge forked ancient bronze-tipped stone horn, cascading orbit rock shards around back",
  },
  tho_oc_sen: {
    f1: "cute plump pebble snail crawling low facing left, soft warm tan body, smooth spiral limestone-brown shell, tiny bright amber feelers",
    f2: "armored Stone-Shell Snail rising taller facing left, rugged terraced rocky spiral shell ringed with glowing amber runes, hardy bronze head-plate",
    f3: "monumental Lava-Armor Snail King towering grand facing left, colossal fortress-like spiral boulder shell studded with golden stalagmites and glowing amber crystal vents, majestic horned armored head lifting forward boldly",
  },
  tho_chuot: {
    f1: "cute chunky brown burrow mole standing facing left, tiny cream snout, small neat sandy-stone digging claws, soft round ears, tiny amber goggles band",
    f2: "energetic Excavation Mole rushing forward facing left, oversized jagged granite-and-gold shovel claws raised ahead, sturdy bronze miner helm with glowing amber lamp",
    f3: "massive Great-Earth Mole King bursting upward diagonally left, colossal twin golden-banded drill-claw gauntlets blazing with amber seismic energy, heavy spiked slate shoulder armor, crown-ridged excavator crest",
  },
  tho_cu: {
    f1: "cute compact carved-stone owl perched straight facing left, warm sandstone rounded feathers, big glowing amber round eyes, tiny brown beak",
    f2: "wise Rock-Bird Sentinel perched tall with sculpted stone wings spread partway facing left, carved bronze brow feathers, floating small tablet rune beside wing",
    f3: "mystical towering Knowledge Stone Owl soaring majestically upright facing left, vast angular carved sandstone-and-gold wing glyphs fanned wide, glowing amber eye-halo, ornate ancient golden scholar crest and swirling rune scrolls",
  },
  tho_ca_sau: {
    f1: "compact low-slung mud-stone baby croc facing left, textured brown pebble back, stubby snout closed gently, sturdy little amber-clawed feet, flat ridge tail",
    f2: "lurking Armored Stone Gator lunging forward facing left, jagged slate-and-amber ridge plates along spine, snapping powerful stone jaws, sweeping rocky whip tail",
    f3: "colossal Wasteland Marsh Titan Crocodile arched upward dramatically facing left, towering jagged canyon-rock dorsal crest glowing amber between plates, massive bronze-rimmed jaws gaping wide, armored obsidian legs gripping swirling dust",
  },

  // ==================== C-TIER (34) ====================
  kim_be: {
    f1: "cute small starter metal-armored dog-bot/beast standing alert facing left, light silver plate vest, tiny stubby rounded shield ears, calm cyan eyes",
    f2: "loyal Iron-Battle Armor Beast stepping forward facing left, thicker bolted steel shoulder guards, brass chest medallion, sturdier spiked brow plate",
    f3: "heroic Steel Overlord Beast reared boldly facing left, heavy gleaming platinum-and-gold plated armor crest, ornate indigo battle cape, glowing cyan chest reactor core",
  },
  kim_oc_vit: {
    f1: "cute tiny rolling steel screw-sprite facing left, shiny round bolt head with happy eyes, small threaded silver tail tip, 1 glint",
    f2: "zippy Speed-Steel Bolt creature dashing forward facing left, twin sleek brass fins flanking threaded metallic torso, bright cyan eye visor",
    f3: "tough boss-like Big-Boss Bolt mecha-beast standing wide facing left, oversized golden hex-nut crown, heavy spinning steel piston fists, crackling cyan static halo",
  },
  kim_chot: {
    f1: "cute tiny sentry peg wearing an oversized sloped iron knight helmet facing left, peeking glowing cyan eyes, holding tiny stubby round shield",
    f2: "stalwart Steel Captain standing firm facing left, fitted indigo-and-silver visor helm with small gold plume, crisp brass-rimmed kite shield and short spear",
    f3: "proud Silver Guardian sentinel standing taller facing left, twin tall golden crest feathers, layered armored tower shield glowing cyan cross, gleaming halberd grounded strongly",
  },
  kim_se: {
    f1: "cute tiny silver sparrow perched facing left, crisp metallic foil-like folded wings, bright round black-cyan eyes, tiny bronze beak",
    f2: "sleek Sharp-Silver Swallow banking gracefully facing left, narrow pointed gleaming steel wings, crisp forked metallic tail, slim cyan headband glint",
    f3: "radiant Light-Swift Metal Swallow soaring high diagonally left, broad sweeping gleaming platinum razor-wings trailing thin bright cyan light streaks, golden crest feather",
  },
  kim_cao_con: {
    f1: "cute small sleek tin fox cub sitting facing left, pointed metallic ears, curious cyan eyes, funny thin straight silver antenna tail with tiny glowing tip",
    f2: "agile Glossy-Steel Fox trotting alertly facing left, smooth curved chrome armor strips on shoulders, glowing dual-signal rings pulsing from curved antenna tail",
    f3: "majestic Silver Fox Warrior leaping diagonally high left, sleek armored indigo-gold collar, sweeping split platinum-blade antenna tails arcing bright cyan signals",
  },
  kim_cuc: {
    f1: "cute tiny U-shaped horseshoe magnet sprite bobbing facing left, steel silver body with red-and-blue pole tips (NO green!), happy glowing eyes, 1 tiny floating coin",
    f2: "floating Magnetic Field Spirit hovering upright facing left, twin curved glowing steel magnet arcs orbiting body, tiny silver bolts spinning in field lines",
    f3: "grand levitating Magnet Master hovering centered-high facing left, massive glowing indigo-gold ring magnet halo behind back, booming cyan magnetic arcs pulling gleaming steel shards inward",
  },
  kim_trung: {
    f1: "cute small shiny silver pill-bug/beetle crouched flat facing left, sleek smooth chrome segments, tiny round antennae, neat small feet",
    f2: "sturdy Iron-Armor Beetle standing taller facing left, raised curved metallic carapace ridge, bright brass side-plates, twin neat forward steel pinchers",
    f3: "regal towering Silver-Armor Bug King reared boldly facing left, ornate gleaming wing-shields flared wide, grand golden stag horn, glowing cyan energy core along segmented thorax",
  },
  moc_mam: {
    f1: "cute round little sproutling standing low facing left, soft brown seed-bulb body, 2 bright lime leaves sprouting cleanly on head, gentle closed smile",
    f2: "lively Forest-Thorn Vine beast swaying forward facing left, braided emerald vine arms ending in leafy hands, budding tiny golden flower crown",
    f3: "serene Ancient Wood Spirit hovering tall facing left, layered emerald-moss flowing robe, blooming golden-amber woodland halo wreathing head, gentle drifting jade spores",
  },
  moc_nam: {
    f1: "cute stubby walking red-capped mushroom facing left, bright warm terracotta-red rounded cap with cream spots (NO pink/magenta!), chunky beige stem body, tiny green moss scarf",
    f2: "cheerful Fresh-Forest Mushroom stepping forward facing left, wider tiered red-amber spotted cap, cute leafy skirt collar, carrying small glowing golden spore puff",
    f3: "grand Emperor Mushroom standing majestically wide facing left, colossal pagoda-like layered scarlet-and-gold cap glowing jade gills beneath, mossy bark cape, swirling bright lime spore ring",
  },
  moc_la: {
    f1: "cute tiny floating oval lime leaf sprite fluttering facing left, clean bright green leaf vein silhouette, tiny cute eyes, thin curved brown stem tail",
    f2: "graceful Wind-Leaf Spirit gliding angled left, dual layered autumn-gold and emerald winged leaf body (NO pink/magenta!), flowing thin vine ribbons",
    f3: "majestic Ancient Leaf Deity floating tall facing left, wide sweeping fan of layered emerald, lime, and radiant golden-amber maple/fern fronds forming graceful wings, tiny glowing jade halo",
  },
  moc_co_nho: {
    f1: "cute tiny smiling three-leaf clover sprite bobbing facing left, plump emerald heart-leaves on short cute stem feet, 1 tiny golden luck star",
    f2: "lucky Four-Leaf Clover Spirit hopping happily facing left, crisp bright lime four-leaf crown with tiny white-gold blossoms (NO pink/magenta!), warm floating amber sparkles",
    f3: "radiant Fortune Flora Sprite hovering high facing left, lush layered clover-halo framing glowing golden-white blossom core, swirling green-and-gold lucky ribbon vines",
  },
  moc_hat_de: {
    f1: "cute chubby round glossy brown chestnut bouncing facing left, warm carved acorn cap hat, tiny stubby leafy feet, cheerful wide eyes",
    f2: "spry Chestnut Fighter punching forward facing left, sturdy armored acorn-cap pauldrons, bright lime leaf scarf fluttering back, chunky wooden fists",
    f3: "mighty Great-Wood Fruit Titan standing bold facing left, colossal spiked chestnut-shell shoulder armor, glowing jade core crack across wooden chest, lush golden-leaf crown",
  },
  moc_bo_que: {
    f1: "cute slender brown-and-lime stick bug perched horizontally facing left, neat twig legs, two tiny emerald sprout antennae, calm disguised eyes",
    f2: "agile Branch-Warrior Mantis-Stick poised upright facing left, sharp curved emerald leaf-scythe forelimbs, sleek mossy wood carapace segments",
    f3: "sleek towering Wood-Shadow Mantis towering diagonally left, sweeping broad crescent emerald-blade forelimbs glowing lime along edges, camouflaged leafy cape fanning back",
  },
  moc_ech_co: {
    f1: "cute tiny lime-green baby leaf frog sitting on flat edge facing left, round bright eyes, tiny yellow belly, small cute webbed toes",
    f2: "energetic Jade Frog leaping high diagonally left, sleek green-and-amber stripe pattern, curled leaf-cape scarf billowing back, glowing water-dew sparkles",
    f3: "noble Grass-Frog King standing proudly facing left, miniature lotus-leaf golden crown (NO pink/magenta!), sturdy bark-trimmed shoulder wrap, swirling jade lily-pad platform curve beneath feet",
  },
  thuy_bong: {
    f1: "cute round translucent sky-blue dewdrop slime bouncing facing left, glossy highlight dome, small cheerful dark eyes, 1 tiny floating droplet",
    f2: "glowing Crystal-Water Orb sprite hovering taller facing left, faceted sapphire inner shell glistening bright cyan, swirling water-stream halo ribbon",
    f3: "radiant Azure-Tide Spirit soaring tall facing left, layered liquid-crystal crescent waves wrapping a gleaming sapphire star core, delicate icy crown fin",
  },
  thuy_giot: {
    f1: "cute tiny buoyant light-blue soap/water bubble sprite bobbing facing left, crisp circular silhouette with bright cyan specular arc, cute shy eyes",
    f2: "smooth Hydro-Sphere sprite bouncing energetically facing left, orbiting ring of 3 smaller shiny droplets, faint indigo-cyan swirl inside body",
    f3: "regal Azure-Bubble Monarch hovering grand facing left, large glossy layered sapphire crown-bubble with radiant white-cyan core halo, sweeping twin splash ribbons",
  },
  thuy_ca_vang: {
    f1: "cute plump golden-orange-and-cyan little baby goldfish swimming facing left, flowing rounded tail fin, bright curious eyes, 1 bubble",
    f2: "graceful Blue-Carp jumping upward-left, shimmering sapphire-and-gold scales, wide sweeping ribbon pectoral fins, crisp arched swimming splash",
    f3: "majestic Dragon-Carp leaping dramatically vertical-diagonal facing left, nascent crystalline dragon whiskers and golden horn buds, billowing azure-and-gold koi tail plumes swirling a wave crest",
  },
  thuy_so: {
    f1: "cute small scalloped cyan clam resting slightly open facing left, ridged sapphire-white shell halves, shy peeking dark eyes and tiny cream pearl dot",
    f2: "armored Blue-Shell Guardian hovering open facing left, sturdy jagged ridged shell wings, gleaming glowing pearl core suspended inside",
    f3: "grand Sea-Pearl Sovereign floating wide open facing left, ornate carved golden-and-sapphire lotus clamshell throne displaying a radiant glowing cyan-white orb pearl surrounded by crystalline water rings",
  },
  thuy_su: {
    f1: "cute tiny pale-cyan drifting mist jellyfish floating facing left, translucent umbrella bell shape, 3 short wavy trailing tentacles, gentle eyes",
    f2: "graceful Crystal Jellyfish hovering taller facing left, faceted ice-blue bell glowing bright cyan inside, flowing braided ribbon tentacles trailing bubbles",
    f3: "regal Azure-Sea Matriarch soaring wide high facing left, grand glowing domed crystal-crown bell with golden rim runes, sweeping cascading aurora-cyan veil tentacles illuminating dark indigo depths",
  },
  thuy_vit: {
    f1: "cute tiny yellow-gold rain duckling standing facing left, fluffy warm golden feathers (NO green!), tiny bright sky-blue rain-hood hat, cute orange bill",
    f2: "spry Blue-Seagull/Duck gliding energetically facing left, crisp sapphire-and-white wings flared out, fluttering cyan sailor scarf, splashing droplet feet",
    f3: "proud Water-Bird Monarch standing tall with spread wings facing left, regal golden rain-crown crest, sweeping sapphire-and-white feathered wing-cloak, gleaming cyan wave ring beneath talons",
  },
  thuy_tuyet: {
    f1: "cute tiny round snowflake wisp floating facing left, crisp 6-pointed sky-white ice star silhouette, simple big dark friendly eyes, 1 frost speck",
    f2: "delicate Snow-Spirit hovering gracefully facing left, ornate layered hexagonal cyan crystal skirt, pointed frost tiara, swirling cold aura ring",
    f3: "majestic Frost-Star Sovereign floating tall facing left, colossal symmetrical multi-faceted glacier-star halo framing a radiant ice-white core crown, shimmering crystalline wing-points",
  },
  hoa_dom: {
    f1: "cute tiny flickering teardrop ember flame sprite bouncing facing left, bright yellow core shifting to warm orange tip, cheerful eyes, 1 spark",
    f2: "lively Living-Candle spirit standing upright facing left, carved stubby wax/obsidian holder base topped by a taller dancing bright golden-crimson flame head",
    f3: "regal Fire-Lantern King hovering grand facing left, ornate dark-obsidian and gold palace lantern cage blazing brilliantly inside with incandescent yellow-white solar flames and swirling ember ribbons",
  },
  hoa_ga: {
    f1: "cute fluffy round orange-red fire chick standing facing left, tiny yellow beak, tiny triangular fiery comb, stubby warm crimson wings",
    f2: "feisty Red Battle Rooster stepping forward facing left, larger blazing comb crest, sleek layered orange-gold wing feathers, sharp fierce bronze spurs",
    f3: "proud towering Phoenix-Rooster King crowing tall facing left, grand blazing solar crown comb, sweeping crimson-to-yellow wing fan wide open, curling golden fiery tail plumes",
  },
  hoa_bo: {
    f1: "cute compact glossy dark-red ember beetle crouched low facing left, glowing hot orange cracks along rounded shell, tiny neat antennae",
    f2: "sturdy Ash-Armor Beetle striding forward facing left, thick blackened obsidian plates splitting to reveal blazing magma vents, sturdy curved crimson horn",
    f3: "massive Flame-Shell King reared boldly facing left, heavy spiked volcanic-gold wing cases wide open glowing furnace orange inside, huge blazing horned crest",
  },
  hoa_soc: {
    f1: "cute chubby orange-brown fire squirrel sitting upright facing left, holding a tiny glowing ember pinecone with both paws, fluffy curled red-gold tail",
    f2: "nimble Flame-Rat/Squirrel darting forward facing left, sleek golden cheek stripes, bright blazing ember crest tail arcing behind back, glowing paw-caps",
    f3: "heroic Crimson Squirrel Boss leaping boldly upper-left, ornate obsidian-and-gold scarf sash, giant fiery glowing plume-tail blazing white-yellow, launching a large radiant fire-acorn orb",
  },
  hoa_than: {
    f1: "cute chunky smiling charcoal ember lump sitting facing left, dark obsidian blocky pebble body with glowing warm orange cracks and huge joyful smile",
    f2: "stout Big-Fire-Chunk brawler stepping boldly facing left, broader jagged glowing lava torso, stubby molten fists with small floating ember wisps",
    f3: "imposing Lava-Flame Giant hovering heavy facing left, towering cracked volcanic torso radiating blazing yellow-orange magma heart, heavy obsidian armor shoulders spouting roaring fire plumes",
  },
  hoa_ran_con: {
    f1: "cute sleek tiny ash-and-crimson baby snake coiled low facing left, dark charcoal back with warm orange diamond stripe, cute calm eyes",
    f2: "coiling Swift Crimson Viper rearing forward facing left, sleek flared ember hood collar, sharp glowing golden eyes, blazing orange tail rattle tip",
    f3: "fierce ascending Flame-Viper Sovereign arching vertically high facing left, wide ornate obsidian-and-gold flame hood blazing hot yellow edges, sweeping fiery S-coil body surrounded by jagged ember arcs",
  },
  tho_cat: {
    f1: "cute round golden-tan sand puff rolling slightly facing left, smooth dusty ochre sphere with gentle eyes, tiny sandy swirl tail tuft",
    f2: "energetic Small-Sandstorm sprite swirling taller facing left, crisp conical spinning dust body beneath cute rocky-amber brow plate, orbiting pebbles",
    f3: "grand hovering Desert-Elemental Spirit surging high facing left, massive tiered golden-ochre whirlwind torso ringed with floating ancient bronze runes, horned sandstone crest mask",
  },
  tho_kien: {
    f1: "cute hardworking small brown earth ant standing facing left, neat segmented sandstone-brown thorax, carrying 1 tiny tan pebble lightly above head",
    f2: "fierce Red-Brown Soldier Ant braced forward facing left, thicker bronze-armored carapace, oversized sharp jagged mandibles, glowing amber stripe on abdomen",
    f3: "imposing Ant-King of Earth reared upright boldly facing left, ornate carved stone-and-gold crown crest, massive twin armored shield-mandibles, heavy plated amber-veined thorax standing on spiked rock legs",
  },
  tho_cuc_dat: {
    f1: "cute lumpy tan-brown stone-potato sprout sitting snugly facing left, cute blinking amber eyes, 2 tiny dry root-hairs on top, stubby round bottom",
    f2: "sturdy Earth-Spirit lump standing upright facing left, thicker cracked rocky-brown arms emerging, glowing amber rune veins peeking between soil plates",
    f3: "noble Ancient Earth-Spirit guardian rising tall facing left, massive carved canyon-boulder shoulders crowned with glowing golden crystal clusters, sturdy stone-plated torso radiating warm amber light",
  },
  tho_chim_dat: {
    f1: "cute chubby warm-brown ground sparrow perched low facing left, strictly tan/ochre/bronze earth feathers (NO green!), round eyes, tiny beak",
    f2: "agile Brown Wind-Hawk banking forward facing left, sleek layered sandstone-and-amber wing feathers, crisp swept tail crest, swirling light dust arcs",
    f3: "majestic Earth-Hawk Sovereign soaring wide diagonally left, vast armored bronze-and-sandstone feathered wings tipped with golden dust-storms, horned earthen brow crest",
  },
  tho_te_con: {
    f1: "cute little sturdy tan baby rhino standing firmly facing left, smooth rounded hide, tiny cute bump horn on snout, stubby feet, cheerful eyes",
    f2: "spirited Small-Stone-Horn Rhino charging low facing left, thicker rocky brown shoulder bands, sharper angled stone nose horn, small dust puffs at hooves",
    f3: "heroic Earth-Horn Battle Rhino rearing strongly facing left, heavy carved bronze-and-slate plate armor along chest and back, strong forked amber-tipped stone horn, glowing dust aura",
  },
  tho_cao_cat: {
    f1: "cute tiny pale-sand desert fox sitting facing left, oversized triangular fennec-style ears, soft tan coat with warm amber inner ear glow, fluffy bushy tail",
    f2: "nimble Swift Sand-Fox bounding forward facing left, sleek desert scarf pattern of amber runes, sweeping golden-tan tail leaving crisp dust curl",
    f3: "regal Golden-Sand Spirit Fox soaring gracefully upper-left, tall elegant glowing-tipped ears, ornate bronze collar charm, massive fanned swirling golden-sandstone spirit tail",
  },
};
