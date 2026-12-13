"""Use the existing pitch renderer with this app's roster and photo assets."""
import importlib.util
import sys
from pathlib import Path

APP = Path(__file__).resolve().parents[1]
sys.dont_write_bytecode = True
source = APP.parent / "scripts" / "render-team-figures.py"
spec = importlib.util.spec_from_file_location("club_team_figures", source)
renderer = importlib.util.module_from_spec(spec)
spec.loader.exec_module(renderer)
renderer.SITE = APP

if __name__ == "__main__":
    renderer.main()
