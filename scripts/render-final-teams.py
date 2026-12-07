"""Render the final teams in the established October archive format."""
import argparse
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
COLORS = ['#f5d478', '#a3d7ff', '#f5aaa7', '#d0b6ff']


def font(size, bold=False):
    return ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial' + (' Bold' if bold else '') + '.ttf', size)


def render(data, output):
    standings = sorted(data['standings'], key=lambda row: -row['points'])
    image = Image.new('RGB', (400 * len(standings), 650), '#f3f4f0')
    draw = ImageDraw.Draw(image)
    for column, standing in enumerate(standings):
        number, points = standing['team'], standing['points']
        names = data['teams'][number - 1]
        roles = data.get('rolesByTeam', [data.get('roles')] * len(standings))[number - 1]
        x, width = column * 400 + 7, 386
        color = COLORS[number - 1]
        draw.rounded_rectangle((x, 5, x + width, 645), radius=12, fill='white')
        draw.rounded_rectangle((x, 5, x + width, 35), radius=10, fill=color)
        rank = 1 + sum(row['points'] > points for row in standings)
        label = 'CHAMPIONS' if standing.get('champions') else ('Joint 1st' if rank == 1 and len(standings) > 1 and standings[1]['points'] == points else {1:'1st place',2:'2nd place',3:'3rd place',4:'4th place'}[rank])
        draw.text((x + width/2, 10), label, font=font(16, True), fill='#253d33', anchor='mt')
        draw.text((x + 15, 49), f'Team {number}', font=font(24, True), fill='#183b30')
        draw.text((x + width - 15, 49), f'{points} pts', font=font(25, True), fill='#183b30', anchor='rt')
        top, height = 91, 541
        for band in range(8):
            draw.rectangle((x+9, top+band*68, x+width-9, min(top+height,top+(band+1)*68)), fill='#286344' if band%2 else '#2c6b49')
        draw.rectangle((x+19,top+10,x+width-19,top+height-10), outline='#89a992')
        draw.line((x+19,top+height/2,x+width-19,top+height/2), fill='#89a992')
        draw.ellipse((x+width/2-37,top+height/2-37,x+width/2+37,top+height/2+37), outline='#89a992')
        for role, offset in [('ST',15),('CM',145),('CB',275),('GK',405)]:
            row = [name for name, assigned in zip(names, roles) if assigned == role]
            for index, name in enumerate(row):
                cx, cy = x+width*(index+1)/(len(row)+1), top+offset+34
                draw.ellipse((cx-33,cy-33,cx+33,cy+33), fill=color)
                photo = ROOT / data['photos'].get(name, 'missing')
                if photo.is_file():
                    with Image.open(photo) as source:
                        pic = ImageOps.fit(ImageOps.exif_transpose(source).convert('RGB'),(58,58))
                    mask = Image.new('L',(58,58))
                    ImageDraw.Draw(mask).ellipse((0,0,57,57),fill=255)
                    image.paste(pic,(round(cx-29),round(cy-29)),mask)
                else:
                    draw.text((cx,cy),name[0].upper(),font=font(25,True),fill='#183b30',anchor='mm')
                size = 17
                while size > 10 and draw.textlength(name,font=font(size,True)) > width/(len(row)+1)-6:
                    size -= 1
                draw.text((cx,cy+40),name,font=font(size,True),fill='white',anchor='mt')
                draw.text((cx,cy+63),role,font=font(13),fill='#e0ece3',anchor='mt')
    output.parent.mkdir(parents=True, exist_ok=True)
    image.save(output)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('fixture', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    render(json.loads(args.fixture.read_text()), args.output)
