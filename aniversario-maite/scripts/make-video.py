from pathlib import Path
from PIL import Image
import subprocess

root = Path(__file__).resolve().parents[1]
infos = root / 'infos'
pub = root / 'public'
hero_dir = pub / 'images' / 'hero'
frames = root / '.tmp-video-frames'
vid_dir = pub / 'videos'
hero_dir.mkdir(parents=True, exist_ok=True)
frames.mkdir(parents=True, exist_ok=True)
vid_dir.mkdir(parents=True, exist_ok=True)

src = infos / 'WhatsApp Image 2026-12-04 at 13.59.58 (2).jpeg'
im = Image.open(src).convert('RGB')
w, h = im.size
if w > 1600:
    im = im.resize((1600, int(h * 1600 / w)), Image.Resampling.LANCZOS)
im.save(hero_dir / 'maite-hero.jpg', 'JPEG', quality=88, optimize=True)
print('hero saved', im.size)

jpgs = sorted(infos.glob('WhatsApp*.jpeg'))
print('source photos', len(jpgs))
W, H = 720, 1280
bg = (255, 247, 250)
for i, p in enumerate(jpgs, 1):
    im = Image.open(p).convert('RGB')
    scale = min(W / im.width, H / im.height)
    nw, nh = int(im.width * scale), int(im.height * scale)
    im = im.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas = Image.new('RGB', (W, H), bg)
    canvas.paste(im, ((W - nw) // 2, (H - nh) // 2))
    canvas.save(frames / f'frame-{i:03d}.jpg', 'JPEG', quality=85)
print('frames', i)

files = sorted(frames.glob('frame-*.jpg'))
list_path = frames / 'list.txt'
with list_path.open('w', encoding='utf-8') as f:
    for fp in files:
        f.write(f"file '{fp.as_posix()}'\n")
        f.write('duration 2.4\n')
    f.write(f"file '{files[-1].as_posix()}'\n")

out_mp4 = vid_dir / 'maite-moments.mp4'
cmd = [
    'ffmpeg',
    '-y',
    '-f',
    'concat',
    '-safe',
    '0',
    '-i',
    str(list_path),
    '-vf',
    'fade=t=in:st=0:d=0.4,format=yuv420p',
    '-r',
    '30',
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '23',
    '-movflags',
    '+faststart',
    str(out_mp4),
]
r = subprocess.run(cmd, capture_output=True, text=True)
print('ffmpeg code', r.returncode)
if r.returncode != 0:
    print(r.stderr[-2500:])
else:
    print('video bytes', out_mp4.stat().st_size)
