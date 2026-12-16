# Ziwei Doushu Star & Four Transformations Reference (`ziwei-doushu-star-reference`)

Structured, machine-readable JSON datasets and Node.js lookup utilities for classical **Ziwei Doushu (紫微斗數 / 紫微斗数)** reference tables:

- **14 Major Stars (十四主星)** — Traditional Chinese, Japanese, and English names, Five Elements (五行), and Ziwei/Tianfu group classification.
- **12 Palaces (十二宮)** — Classical palace sequence and domains in Traditional Chinese and Japanese.
- **Ten Heavenly Stems Four Transformations (十天干四化表)** — Standard classical mapping (`化祿 / 化權 / 化科 / 化忌`) for all 10 stems (`甲` through `癸`).

Published as an open reference companion to [ZiweiHome 紫微家](https://ziweihome.com/zh-hant) ([繁中免費排盤](https://ziweihome.com/zh-hant/paipan) / [日本語無料命盤作成](https://ziweihome.com/ja/paipan)).

## Usage

Requires Node.js 18+.

```bash
node --test
```

```js
import { getFourTransformations, findMajorStar } from './src/index.mjs';

console.log(getFourTransformations('甲'));
// { stem: '甲', lu: '廉貞', quan: '破軍', ke: '武曲', ji: '太陽' }

console.log(findMajorStar('紫微'));
```

## Datasets Included

- `data/major-stars.json` — 14 major stars with element, yin-yang, group (`北斗` / `南斗` / `中天`), and zh-Hant / ja / en labels.
- `data/palaces.json` — 12 classical palaces with zh-Hant, ja, and en terminology.
- `data/four-transformations.json` — Standard ten-stem Four Transformations lookup table.

## License

MIT
