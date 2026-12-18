import { CITY_RECORDS } from './cityRecords.ts';
import { CLASSICAL_RECORDS, RNB_RECORDS } from './additionalRecords.ts';

// Covers and titles shared by the radio and the 3D workspace.
export const RECORDS = {
  "Modal Soul": {
    hl: "Modal Soul", artist: "Nujabes", year: "2005",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/79/7e/a1/797ea11f-b90c-c4c5-f874-6a6ccd2c22a7/HPD5.jpg/600x600bb.jpg",
  },
  "Metaphorical Music": {
    hl: "Metaphorical Music", artist: "Nujabes", year: "2003",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f3/20/32/f3203208-39f4-3d87-2bfb-918d7593bc38/HPD4.jpg/600x600bb.jpg",
  },
  "Luv(sic) Hexalogy": {
    hl: "Luv(sic) Hexalogy", artist: "Nujabes ft. Shing02", year: "2015",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/cf/cb/2b/cfcb2b72-c7a5-b4af-e227-46d341a3e3f2/Luv_sic_Hexjaket.jpg/600x600bb.jpg",
  },
  "Samurai Champloo OST": {
    hl: "Samurai Champloo OST", artist: "Nujabes, Fat Jon", year: "2004",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/be/59/2b/be592b54-496f-bd59-9e46-49fa2f45a717/VICL-61411.jpg/600x600bb.jpg",
  },
  "Donuts": {
    hl: "Donuts", artist: "J Dilla", year: "2006",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/63/d3/c5/63d3c537-ac30-86e7-8e69-8a03a5346209/792.jpg/600x600bb.jpg",
  },
  "Midnight Marauders": {
    hl: "Midnight Marauders", artist: "A Tribe Called Quest", year: "1993",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/d1/90/11/d1901153-4595-7f2f-12d2-661be9eef883/012414149022.jpg/600x600bb.jpg",
  },
  "Madvillainy": {
    hl: "Madvillainy", artist: "Madvillain", year: "2004",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/2d/33/99/2d33992f-4550-269a-bab2-a2558996e5c3/816.jpg/600x600bb.jpg",
  },
  "Reachin'": {
    hl: "Reachin'", artist: "Digable Planets", year: "1993",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/3c/d5/2a/3cd52ad4-e011-49df-5981-2a05ee1543cb/13UABIM59289.rgb.jpg/600x600bb.jpg",
  },
  "400": {
    hl: "400", artist: "Shing02", year: "2001",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/ad/fe/f1/adfef1e9-cf7f-f317-3aaa-0b881c59cdc6/4935228989751_cover.jpg/600x600bb.jpg",
  },
  "Jazzmatazz Vol.1": {
    hl: "Jazzmatazz Vol.1", artist: "Guru", year: "1993",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/20/8a/1c/208a1c15-f7fd-1cb2-f214-c6d17370da44/00094632199850.rgb.jpg/600x600bb.jpg",
  },
  "3 Feet High and Rising": {
    hl: "3 Feet High and Rising", artist: "De La Soul", year: "1989",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/17/43/a2/1743a2ab-0630-6527-cca5-a73d855df4a1/810098505963.png/600x600bb.jpg",
  },
  "Resurrection": {
    hl: "Resurrection", artist: "Common", year: "1994",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music/e4/bd/c7/mzi.fujtrbic.jpg/600x600bb.jpg",
  },
  "Hundred Eight Stars": {
    hl: "Hundred Eight Stars", artist: "Fat Jon", year: "2009",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music/07/ab/4f/mzi.rhbvbxyd.jpg/600x600bb.jpg",
  },
  "A Son of the Sun": {
    hl: "A Son of the Sun", artist: "Uyama Hiroto", year: "2008",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music62/v4/d6/69/de/d669de9f-5a64-6368-1ea9-0ed8840c1e5a/uyamahirotodata_2.jpg/600x600bb.jpg",
  },
  "Illmatic": {
    hl: "Illmatic", artist: "Nas", year: "1994",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b9/eb/cc/b9ebccbc-5ba4-2cdb-5332-b065739abd9a/886444567619.jpg/600x600bb.jpg",
  },
  ...CITY_RECORDS,
  ...CLASSICAL_RECORDS,
  ...RNB_RECORDS,
} as const;

export type RecordTitle = keyof typeof RECORDS;
