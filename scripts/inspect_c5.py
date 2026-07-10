from PIL import Image

src = Image.open(r"public/logos/logo-c5-responsive-trio.png").convert("RGBA")
w, h = src.size
pixels = src.load()
cream = (247, 245, 240)

def is_bg(px, tol=18):
    r,g,b,a = px
    return abs(r-cream[0])<tol and abs(g-cream[1])<tol and abs(b-cream[2])<tol

# Find content in right third
x0, x1 = 740, 940
rows = []
for y in range(h):
    count = 0
    for x in range(x0, x1):
        if not is_bg(pixels[x,y]):
            count += 1
    if count > 3:
        rows.append((y, count))
print("right content rows sample:", rows[:20], "...", rows[-10:])
if rows:
    print("y range", rows[0][0], rows[-1][0])

# left full
x0, x1 = 90, 370
rows = [(y,sum(1 for x in range(x0,x1) if not is_bg(pixels[x,y]))) for y in range(h)]
rows = [(y,c) for y,c in rows if c>3]
print("left y range", rows[0][0], rows[-1][0], "n", len(rows))
# find gap between lockup and labels
gaps = []
for i in range(1,len(rows)):
    if rows[i][0]-rows[i-1][0] > 8:
        gaps.append((rows[i-1][0], rows[i][0]))
print("left gaps", gaps)
