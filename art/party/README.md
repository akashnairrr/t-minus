# Party mode art

The scrap bots, their power cell, its blast and the life hearts are low-poly models (`models.js`), rendered
with three.js in a headless browser and packed into the sheets in `components/party/`. To draw them again,
with Node, Python and Pillow:

```sh
npm install --prefix art/party --no-save three playwright
npx --prefix art/party playwright install chromium
node art/party/shoot.mjs
python art/party/pack.py
```
