// Generates lib/app-store-prices.ts from data/prices/*.csv, the "Prix actuel"
// exports of each product's price schedule in App Store Connect: Yumo Pro,
// the two Pro+ subscriptions and the three credit packs.
//
//   npm run build:prices
//
// Apple adjusts most of these prices on its own when exchange rates or taxes
// move (the export's last column), so re-export the CSV and rerun this
// whenever App Store Connect shows a change. The output is committed.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const SOURCES = resolve(here, '../data/prices');
const OUT = resolve(here, '../lib/app-store-prices.ts');

// App Store Connect names storefronts in the account's language, French here.
// A name missing from this map fails the run rather than dropping a country.
const ISO = {
  'États-Unis': 'US', Afghanistan: 'AF', 'Afrique du Sud': 'ZA', Albanie: 'AL',
  Algérie: 'DZ', Allemagne: 'DE', Angola: 'AO', Anguilla: 'AI',
  'Antigua-et-Barbuda': 'AG', 'Arabie saoudite': 'SA', Argentine: 'AR', Arménie: 'AM',
  Australie: 'AU', Autriche: 'AT', Azerbaïdjan: 'AZ', Bahamas: 'BS', Bahreïn: 'BH',
  Barbade: 'BB', Belgique: 'BE', Belize: 'BZ', Bénin: 'BJ', Bermudes: 'BM',
  Bhoutan: 'BT', Biélorussie: 'BY', Birmanie: 'MM', Bolivie: 'BO',
  'Bosnie-Herzégovine': 'BA', Botswana: 'BW', Brésil: 'BR', Brunéi: 'BN',
  Bulgarie: 'BG', 'Burkina Faso': 'BF', Cambodge: 'KH', Cameroun: 'CM', Canada: 'CA',
  'Cap-Vert': 'CV', Chili: 'CL', 'Chine continentale': 'CN', Chypre: 'CY',
  Colombie: 'CO', 'Corée du Sud': 'KR', 'Costa Rica': 'CR', 'Côte d’Ivoire': 'CI',
  Croatie: 'HR', Danemark: 'DK', Dominique: 'DM', Égypte: 'EG',
  'Émirats arabes unis': 'AE', Équateur: 'EC', Espagne: 'ES', Estonie: 'EE',
  Eswatini: 'SZ', Fidji: 'FJ', Finlande: 'FI', France: 'FR', Gabon: 'GA', Gambie: 'GM',
  Géorgie: 'GE', Ghana: 'GH', Grèce: 'GR', Grenade: 'GD', Guatemala: 'GT',
  'Guinée-Bissau': 'GW', Guyane: 'GY', Honduras: 'HN', 'Hong Kong': 'HK', Hongrie: 'HU',
  'Îles Caïmans': 'KY', 'Îles Salomon': 'SB', 'Îles Turques-et-Caïques': 'TC',
  'Îles Vierges britanniques': 'VG', Inde: 'IN', Indonésie: 'ID', Irak: 'IQ',
  Irlande: 'IE', Islande: 'IS', Israël: 'IL', Italie: 'IT', Jamaïque: 'JM', Japon: 'JP',
  Jordanie: 'JO', Kazakhstan: 'KZ', Kenya: 'KE', Kirghizistan: 'KG', Kosovo: 'XK',
  Koweït: 'KW', Laos: 'LA', Lettonie: 'LV', Liban: 'LB', Libéria: 'LR', Libye: 'LY',
  Lituanie: 'LT', Luxembourg: 'LU', Macao: 'MO', 'Macédoine du Nord': 'MK',
  Madagascar: 'MG', Malaisie: 'MY', Malawi: 'MW', Maldives: 'MV', Mali: 'ML',
  Malte: 'MT', Maroc: 'MA', Maurice: 'MU', Mauritanie: 'MR', Mexique: 'MX',
  Micronésie: 'FM', Moldavie: 'MD', Mongolie: 'MN', Monténégro: 'ME', Montserrat: 'MS',
  Mozambique: 'MZ', Namibie: 'NA', Naoero: 'NR', Népal: 'NP', Nicaragua: 'NI',
  Niger: 'NE', Nigéria: 'NG', Norvège: 'NO', 'Nouvelle-Zélande': 'NZ', Oman: 'OM',
  Ouganda: 'UG', Ouzbékistan: 'UZ', Pakistan: 'PK', Palaos: 'PW', Panama: 'PA',
  'Papouasie-Nouvelle-Guinée': 'PG', Paraguay: 'PY', 'Pays-Bas': 'NL', Pérou: 'PE',
  Philippines: 'PH', Pologne: 'PL', Portugal: 'PT', Qatar: 'QA',
  'République démocratique du Congo': 'CD', 'République dominicaine': 'DO',
  'République du Congo': 'CG', 'République tchèque': 'CZ', Roumanie: 'RO',
  'Royaume-Uni': 'GB', Russie: 'RU', Rwanda: 'RW', 'Saint-Christophe-et-Niévès': 'KN',
  'Saint-Vincent-et-les-Grenadines': 'VC', 'Sainte-Lucie': 'LC', Salvador: 'SV',
  'Sao Tomé-et-Principe': 'ST', Sénégal: 'SN', Serbie: 'RS', Seychelles: 'SC',
  'Sierra Leone': 'SL', Singapour: 'SG', Slovaquie: 'SK', Slovénie: 'SI',
  'Sri Lanka': 'LK', Suède: 'SE', Suisse: 'CH', Suriname: 'SR', Tadjikistan: 'TJ',
  Taïwan: 'TW', Tanzanie: 'TZ', Tchad: 'TD', Thaïlande: 'TH', Tonga: 'TO',
  'Trinité-et-Tobago': 'TT', Tunisie: 'TN', Turkménistan: 'TM', Turquie: 'TR',
  Ukraine: 'UA', Uruguay: 'UY', Vanuatu: 'VU', Venezuela: 'VE', Vietnam: 'VN',
  Yémen: 'YE', Zambie: 'ZM', Zimbabwe: 'ZW',
};

