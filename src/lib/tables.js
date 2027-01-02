// Every generated table the pages can ask for by name: <DataTable name="crops" />. The rows come from src/data, which the game's
// catalogs write; nothing here types a game number. Columns are [heading, row => text]. `icon` gives a row's picture from the game
// (shown in a first column) and `cellIcons` a small picture for the cell under a heading.
import { money, duration, count, list, size, materials } from './format.js';

const files = import.meta.glob('../data/*.json', { eager: true, import: 'default' });
export const data = Object.fromEntries(
  Object.entries(files).map(([path, value]) => [path.replace(/^.*\/(.*)\.json$/, '$1'), value]),
);

const level = (value) => (value == null ? '' : `${value}`);
const yes = (value) => (value ? 'Yes' : '');
const townGood = (id) => data.market.town.goods.find((g) => g.id === id);
// A Sprinkler or Stock Trading PC is upgraded where it stands, for the difference between two levels' prices and ingredients.
const upgradeStep = (piece, fromID, toID, to) => {
  const [from, next] = [fromID, toID].map((id) => data.decorations.find((d) => d.id === id));
  const held = (name) => from.materials.find((m) => m.name.replace(/s$/, '') === name.replace(/s$/, ''))?.count ?? 0;
  return {
    piece,
    to: `Level ${to}`,
    icon: next.icon,
    price: next.cost - from.cost,
    materials: next.materials.map((m) => ({ ...m, count: m.count - held(m.name) })).filter((m) => m.count > 0),
  };
};
const decorationGood = (r) => data.market.town.goods.find((g) => g.id.startsWith(`decoration:${r.id}:`));

