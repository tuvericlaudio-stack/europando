"""Generate the static wall map from Natural Earth 1:50m Admin 0 Countries.
Usage: python scripts/generate-europe-map.py ne_50m_admin_0_countries.geojson
Source: https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/
Requires Pillow (only for offline asset generation, not site build).
"""
import sys
import json
from PIL import Image, ImageDraw, ImageFont
W,H=1440,960
im=Image.new('RGB',(W,H),'#e3eaE8')
d=ImageDraw.Draw(im)
def xy(lon,lat): return ((lon+25)/70*W,(72-lat)/39*H)
for lon in range(-20,46,10):
 x,_=xy(lon,40);d.line((x,0,x,H),fill='#d1dcda',width=1)
for lat in range(35,73,5):
 _,y=xy(0,lat);d.line((0,y,W,y),fill='#d1dcda',width=1)
g=json.load(open(sys.argv[1]))
for f in g['features']:
 geom=f['geometry']
 polys=geom['coordinates'] if geom['type']=='MultiPolygon' else [geom['coordinates']]
 for p in polys:
  r=p[0]
  if max(v[0] for v in r)<-25 or min(v[0] for v in r)>45 or max(v[1] for v in r)<33 or min(v[1] for v in r)>72: continue
  points=[xy(*v[:2]) for v in r]
  d.polygon(points,fill='#eee3c9',outline='#b7a88c',width=1)
  for hole in p[1:]:d.polygon([xy(*v[:2]) for v in hole],fill='#e3eae8',outline='#b7a88c')
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15)
small=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Italic.ttf',23)
for label,lon,lat in [('ISLANDA',-19,65),('REGNO UNITO',-3,55.8),('NORVEGIA',8,62),('SVEZIA',16,61.5),('FINLANDIA',26,64),('FRANCIA',2,46.6),('SPAGNA',-3.5,40.5),('GERMANIA',10,51.2),('POLONIA',20,52),('ITALIA',11.5,43.3),('UCRAINA',32,49),('ROMANIA',25,46.6),('GRECIA',23,38.8),('TURCHIA',35,39.3),('MAROCCO',-6,34.1),('ALGERIA',5,34.3),('RUSSIA',38,59)]:
 d.text(xy(lon,lat),label,font=font,fill='#81765f',anchor='mm')
for label,lon,lat in [('Oceano Atlantico',-17,47),('Mar Mediterraneo',14,35.6),('Mar Nero',34,43)]:
 d.text(xy(lon,lat),label,font=small,fill='#78908d',anchor='mm')
im.save('public/europa-cartina.webp',quality=84,method=6)