// File name in data/prices → exported constant.
const PRODUCTS = {
  pro: 'pro',
  'plus-monthly': 'plusMonthly',
  'plus-yearly': 'plusYearly',
  'credits-10': 'credits10',
  'credits-30': 'credits30',
  'credits-100': 'credits100',
};

function read(file) {
  const [header, ...rows] = readFileSync(resolve(SOURCES, `${file}.csv`), 'utf8').trim().split(/\r?\n/);
  // One-time purchases and subscriptions export different columns; both
  // carry the country first, the currency second and a "Prix" column.
  const column = header.split(',').indexOf('Prix');
  if (column === -1) throw new Error(`${file}.csv has no "Prix" column`);
  const prices = {};
  for (const row of rows) {
    const cells = row.split(',');
    const [name, currency] = cells;
    const code = ISO[name];
    if (!code) throw new Error(`no ISO code for storefront "${name}" — add it to ISO`);
    const amount = Number(cells[column]);
    if (!/^[A-Z]{3}$/.test(currency) || !(amount > 0)) {
      throw new Error(`unreadable price row in ${file}.csv: ${row}`);
    }
    prices[code] = [currency, amount];
  }
  return prices;
}

const tables = Object.entries(PRODUCTS).map(([file, name]) => {
  const prices = read(file);
  const lines = Object.keys(prices)
    .sort()
    .map((code) => `    ${code}: ['${prices[code][0]}', ${prices[code][1]}],`)
    .join('\n');
  console.log(`${name}: ${Object.keys(prices).length} storefronts, US ${prices.US?.join(' ')}`);
  return `  ${name}: {\n${lines}\n  },`;
});

const body = `// GENERATED by scripts/build-prices.mjs from data/prices/*.csv — do not edit
// by hand. Each product's price in each App Store storefront, as
// [ISO 4217 currency, amount], keyed by ISO 3166 country code.
export type StoreProduct = ${Object.values(PRODUCTS).map((n) => `'${n}'`).join(' | ')};

export const STORE_PRICES: Record<StoreProduct, Record<string, readonly [string, number]>> = {
${tables.join('\n')}
};

/** Yumo Pro's table, the one most of the site quotes. */
export const APP_STORE_PRICES = STORE_PRICES.pro;
`;

writeFileSync(OUT, body, 'utf8');
