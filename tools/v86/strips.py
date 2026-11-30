"""Workbench joins (as saved from the tool results) into tools/v85/src/<kind>/q_<row>@<w>.png strips for foe_sheet.py.
python3 tools/v86/strips.py <kind> <rows.png> <w> <h> <row,row,...> [<knockdown.png> <w> <h> [cols rows]]
rows.png: 'join ... --as rows' (one animation a row); knockdown.png: 'join q_knockdown --as sheet --columns 9'."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'v85'))
from sheetio import split_join, split_grid  # noqa: E402
kind, rows, w, h, names = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5].split(',')
dest = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'v85', 'src', kind); os.makedirs(dest, exist_ok=True)
split_join(rows, w, h, names, dest)
if len(sys.argv) > 6:
    kd, kw, kh = sys.argv[6], int(sys.argv[7]), int(sys.argv[8]); cols, rws = (int(sys.argv[9]), int(sys.argv[10])) if len(sys.argv) > 10 else (9, 2)
    split_grid(kd, kw, kh, cols, rws, 'knockdown', dest)
print(kind, sorted(os.listdir(dest)))
