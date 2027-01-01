# UH-60 Black Hawk Add-on (Minecraft Bedrock)

This add-on brings a rideable UH-60 Black Hawk helicopter to Minecraft Bedrock Edition. It features a custom Blockbench-style 3D model with fuselage, cockpit glass, tail boom and fin, skids, spinning main and tail rotors, two sliding side doors that can be opened and closed like on the real aircraft, an idle hover animation, a spawn egg, and a sound wiring system with sound definitions for a rotor loop, door open/close, and engine start. The helicopter is a two-seat rideable entity that can be summoned with a command or its spawn egg.

## Install

1. Build or obtain the pack files and place the two packs (`UH60_Blackhawk_BP` and `UH60_Blackhawk_RP`) into your `development_behavior_packs` and `development_resource_packs` folders, or package them as a single `.mcaddon` file and open it on your device.
2. Create or edit a world in Minecraft Bedrock Edition.
3. Under Add-Ons, activate both the `UH-60 Blackhawk BP` behavior pack and the `UH-60 Blackhawk RP` resource pack.
4. If Minecraft prompts you, enable the experiment toggles required by your Bedrock version (the pack uses a script module with the `@minecraft/server` API).

## Use

1. Summon the helicopter with the command `/summon enderdev:uh60_blackhawk`, or find it in the creative inventory via its spawn egg.
2. Interact with the helicopter to ride it. It has two seats, so a second player can come along.
3. While riding, interact again (or sneak-interact, depending on your version) to toggle the sliding side doors open and closed; the door slide animation plays automatically.
4. Walk up to the aircraft and it plays its rotor ambience; hurt and destroy it to hear its wired sounds.
5. Use standard movement controls to drive the helicopter on the ground. Note that it uses Bedrock's rideable movement, not true free-flight physics.

## Required binary assets

Before distributing, add these files yourself (they are referenced by the pack but not included as text):

- `UH60_Blackhawk_RP/textures/entity/uh60_blackhawk.png` (128x128 texture)
- `UH60_Blackhawk_RP/sounds/entity/uh60/rotor_loop.ogg`
- `UH60_Blackhawk_RP/sounds/entity/uh60/door_open.ogg`
- `UH60_Blackhawk_RP/sounds/entity/uh60/door_close.ogg`
- `UH60_Blackhawk_RP/sounds/entity/uh60/engine_start.ogg`

Use properly licensed or original recordings.

## Notes and limitations

- Doors are toggled through entity variants and play the slide animation; there is no independent left/right door control.
- The helicopter does not implement realistic flight physics or pilot-only controls; it uses the game's ground-controlled rideable movement.
- UUIDs in the manifests are placeholders and must be replaced with unique UUIDs before use.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/175b36d3-a8f4-4ca9-b390-0c7a42ba86dc?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=175b36d3-a8f4-4ca9-b390-0c7a42ba86dc
