// All coordinates are pixels on the 1920x1080 source artwork.
export const ART_W = 1920
export const ART_H = 1080
const DIAG = Math.sqrt(ART_W ** 2 + ART_H ** 2) / Math.SQRT2

export type Point = [number, number]

export const px = (x: number) => `${(x / ART_W) * 100}%`
export const py = (y: number) => `${(y / ART_H) * 100}%`
export const pr = (r: number) => `${(r / DIAG) * 100}%`

export const polygon = (points: Point[]) =>
  `polygon(${points.map(([x, y]) => `${px(x)} ${py(y)}`).join(', ')})`

export const circle = (x: number, y: number, r: number) =>
  `circle(${pr(r)} at ${px(x)} ${py(y)})`

// Soft-edged circular mask so animated copies blend into the background.
export const softMask = (x: number, y: number, r: number) =>
  `radial-gradient(ellipse ${px(r)} ${py(r)} at ${px(x)} ${py(y)}, black 60%, transparent 100%)`

export type Gift = {
  id: string
  label: string
  title: string
  message: string
  points: Point[]
  origin: Point
  special?: boolean
}

// Back gifts first so front gifts render on top.
export const GIFTS: Gift[] = [
  {
    id: 'green-left',
    label: '綁著金色緞帶的綠色禮物',
    title: '溫馨的夜晚',
    message: '暖暖的襪子、劈啪作響的爐火，還有一遍又一遍重播的最愛節日電影。',
    points: [[692, 826], [730, 806], [786, 806], [830, 822], [830, 964], [722, 964], [716, 880], [700, 884]],
    origin: [760, 964],
  },
  {
    id: 'brown',
    label: '綁著棕色緞帶的牛皮紙禮物',
    title: '手作餅乾',
    message: '一整罐剛出爐、還帶著餘溫的薑餅和糖霜餅乾。',
    points: [[1088, 816], [1132, 794], [1182, 798], [1226, 822], [1224, 878], [1186, 876], [1186, 966], [1098, 966]],
    origin: [1156, 966],
    special: true,
  },
  {
    id: 'white-tall',
    label: '綁著紅色緞帶的白色禮物',
    title: '下雪天的願望',
    message: '新鮮的白雪、一場打雪仗，再來一杯加滿棉花糖的熱可可。',
    points: [[816, 800], [848, 780], [906, 778], [944, 796], [942, 884], [890, 884], [888, 972], [826, 972]],
    origin: [880, 972],
  },
  {
    id: 'striped',
    label: '紅白條紋禮物',
    title: '拐杖糖的歡樂',
    message: '一份甜甜的薄荷條紋小禮物，送給你最愛的人一起分享。',
    points: [[976, 840], [1014, 820], [1062, 822], [1104, 844], [1100, 970], [1048, 970], [1048, 886], [976, 884]],
    origin: [1040, 970],
  },
  {
    id: 'yellow-left',
    label: '綁著綠色緞帶的黃色小禮物',
    title: '一點小陽光',
    message: '願新的一年為你帶來明亮的早晨和閃閃發光的美好時刻。',
    points: [[600, 892], [638, 868], [692, 866], [710, 878], [722, 972], [612, 988]],
    origin: [662, 988],
  },
  {
    id: 'green-right',
    label: '綁著黃色緞帶的綠色禮物',
    title: '常青好運',
    message: '好運就像聖誕松樹一樣，一整年都常保青翠。',
    points: [[1184, 878], [1228, 860], [1278, 866], [1310, 888], [1300, 988], [1180, 980]],
    origin: [1244, 988],
  },
  {
    id: 'yellow-front',
    label: '綁著白色緞帶的黃色大禮物',
    title: '最好的禮物',
    message: '是我們在一起的時光。聖誕快樂，謝謝你在這裡。',
    points: [[886, 886], [934, 868], [994, 868], [1050, 888], [1048, 990], [888, 990]],
    origin: [968, 990],
  },
]

export const ORNAMENTS: { x: number; y: number; r: number }[] = [
  { x: 940, y: 242, r: 16 },
  { x: 988, y: 270, r: 16 },
  { x: 891, y: 343, r: 19 },
  { x: 1023, y: 353, r: 20 },
  { x: 838, y: 438, r: 21 },
  { x: 956, y: 456, r: 21 },
  { x: 1081, y: 436, r: 20 },
  { x: 781, y: 556, r: 22 },
  { x: 891, y: 541, r: 22 },
  { x: 1027, y: 566, r: 22 },
  { x: 1134, y: 546, r: 22 },
  { x: 732, y: 670, r: 24 },
  { x: 848, y: 686, r: 23 },
  { x: 967, y: 659, r: 24 },
  { x: 1076, y: 687, r: 23 },
  { x: 1186, y: 666, r: 23 },
  { x: 675, y: 791, r: 24 },
  { x: 792, y: 782, r: 24 },
  { x: 1025, y: 795, r: 24 },
  { x: 1144, y: 777, r: 23 },
  { x: 1244, y: 793, r: 24 },
]

export const CANDY_CANES: Point[] = [
  [906, 420],
  [1064, 512],
  [800, 634],
  [1172, 746],
]

export const TREE_STARS: Point[] = [
  [1021, 410],
  [960, 516],
  [905, 623],
  [1081, 737],
]

export const SKY_STARS: Point[] = [
  [345, 140], [775, 155], [1145, 155], [1575, 140],
  [145, 315], [445, 365], [1475, 365], [1775, 315],
  [295, 585], [1625, 585],
  [155, 845], [555, 865], [1365, 865], [1765, 845],
]

export const LIGHTS: Point[] = [
  [862, 459], [884, 454], [906, 450], [928, 445], [948, 440], [970, 431],
  [991, 421], [1013, 410], [1035, 398], [1056, 386], [1074, 375],
  [766, 724], [793, 723], [820, 722], [847, 720], [874, 718], [901, 715],
  [928, 711], [955, 706], [982, 700], [1009, 693], [1036, 684], [1063, 674],
  [1090, 663], [1118, 651], [1145, 639], [1168, 628],
]

export const HOLLY_CORNERS = [
  { id: 'tl', points: [[0, 0], [260, 0], [260, 195], [0, 195]] as Point[], origin: [0, 0] as Point },
  { id: 'tr', points: [[1660, 0], [1920, 0], [1920, 195], [1660, 195]] as Point[], origin: [1920, 0] as Point },
  { id: 'bl', points: [[0, 900], [245, 900], [245, 1080], [0, 1080]] as Point[], origin: [0, 1080] as Point },
  { id: 'br', points: [[1675, 900], [1920, 900], [1920, 1080], [1675, 1080]] as Point[], origin: [1920, 1080] as Point },
]
