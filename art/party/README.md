# Party mode art

Two kinds, both saved as sheets in `components/party/`.

**The Stowaways** (`stowaways.py`) are 3D animals in glasses, moustaches and hats, in space suits, modelled and
rendered by Blender 5 in the rocket's low-poly style and colours. The script sizes each head to its helmet, and stops if an ear, horn or hat would poke out of
the glass. Names after the `--` render only those, and `--to` saves somewhere else, for trying a change.

```sh
blender -b --factory-startup -P art/party/stowaways.py
blender -b --factory-startup -P art/party/stowaways.py -- Cat Fox --to try.webp
```

**The power cell, its blast and the life hearts** are low-poly models (`models.js`) rendered with three.js in a
headless browser. Packing them needs Python and Pillow. Set `CHROMIUM` to use a Chromium you already have.

```sh
npm install --prefix art/party --no-save three playwright
npx --prefix art/party playwright install chromium
node art/party/shoot.mjs
python art/party/pack.py
```
