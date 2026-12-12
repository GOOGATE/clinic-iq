# Re-skins the SCRATCH copy of the source app for one identity direction. Never touches the source repo.
import re, shutil, sys, pathlib
n = int(sys.argv[1])
SRC = pathlib.Path('/home/user/Nahdi-Care/nahdi-care-flutter')
APP = pathlib.Path('/tmp/claude-0/s/576248160075/scratchpad/skin/app')
FON = pathlib.Path('/tmp/claude-0/s/576248160075/scratchpad/skin/fonts')

def rgba(s):
    r, g, b, a = s
    return f'Color.fromRGBO({r}, {g}, {b}, {a})'
def hexc(h): return f'Color(0xFF{h.upper()})'

SK = {
 1: dict(hue=22,
  light=dict(bg='F1EBE4', ink='2A1D14', ink2='5F4F43', ink3='75655A', accent='B4531A', accent2='C28A1E', warm='A12D4F',
             depth=(90,48,12,.12), line=(60,34,14,.09), scrim=(30,18,8,.28), shadow=(80,44,14,.38),
             mBase1='FAF6F1', mBase2='EEE6DC', solid='FAF5EF'),
  dark=dict(bg='140D08', ink='F5EBE3', ink2='C4B2A5', ink3='9E8C7F', accent='F09A62', accent2='E5BE6A', warm='FF8FA8',
            on='2B1305', glass=(52,36,26,.44), glass2=(60,42,30,.72), mBase1='21160F', mBase2='110A06', solid='22170F'),
  meshL=dict(thread=(180,83,26,.55), hair=(194,138,30,0), fold=(194,138,30,1), fold2=(180,83,26,1), glow=(180,83,26,.16), glow2=(194,138,30,.12), sheen2=(232,160,110,1)),
  meshD=dict(thread=(245,180,140,.8), hair=(229,190,106,.18), fold=(200,140,70,1), fold2=(190,100,50,1), glow=(220,120,60,.15), glow2=(200,150,60,.12), sheen1=(255,244,235,1), sheen2=(240,160,110,1)),
  display='NotoKufiArabic', body=None),
 2: dict(hue=232,
  light=dict(bg='E8ECF4', ink='0F1730', ink2='47506B', ink3='5D6785', accent='26347E', accent2='5868D8', warm='F0A51A', onWarm='1B1300',
             depth=(20,30,80,.12), line=(15,23,48,.09), scrim=(8,12,30,.28), shadow=(20,30,80,.38),
             mBase1='F5F7FB', mBase2='E3E8F2', solid='F5F7FC'),
  dark=dict(bg='070B18', ink='E8ECF8', ink2='A9B2CC', ink3='8690AD', accent='93A4FF', accent2='6FC3FF', warm='FFB020',
            on='0A1030', glass=(26,32,58,.44), glass2=(30,38,66,.72), mBase1='0F152B', mBase2='060914', solid='111831'),
  meshL=dict(thread=(38,52,126,.5), hair=(240,165,26,0), fold=(88,104,216,1), fold2=(240,165,26,1), glow=(38,52,126,.14), glow2=(240,165,26,.12), sheen2=(150,165,255,1)),
  meshD=dict(thread=(170,185,255,.8), hair=(255,176,32,.18), fold=(90,110,220,1), fold2=(255,176,32,1), glow=(90,110,230,.15), glow2=(255,176,32,.10), sheen1=(240,243,255,1), sheen2=(150,170,255,1)),
  display='Vazirmatn', body='Vazirmatn'),
 3: dict(hue=140,
  light=dict(bg='E8F1EA', ink='10231A', ink2='45604F', ink3='587265', accent='1B8544', accent2='6FA72C', warm='A85C08',
             depth=(10,70,36,.12), line=(10,50,28,.09), scrim=(6,30,16,.28), shadow=(10,60,32,.38),
             mBase1='F5FAF6', mBase2='E2EDE5', solid='F4FAF5'),
  dark=dict(bg='06130C', ink='E6F4EB', ink2='A5BCAE', ink3='80998A', accent='4FD08A', accent2='B4DE6E', warm='FFB85C',
            on='04220F', glass=(22,46,32,.44), glass2=(26,52,36,.72), mBase1='0B1E13', mBase2='05100A', solid='0E2116'),
  meshL=dict(thread=(27,133,68,.55), hair=(111,167,44,0), fold=(111,167,44,1), fold2=(27,133,68,1), glow=(27,133,68,.16), glow2=(111,167,44,.12), sheen2=(90,200,130,1)),
  meshD=dict(thread=(160,236,190,.8), hair=(180,222,110,.18), fold=(110,180,80,1), fold2=(40,160,90,1), glow=(40,190,110,.15), glow2=(120,180,60,.12), sheen1=(238,255,244,1), sheen2=(100,220,150,1)),
  display=None, body=None),
}[n]

def block(src, start, vals):
    i = src.index(start); j = src.index('\n  );', i)
    b = src[i:j]
    for k, v in vals.items():
        b, c = re.subn(rf'(\n    {k}: )[^\n]*,', lambda m: m.group(1) + v + ',', b)
        assert c == 1, (start, k)
    return src[:i] + b + src[j:]

# ---- colours
p = 'lib/core/theme/nc_colors.dart'; s = (SRC / p).read_text()
L, D = SK['light'], SK['dark']
lv = {k: hexc(L[k]) for k in ('bg','ink','ink2','ink3','accent','accent2','warm','mBase1','mBase2','solid')}
lv |= {k: rgba(L[k]) for k in ('depth','line','scrim')}
if 'onWarm' in L: lv['onWarm'] = hexc(L['onWarm'])
lv['shadow'] = f"BoxShadow(offset: Offset(0, 14), blurRadius: 34, spreadRadius: -16, color: {rgba(L['shadow'])})"
s = block(s, 'static const light = NcColors(', lv)
dv = {k: hexc(D[k]) for k in ('bg','ink','ink2','ink3','accent','accent2','warm','mBase1','mBase2','solid')}
dv |= {k: hexc(D['on']) for k in ('onAccent','onWarm','onWarn','onBad')}
dv |= {k: rgba(D[k]) for k in ('glass','glass2')}
s = block(s, 'static const dark = NcColors(', dv)
(APP / p).write_text(s)
# ---- the cloth
p = 'lib/shared/ui/mesh.dart'; s = (SRC / p).read_text()
s = block(s, 'static const light = _Mesh(', {k: rgba(v) for k, v in SK['meshL'].items()})
s = block(s, 'static const dark = _Mesh(', {k: rgba(v) for k, v in SK['meshD'].items()})
(APP / p).write_text(s)
# ---- fonts: the new face's files under the file names the rig loads (family names in code stay as they are)
W = {400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold'}
for fam, key in (('ReadexPro', 'display'), ('IBMPlexSansArabic', 'body')):
    for w, nm in W.items():
        dst = APP / f'assets/fonts/{fam}-{w}.ttf'
        if SK[key]:
            f = FON / f'{SK[key]}-{nm}.ttf'
            if not f.exists() or f.stat().st_size < 10000: f = FON / f'{SK[key]}-Medium.ttf'
            shutil.copy(f, dst)
        else:
            shutil.copy(SRC / f'assets/fonts/{fam}-{w}.ttf', dst)
print('skin', n, 'hue', SK['hue'])
