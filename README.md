# scrollockk

Claude Code project set up to build 3D scenes in Blender, using the
[blender-skills](https://github.com/arjun988/blender-skills) pack (94 skills, MIT)
and [blender-mcp](https://github.com/ahujasid/blender-mcp).

## Set up on your computer

1. Install Blender 3.0+ from blender.org.
2. Install uv:
   - Mac/Linux: `curl -LsSf https://astral.sh/uv/install.sh | sh`
   - Windows (PowerShell): `powershell -c "irm https://astral.sh/uv/install.ps1 | iex"`
3. Download `addon.py` from github.com/ahujasid/blender-mcp. In Blender:
   Edit → Preferences → Add-ons → Install… → pick `addon.py` → enable "Blender MCP".
4. In Blender press **N**, open the **BlenderMCP** tab, click **Connect to Claude**.
5. Clone this repo and open Claude Code in it. `.mcp.json` already registers the
   Blender connection (approve it when Claude Code asks).
   - **Windows:** change `.mcp.json` to `"command": "cmd"` and
     `"args": ["/c", "uvx", "--python", "3.11", "blender-mcp"]`
     (or use the full path from `where uvx`).
6. Skills are already in `.claude/skills/`. Test with: `Get the current Blender scene info`

Save your `.blend` file first: the connection runs Python inside Blender.

## Prompts to try

- Build a horror hallway with a flickering light.
- Here's my concept art. Build this scene to match it.
- Make a low-poly treasure chest and export it for Godot.
