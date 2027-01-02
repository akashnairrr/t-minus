# Party mode art

Low-poly models in the rocket's paint (`lib.js`), rendered with three.js in a headless browser and saved as sheets in
`components/party/`: the Stowaways (`stowaways.js`), and the power cell, its blast and the life hearts (`models.js`).

```sh
npm install --prefix art/party --no-save three playwright
npx --prefix art/party playwright install chromium
node art/party/shoot.mjs
python art/party/pack.py
```

`shoot.mjs` writes the Stowaways' sheet itself, and stops if an ear, horn or hat would poke out of a helmet. The rest
it leaves in `raw/` for `pack.py`, which needs Pillow. Set `CHROMIUM` to use a Chromium you already have.
