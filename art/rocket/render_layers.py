"""Renders every rocket part in every grade as its own transparent layer, all from the same camera.
Usage: python render_layers.py OUT_DIR   (needs bpy; then run pack.py)
"""
import os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
RES = 1400
out = sys.argv[1]
os.makedirs(out, exist_ok=True)

jobs = []
for tier in (1, 2, 3):
    for part in ('booster', 'fuel', 'power', 'life', 'nav', 'nose'):
        jobs.append((f'{part}-{tier}', f'{part}:{tier}', {}))
    for side in ('back', 'front'):
        jobs.append((f'fins-{side}-{tier}', f'fins:{tier}', {'FINS': side}))


def render(job):
    name, spec, env = job
    cmd = [sys.executable, os.path.join(HERE, 'rocket.py'), '--', os.path.join(out, name + '.png'), spec, str(RES)]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, env={**os.environ, **env})
    print('rendered', name, flush=True)


with ThreadPoolExecutor(max_workers=2) as pool:
    list(pool.map(render, jobs))