export const tables = {
  crops: {
    rows: () => data.crops,
    icon: (r) => r.icon,
    columns: [
      ['Crop', (r) => r.name],
      ['Unlock level', (r) => level(r.unlockLevel)],
      ['Unlock cost', (r) => money(r.unlockPrice)],
      ['Planting cost (per tile)', (r) => money(r.seedPrice)],
      ['Sells for', (r) => money(r.sellValue)],
      ['Grows in', (r) => duration(r.growSeconds)],
    ],
  },
  'fruit-trees': {
    rows: () => data['fruit-trees'],
    icon: (r) => r.icon,
    cellIcons: { 'Basket sells for': (r) => r.basketIcon },
    columns: [
      ['Tree', (r) => r.name],
      ['Unlock level', (r) => level(r.unlockLevel)],
      ['Unlock cost', (r) => money(r.unlockPrice)],
      ['Planting cost (each)', (r) => money(r.cost)],
      ['Basket sells for', (r) => money(r.basketValue)],
      ['Ripens in', (r) => duration(r.ripenSeconds)],
      ['Most of a kind', (r) => count(r.limit)],
    ],
  },
  buildings: {
    rows: () => data.buildings,
    icon: (r) => r.icon,
    columns: [
      ['Building', (r) => r.name],
      ['Unlock level', (r) => level(r.unlockLevel)],
      ['Unlock price', (r) => money(r.cost)],
      ['Ingredients for each', (r) => materials(r.materials)],
      ['Unlocked at', (r) => r.soldAt ?? 'From the start'],
      ['Sells back for', (r) => money(townGood(`building:${r.id}`)?.storagePrice, { zero: '' })],
      ['Size (tiles)', (r) => size(r.width, r.height)],
      ['Most you can build', (r) => count(r.limit)],
      ['What it does', (r) => r.purpose],
    ],
  },
  'workshop-levels': {
    rows: () => data.buildings.filter((r) => r.levelCosts),
    icon: (r) => r.icon,
    columns: [
      ['Workshop', (r) => r.name],
      ['To Level 2', (r) => money(r.levelCosts[0])],
      ['To Level 3', (r) => money(r.levelCosts[1])],
      ['To Level 4', (r) => money(r.levelCosts[2])],
      ['To Level 5', (r) => money(r.levelCosts[3])],
      ['To Level 6', (r) => money(r.levelCosts[4])],
    ],
  },
  'home-upgrades': {
    rows: () => data['home-upgrades'].homes,
    icon: (r) => r.icon,
    columns: [
      ['Building', (r) => r.buildingName],
      ['Upgrade', (r) => `Level ${r.level}`],
      ['Unlock level', (r) => level(r.unlockLevel)],
      ['Cost', (r) => money(r.cost)],
      ['Materials', (r) => materials(r.materials)],
      ['Animals it holds', (r) => `${r.holdsBefore} → ${r.holdsAfter}`],
    ],
  },
  livestock: {
    rows: () => data.animals.livestock,
    icon: (r) => r.icon,
    cellIcons: { Baby: (r) => r.babyIcon, Gives: (r) => r.givesIcon },
    columns: [
      ['Animal', (r) => r.name],
      ['Baby', (r) => r.babyName],
      ['Lives in', (r) => r.home],
      ['Grows up in', (r) => duration(r.growSeconds)],
      ['Gives', (r) => r.gives ?? 'Nothing'],
      ['Every', (r) => duration(r.giveSeconds)],
      ['Sells for', (r) => money(r.givesValue ?? r.salePrice, { zero: '' })],
      ['Collect with', (r) => r.tool ?? ''],
    ],
  },
  'animal-colors': {
    rows: () => data.animals.livestock,
    icon: (r) => r.icon,
    columns: [
      ['Animal', (r) => r.name],
      ['Colors', (r) => list(r.colors)],
    ],
  },
  fish: {
    rows: () => data.fish.fish,
    icon: (r) => r.icon,
    columns: [
      ['Fish', (r) => r.name],
      ['Rarity', (r) => r.rarity],
      ['Lives in', (r) => r.livesIn],
      ['Sells for', (r) => `${money(r.minPrice)} to ${money(r.maxPrice)}`],
    ],
  },
  caveFish: {
    rows: () => data.fish.cave.fish,
    icon: (r) => r.icon,
    columns: [
      ['Fish', (r) => r.name],
      ['Biome', (r) => r.biome],
      ['Rarity', (r) => r.rarity],
      ['Sells for', (r) => `${money(r.minPrice)} to ${money(r.maxPrice)}`],
    ],
  },
  caveQuests: {
    rows: () => data.quests.questBoard.caveQuests,
    icon: (r) => r.fishIcon,
    cellIcons: { 'Lost animal': (r) => r.animalIcon },
    columns: [
      ['Biome', (r) => r.biome],
      ['Cave fish', (r) => r.fish],
      ['Lost animal', (r) => r.animal],
      ['Rescue building', (r) => `${r.building} (Level ${r.buildingUnlockLevel})`],
    ],
  },
  caveLostAnimals: {
    rows: () => data.cave.lostAnimals,
    icon: (r) => r.icon,
    columns: [
      ['Biome', (r) => r.biome],
      ['Lost animal', (r) => r.animal],
      ['Sent to', (r) => r.home],
    ],
  },
  rarities: {
    rows: () => data.fish.rarities,
    columns: [
      ['Rarity', (r) => r.name],
      ['Bites from level', (r) => level(r.fishFromLevel)],
      ['Kinds of fish', (r) => count(r.species)],
      ['Typical 2-star fish sells for', (r) => money(r.fishValue)],
    ],
  },
  ores: {
    rows: () => data.mining.ores,
    icon: (r) => r.icon,
    cellIcons: { 'Made into': (r) => r.productIcon },
    columns: [
      ['Ore', (r) => r.name],
      ['Vein', (r) => r.vein],
      ['Pieces per vein', (r) => (r.piecesPerVeinMax > r.piecesPerVein ? `${r.piecesPerVein} to ${r.piecesPerVeinMax}` : count(r.piecesPerVein))],
      ['Each sells for', (r) => money(r.value)],
      ['Made into', (r) => r.product],
      ['Where', (r) => r.madeAt],
      ['Recipe', (r) => (r.product ? `${r.piecesPerProduct} + ${r.coalPerProduct ?? 1} Coal → 1 in ${duration(r.seconds ?? (r.minutes * 60))}` : '')],
      ['Sells for', (r) => money(r.productValue, { zero: '' })],
    ],
  },
  rocks: {
    rows: () => data.mining.rocks,
    icon: (r) => r.icon,
    columns: [
      ['Rock or vein', (r) => r.name],
      ['Gives', (r) => `${r.givesMax > r.gives ? `${r.gives} to ${r.givesMax}` : count(r.gives)} ${r.what === 'Stone' ? 'Stones' : r.what}`],
    ],
  },
  recipes: {
    rows: () => data.recipes,
    icon: (r) => r.icon,
    cellIcons: { From: (r) => r.inputIcon },
    columns: [
      ['Makes', (r) => (r.outputCount > 1 ? `${r.outputCount} ${r.output}` : r.output)],
      ['Workshop', (r) => r.building],
      ['From', (r) => `${r.inputCount} ${r.input}` + (r.extraInput ? ` and ${r.extraInputCount} ${r.extraInput}` : '')],
      ['Takes', (r) => duration(r.seconds)],
      ['Each sells for', (r) => money(r.outputValue)],
      ['Unlock level', (r) => level(r.unlockLevel)],
      ['Unlocked at', (r) => r.soldAt ?? 'Comes with the workshop'],
      ['Unlock price', (r) => (r.unlockPrice == null ? '' : money(r.unlockPrice))],
    ],
  },
  decorations: {
    rows: () => data.decorations.filter((r) => r.soldAt),
    icon: (r) => r.icon,
    columns: [
      ['Decoration', (r) => r.name],
      ['Unlock price', (r) => money(r.cost)],
      ['Ingredients for each', (r) => materials(r.materials)],
      ['Unlocked at', (r) => r.soldAt],
      ['Sells back for', (r) => money(decorationGood(r)?.storagePrice, { zero: '' })],
      ['Size (tiles)', (r) => size(r.width, r.height)],
      ['Looks', (r) => count(r.looks)],
      ['Does', (r) => r.effect ?? ''],
    ],
  },
  'piece-upgrades': {
    rows: () => [
      upgradeStep('Sprinkler', 'smallSprinkler', 'sprinkler', 2),
      upgradeStep('Sprinkler', 'sprinkler', 'bigSprinkler', 3),
      upgradeStep('Stock Trading PC', 'retroPC', 'upgradedPC', 2),
      upgradeStep('Stock Trading PC', 'upgradedPC', 'modernPC', 3),
    ],
    icon: (r) => r.icon,
    columns: [
      ['Piece', (r) => r.piece],
      ['To', (r) => r.to],
      ['Price', (r) => money(r.price)],
      ['Ingredients', (r) => materials(r.materials)],
    ],
  },
  'town-shops': {
    rows: () => data.market.town.shops,
    columns: [
      ['Shop', (r) => r.name],
      ['Sells', (r) => list(r.sells)],
    ],
  },
  'skin-prices': {
    rows: () => data.market.skinPrices,
    columns: [
      ['Skins for', (r) => r.group],
      ['Common (Gems)', (r) => count(r.common)],
      ['Rare (Gems)', (r) => count(r.rare)],
      ['Epic (Gems)', (r) => count(r.epic)],
      ['Legendary (Gems)', (r) => count(r.legendary)],
    ],
  },
  paths: {
    rows: () => data.terrain.paths,
    columns: [
      ['Path', (r) => r.name],
      ['Unlock price', (r) => money(data.market.town.goods.find((g) => g.id.startsWith('cover:') && g.name === r.name)?.price ?? 0)],
      ['Price per tile', (r) => money(r.cost)],
      ['Looks', (r) => list(r.looks)],
    ],
  },
  trees: {
    rows: () => data.terrain.trees,
    icon: (r) => r.icon,
    columns: [
      ['Tree', (r) => r.name],
      ['Colors', (r) => list(r.colors)],
      ['Grows wild', (r) => yes(r.wild)],
      ['Logs from a wild one', (r) => (r.wild ? `${r.logsMin} to ${r.logsMax}` : '')],
    ],
  },
  'tool-upgrades': {
    rows: () => data.tools.flatMap((tool) => tool.upgrades.map((u) => ({ ...u, tool: tool.name }))),
    icon: (r) => r.icon,
    columns: [
      ['Tool', (r) => r.tool],
      ['Level', (r) => `Level ${r.level} · ${r.tier}`],
      ['Ready at', (r) => `${count(r.uses)} ${r.usesName}`],
      ['Fee', (r) => money(r.fee)],
      ['Paid at', (r) => r.shop],
      ['What it does', (r) => list(r.effects, '; ')],
    ],
  },
  tools: {
    rows: () => data.tools,
    icon: (r) => r.icon,
    columns: [
      ['Tool', (r) => r.name],
      ['Gathers', (r) => r.gathers],
    ],
  },
  caveZones: {
    rows: () => data.cave.zones,
    columns: [
      ['Levels', (r) => `${r.first} to ${r.last}`],
      ['Biome', (r) => r.name],
      ['Room', (r) => `${r.roomSize}×${r.roomSize} tiles`],
      ['Liquid', (r) => (r.liquid ? `${r.liquid}: ${r.layout.charAt(0).toLowerCase()}${r.layout.slice(1)}` : 'None')],
      ['Ore veins', (r) => list(r.veinOres)],
    ],
  },
  caveHealth: {
    rows: () => data.cave.zones,
    columns: [
      ['Biome', (r) => r.name],
      ['Health vs farm', (r) => `${r.healthPercent}%`],
      ['Small rock', (r) => count(r.smallHealth)],
      ['Medium rock', (r) => count(r.mediumHealth)],
      ['Big rock', (r) => count(r.bigHealth)],
      ['Ore veins', (r) => count(r.veinHealth)],
    ],
  },
  caveRooms: {
    rows: () => data.cave.rooms,
    columns: [
      ['Room', (r) => `${r.roomSize}×${r.roomSize} tiles`],
      ['Biomes', (r) => (r.biomes.length > 2 ? `${r.biomes[0]} to ${r.biomes[r.biomes.length - 1]}` : list(r.biomes))],
      ['Rocks and veins', (r) => count(r.things)],
      ['Plain rocks', (r) => `${r.plainMin} to ${r.plainMax}`],
      ['Small', (r) => r.small],
      ['Medium', (r) => r.medium],
      ['Big', (r) => r.big],
    ],
  },
  cavePlannedVeins: {
    rows: () => data.cave.plannedVeins,
    columns: [
      ['Level', (r) => count(r.level)],
      ['Biome', (r) => r.biome],
      ['Veins', (r) => r.veins.join(', ')],
    ],
  },
  caveRocks: {
    rows: () => data.cave.rocks,
    columns: [
      ['Rock', (r) => r.name],
      ['Gives', (r) => r.drop],
    ],
  },
  caveDamage: {
    rows: () => data.cave.damage,
    columns: [
      ['Pickaxe', (r) => `Level ${r.level} · ${r.tier}`],
      ['Health taken off a swing', (r) => count(r.damage)],
    ],
  },
  pets: {
    rows: () => data.animals.pets.gallery,
    icon: (r) => r.icon,
    columns: [
      ['Pet', (r) => r.name],
      ['Kind', (r) => r.kind],
    ],
  },
  'animal-produce': {
    rows: () => data.animals.produceXP,
    icon: (r) => r.icon,
    columns: [
      ['Item', (r) => r.item],
      ['From', (r) => r.from],
      ['Collect with', (r) => r.tool],
    ],
  },
  'pet-crop-rush': {
    rows: () => data.animals.pets.cropRushTable,
    columns: [
      ['Time the pet has spent on crop tiles in a row', (r) => r.dwell],
      ['Chance each second that the crop under it ripens', (r) => r.chance],
    ],
  },
  'fish-rarity-details': {
    rows: () => data.fish.rarities,
    columns: [
      ['Rarity', (r) => r.name],
      ['Color', (r) => r.colorName],
      ['Time on the fish to catch it', (r) => `${r.fillSeconds} s`],
    ],
  },
  'fish-spawn-odds': {
    rows: () => data.fish.spawnOdds,
    columns: [
      ['Your level', (r) => r.levels],
      ['Common', (r) => r.common],
      ['Uncommon', (r) => r.uncommon],
      ['Rare', (r) => r.rare],
      ['Epic', (r) => r.epic],
      ['Legendary', (r) => r.legendary],
    ],
  },
  'fish-difficulty': {
    rows: () => data.fish.rarities,
    columns: [
      ['Rarity', (r) => r.name],
      ['Time on the fish to fill the bar', (r) => `${r.fillSeconds} s`],
      ['Speed against a Common fish', (r) => `${r.speedVsCommon} times`],
    ],
  },
  'fish-stars': {
    rows: () => data.fish.stars.rows,
    columns: [
      ['Stars', (r) => `${r.stars}`],
      ...data.fish.stars.rows[0].shareByRodLevel.map((_, i) => [`Rod level ${i + 1}`, (r) => r.shareByRodLevel[i]]),
      ['Price', (r) => `${r.priceFactor} times`],
      ['Size drawn', (r) => `${r.sizeFactor} times`],
    ],
  },
  'fish-old-weights': {
    rows: () => data.fish.stars.rows,
    columns: [
      ['Heavier than this share of its kind', (r) => r.oldWeightHeavierThan],
      ['Stars', (r) => `${r.stars}`],
    ],
  },
  'fish-star-income': {
    rows: () => data.fish.stars.averagePricePercentByRodLevel.map((percent, i) => ({ level: i + 1, percent })),
    columns: [
      ['Fishing Rod level', (r) => `${r.level}`],
      ["Average fish sells for, against its kind's 2-star price", (r) => `${r.percent}%`],
    ],
  },
  'firefly-colors': {
    rows: () => data.world.fireflies.colors,
    columns: [
      ['Glow of a colored firefly', (r) => r.glow],
      ['Chance', (r) => r.chance],
      ['Chance a night has at least one', (r) => r.nightlyChance],
    ],
  },
  'darkness-timeline': {
    rows: () => data.world.dayNight.timeline,
    columns: [
      ['Farm time', (r) => r.time],
      ['How dark', (r) => r.state],
    ],
  },
  'rain-timeline': {
    rows: () => data.world.weather.rainTimeline,
    columns: [
      ['Farm time', (r) => r.time],
      ['Rain', (r) => r.state],
    ],
  },
  levels: {
    rows: () => data.levels,
    columns: [
      ['Level', (r) => level(r.level)],
      ['Total XP', (r) => count(r.xpToReach)],
      ['XP to next', (r) => (r.xpToNext == null ? 'Top level' : count(r.xpToNext))],
      ['Farmland', (r) => count(r.farmland)],
      ['Unlocks', (r) => list([
        ...r.crops, ...r.fruitTrees, ...r.buildings,
        ...r.recipes.map((name) => `${name} recipe`),
        ...r.homeUpgrades.map((name) => `${name} upgrade`),
        ...r.fishRarities.map((name) => `${name} fish`),
        r.rarerFish ? 'Rarer fish more often' : '',
      ])],
    ],
  },
};

/** Rows of a table, optionally only those whose `field` equals `value`. */
export function rowsOf(name, field, value) {
  const table = tables[name];
  if (!table) throw new Error(`No table named ${name}`);
  const rows = table.rows();
  return field ? rows.filter((row) => `${row[field]}` === `${value}`) : rows;
}

/** One value from a data file by a dotted path, such as "world.daysPerSeason" or "buildings.chickenCoop.cost". */
export function fact(path) {
  const [file, ...keys] = path.split('.');
  let value = data[file];
  for (const key of keys) {
    if (Array.isArray(value)) value = value.find((row) => row.id === key || row.name === key);
    else value = value?.[key];
    if (value === undefined) throw new Error(`No fact at ${path}`);
  }
  return value;
}

export const formats = { money, duration, count, list, size, materials };
