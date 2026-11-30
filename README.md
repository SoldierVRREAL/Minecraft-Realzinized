# Minecraft:realzanized

![Minecraft:realzanized](logo.png)

Minecraft:realzanized is a fan-made Minecraft you play in the browser: an endless survival world with six new biomes, new ores, a day and night cycle, shaders from a "Potato" mode for old computers up to **PEAK** shaders for fast ones, and multiplayer where everyone who types the same **Photon Realtime App ID** plays together. The Battle mini game (and Battle Royale) from the original project are still here under **Mini Games**. Single HTML file, WebGL, no install.

> Not affiliated with Mojang or Microsoft. All code and built-in art are original; Minecraft textures and sounds are only used if you load your own resource pack.

## What's in this version (stage 1: world + shaders)

**Play Game (Survival, endless world)**
- Worlds are generated as you walk, in 16x16 chunks, forever in every direction. Your changes are kept even when a chunk unloads, and each world is saved in the browser (every 30 seconds and when you leave). Pick a world from the list, or create one with a name and an optional seed.
- **Six new biomes**, plus ordinary Plains, Forest and Ocean between them:
  - **Sakura Forest**: pink sakura trees that glow softly, petals on the ground and falling through the air, sakura wood.
  - **Crystal Forest**: giant blue crystal spires, crystal clusters, cyan grass, and crystal caves underground lined with glowing crystals and crystal ore.
  - **Ancient Redwood**: massive 2x2 and 3x3 trees 25-40 blocks tall, thick fog, podzol and ferns, and old stone-brick ruins.
  - **Ashen Wasteland**: ash plains, volcanic mountains with lava craters, basalt and magma, burnt trees, and ash storms.
  - **Glowing Mushroom Fields**: giant glowing mushrooms, glowing plants and shrooms, glowing moss, floating spores.
  - **Frozen Forest**: frosted trees, snow, frozen lakes, ice spikes, and ice caves.
- **Caves** (long tunnels and big caverns, lava lakes near the bottom) and **ores**: coal, iron, gold, diamond and the new **Ruby** (more under Ashen Wasteland), **Sapphire** (Frozen Forest), **Cobalt**, **Mythril** (Crystal Forest, needs a diamond pickaxe) and **Amethyst Steel** (Mushroom Fields, needs a diamond pickaxe). Ores drop gems and raw metal.
- **Mining and building**: hold left click to mine (pickaxes for stone and ores, axes for wood; ores need a good enough pickaxe to drop anything), right click to place blocks. You start with stone tools, bread, torches and planks.
- **Day and night**: a 20-minute day with sunrise and sunset colours, a moon and stars. Torches, lava, crystals and glowing mushrooms light up the dark.
- Hunger, health, fall damage, drowning and lava as before. When you die you drop your items and can respawn at the world spawn.
- F3 shows coordinates, biome, light, time and chunk info.

**Crafting** (console style)
- Press **C** (or open the inventory with **E** and choose Crafting) for the console crafting screen: group tabs along the top (Structures, Tools and Weapons, Food, Armour, Materials, Decoration), a row of things you can make, the recipe picture with missing ingredients marked in red with **!**, your inventory on the right. On your own you get 2x2 recipes; right click a **Crafting Table** (4 planks) for everything.
- Click (or Space) crafts, Shift crafts as many as you can, A/D picks an item, W/S (or the mouse wheel) changes the material (wood, stone, iron, gold, diamond, ruby, amethyst steel, mythril), Q/R changes group, F shows a description.
- Recipes: planks from every wood, sticks, torches, chests, furnaces, slabs, fences, stone bricks, sandstone, storage blocks, pickaxes, shovels, axes and swords in eight materials, iron/gold/diamond/cobalt armour, bows (sticks and vines) and arrows (crystal shards and sticks), new foods (Sakura Mochi, Glow Stew, Crystal Candy) and the unique tools below. **Sapphire Enchanting** upgrades any tool or armour piece you carry (Efficiency, Sharpness, Protection up to III).
- **Furnace**: smelt raw iron, gold, cobalt and mythril into ingots, sand into glass, cobblestone into stone and logs into coal. **Chests** you place keep their items. The inventory screen (E) still lets you move stacks around with the mouse.
- **Ore abilities**: Ruby tools set what you hit on fire and smelt what they mine; Amethyst Steel heals you when you hit and digs 3x3; Mythril pickaxes mine a whole vein and Mythril axes fell a whole tree; a full Cobalt set stops knockback and halves fall damage. Tools wear out and show a durability bar.

**Unique tools**
| Tool | What it does |
| --- | --- |
| Grappling Hook | shoot it at a block and get pulled there (sneak to let go) |
| Builder's Wand | right click a block face to extend that surface by up to 9 blocks from your inventory |
| Item Magnet | hold it and dropped items within 10 blocks fly to you |
| Spyglass | hold right click to zoom |
| Compass / Clock | point back to spawn / show the day and time |
| Blink Staff | teleport up to 12 blocks where you look |
| Fire Staff | fire bolt that burns whatever it hits |
| Frost Wand | freezes water into ice and lava into obsidian around where you look |
| Sakura Staff | heals 3 hearts plus Regeneration (20 second cooldown) |
| Ore Scanner | shows every ore within 16 blocks through walls for 15 seconds |
| Mythril Glider | hold it and keep holding jump while falling to glide |

**Textures from the pack**: every new block and item (sakura, redwood and frozen wood, crystals, ash, basalt, magma, glowing mushrooms, the new ores and gem blocks, ruby/amethyst/mythril tools, cobalt armour, ingots, gems and all the unique tools) is made from the loaded resource pack's own textures, recoloured, so they match the pack's style. Without a pack they use built-in art.

**Saved games**: Play Game lists your saved games with a picture of each world, its day and when you last played. Save Game in the pause menu saves straight away (it also saves every 30 seconds and when you leave). Export downloads a world as a `.mcrworld` file you can keep or give to a friend, and Import Save loads one.

**Anti-cheat**: the developer-tools keys (F12, Ctrl+Shift+I/J/C, Ctrl+U) and right click are blocked. If the developer tools are opened anyway, or the game spots something that can't happen in play (too much health, impossible item stacks, moving impossibly fast), the page reloads straight away without saving, so nothing changed from the console is kept. The game's code is no longer reachable from the console window either. (Anything running in a browser can be got round by someone determined, so this stops casual cheating, not everything.)

**Graphics: Potato to PEAK** (Options > Video Settings > Graphics, or when creating a world)

| Preset | For | What you get |
| --- | --- | --- |
| Potato | old or slow computers, Chromebooks | half resolution, 3 chunks, flat lighting, fast leaves, no particles, 30 fps cap |
| Low | laptops | 75% resolution, 5 chunks, smooth lighting |
| High | most computers | full resolution, 8 chunks, waving leaves and plants, water waves with reflections and sun glints, sky with clouds, sunsets, stars |
| PEAK | fast computers | everything in High plus 12 chunks, real-time sun and moon shadows, bloom on glowing blocks, colour grading and vignette |

Render Distance can be changed separately (2-13 chunks). If the game runs slowly it suggests a lighter preset in chat. Biomes tint the fog and sky, and each has its own floating particles (petals, ash, snow, spores, sparkles).

**Multiplayer: servers, like Minecraft Java (carried by Photon)**
Multiplayer works like Java Edition's: you keep a list of servers, see who is online before you join, and one player's world is the server. Photon Realtime carries the connection, so nobody has to run a real server and it works from GitHub Pages too.

*One-time setup:* make a free account at [dashboard.photonengine.com](https://dashboard.photonengine.com), create a new application of type **Realtime**, copy its **App ID**, and paste it into **Multiplayer > Photon Settings** (pick your home region there too). Everyone who plays together uses the same App ID, so share it with your friends once.

*Hosting a server:*
- In a Survival world, open the pause menu and press **Open to Server** (like Open to LAN), or on the Multiplayer screen press **Host Server** and pick a world (or the Battle mini game).
- Choose the **server address** (for example `realz-castle`; outside the Americas region it gets the region on the end, like `realz-castle:eu`), the **Message of the Day**, **Max Players** (up to 20), the **game mode for other players**, **PvP** on/off, whether it's **listed publicly**, and an optional **whitelist**. The screen shows the exact address to give your friends.
- Your world is the server. Everyone's inventory, armour, position and game mode are saved in *your* world save, so players who come back get their things back. **Server Settings** in the pause menu changes the settings while it runs.
- When you leave (or type `/stop`), the server closes and everyone sees "Connection Lost: Server closed". With /stop you keep playing your world offline.

*Joining:*
- The **Multiplayer** screen lists your saved servers with their icon, name, MOTD, player count (hover it to see who's on) and ping bars, or "Can't connect to server" when nobody is hosting that address. Below them, **Servers online now** shows the public servers in your home region.
- **Join Server** (or double-click), **Direct Connection** (type an address once), **Add Server** / **Edit** (name and address), **Delete**, **Refresh**, and the arrows on a row reorder the list.
- If something goes wrong you get a Java-style message: "Failed to connect to the server: Unknown server", "The server is full", "You are banned from this server", "You are not white-listed on this server!", "Disconnected: Kicked by an operator", and so on.
- In game, hold **Tab** for the player list (server MOTD, everyone's ping, the address), and the pause menu has **Disconnect**.

*Server commands* (T or / for chat). They run on the host. The host is always an operator and can `/op` other players.
| Everyone | Operators |
| --- | --- |
| `/help`, `/list`, `/msg <player> <message>` (also `/tell`, `/w`), `/me <action>` | `/kick <player> [reason]`, `/ban <player> [reason]`, `/pardon <player>`, `/banlist`, `/op` / `/deop <player>`, `/whitelist on\|off\|add\|remove\|list`, `/gamemode <survival\|creative> [player]`, `/defaultgamemode <mode>`, `/tp <player>`, `/tp <player> <player>`, `/tp [player] <x> <y> <z>` (`~` for relative), `/time set\|add\|query`, `/say <message>`, `/seed`, `/stop` (host only) |

In single player every command works, as in a world with cheats on. A player who joins with the same name as someone already on the server replaces the old session ("You logged in from another location"); operators can always join, even with the whitelist on. Names are not accounts, so bans and the whitelist go by player name. A Photon free plan allows 20 players online at once across all servers using that App ID.

**Mobs**
Animals and monsters now live in the Survival world. They use the resource pack's own entity textures (the new ones are the vanilla skins recoloured) and the real 1.8 model shapes and walking animations.

| Mob | Where | What it does | Drops |
| --- | --- | --- | --- |
| Pig, Cow, Sheep, Chicken | Plains and Forests | Wander, run when hit. Shear sheep (wool regrows), milk cows with a bucket, dye sheep any colour. Chickens lay eggs | Pork, beef, leather, mutton, wool, chicken, feathers |
| Deer | Sakura, Crystal, Redwood, Frozen | Shy: bolts when you get close unless you sneak | Venison, leather |
| Glowshroom | Glowing Mushroom Fields | A glowing mushroom cow. Shear it for Glow Shrooms | Glow Spores |
| Ice Wolf | Frozen Forest | Neutral: the pack attacks if you hit one. Tame one with bones: it follows you, fights for you, wears a red collar and is saved with the world | Frost Fangs |
| Zombie, Skeleton, Spider, Creeper | Anywhere dark: caves and at night | Zombies and skeletons burn in daylight, skeletons shoot arrows and keep their distance, spiders climb walls (only hostile in the dark), creepers hiss and blow up blocks | Rotten flesh, bones, arrows, string, spider eyes, gunpowder |
| Crystal Spider | Crystal Forest caves and nights | A glowing spider whose bite slows you | Crystal Silk, Crystal Shards |
| Magma Creature | Ashen Wasteland, day or night | Hops at you and sets you on fire. Immune to fire and lava | Magma Cream |

Animals killed while burning drop cooked meat. **Options > Survival Difficulty** sets Peaceful (no monsters), Easy, Normal or Hard (monster damage). In multiplayer the host runs every mob and everyone sees the same ones.

**100+ new things**
- **50 blocks**: TNT (light it with Flint and Steel; explosions chain), wool in all 16 colours, Bookshelf, Hay Bale, Pumpkin and Jack o'Lantern (pumpkins and melons grow wild in Plains and Forests), Melon, Clay (lake and ocean floors) and Terracotta, Blocks of Iron and Lapis, Nether Bricks, End Stone, Prismarine, Prismarine Bricks, Dark Prismarine, Sea Lantern, Jukebox, Note Block, Redstone Lamp, Crystal / Basalt / Ash / Ice / Snow / Magma Bricks, Sakura Lantern, Glowshroom Lamp, Mythril Lantern, Quartz Pillar, Chiseled Quartz, and Granite, Diorite and Andesite (now found underground) plus their polished forms.
- **20 mob drops**: raw beef, porkchop, chicken, mutton and venison, cooked mutton and venison, leather, feathers, rotten flesh, bones, bone meal (grows flowers and grass), string, gunpowder, spider eyes, magma cream, eggs (throw them: sometimes a chick hatches), frost fangs, crystal silk, glow spores.
- **14 dyes** made from flowers, gems, coal, petals and crystals, which colour wool and sheep.
- **9 foods**: Golden Carrot, Fried Egg, Frost Berries (Frozen leaves), Ember Pepper (Ashen dead bushes, fire resistance), Crystal Apple (absorption and speed), Spore Bread, Magma Jerky, Venison Stew, Milk (clears effects).
- **Tools and weapons**: Flint and Steel (flint comes from gravel), Shears, Bucket, Crystal Bow (three arrows a shot), Frost Dagger (slows), Magma Hammer (shockwave that burns everything near the target), Spore Bomb and Frost Bomb (throwable), Mob Radar (shows creatures within 32 blocks), Totem of Renewal (saves you from one death), and craftable leather armour. Bows can be made with string, arrows with flint and feathers.
- Every new recipe is on the console crafting screen's tabs, and raw meat, eggs, clay, rotten flesh, grass and gravel can go in the furnace.

**Creative mode**
Pick **Game Mode: Creative** when you create a world (or switch any time with the **Game Mode** button in the pause menu, or type `/gamemode creative` / `/gamemode survival` in chat with T or /; on a server you need to be an operator).
- **E** opens the Creative menu: tabs for Building Blocks, Decoration, Natural Blocks, Tools and Gadgets, Combat, Food and Potions, Materials, and a Search tab, plus a tab back to your normal inventory for armour. Click takes a full stack, right click takes one, shift-click drops it straight into your inventory, hover and press 1-9 to put it in that hotbar slot, and the red Destroy Item slot deletes what you're holding (shift-click it to clear your inventory).
- **Double-tap jump to fly** (Space; on touch screens and controllers double-tap the jump button). Jump goes up, sneak goes down, sprint flies faster, and landing while sneaking stops flying.
- Blocks break instantly and drop nothing; placed blocks, food, arrows and throwables never run out; tools never wear out; bows shoot without arrows.
- No damage and no hunger (only the void can hurt you), and monsters ignore you.
- **Middle click** picks the block you're looking at into your hand.
- Your game mode is saved with your player in the world. On a server, players join in the server's "game mode for other players", and operators can switch anyone's mode with `/gamemode`. `/time set day|noon|night|midnight` changes the time.

**Locator bar (multiplayer)**
Like Java 1.21.6: in a Survival game with other players, the bar above the hotbar shows a coloured dot for each player in the direction they are from where you are looking. Dots shrink with distance, show an arrow when someone is well above or below you, and pin to the ends with an arrow when they are behind you. Look straight at a dot to see that player's name and distance.

**Mini Games**: Battle, Battle Royale, Tumble, Glide, Play Online (Battle Servers on Photon, see below) and Practice. Every game opens the Create / Join / Friends screen below. The Tumble arena and the Glide courses are this game's own designs.

**Java combat (Battle and Battle Royale)**: fights use Java Edition's 1.9+ combat. Survival, Tumble and Glide keep the console-style 1.8 combat.
- **Attack cooldown:** each weapon recharges at its own speed: swords 1.6 swings a second, axes 0.8 to 1.0, pickaxes 1.2, fists 4. A bar under the crosshair fills as you recharge and turns into a small sword when you're charged and aiming at someone. Damage runs from 20% to 100% with the charge, so spam-clicking barely hurts. Swinging at the air or switching items restarts the cooldown.
- **Damage:** the Java 1.9+ values: swords 4/5/6/7 (wood/stone/iron/diamond; gold 4), axes 7/9/9/9 (gold 7). Sharpness adds 0.5 per level + 0.5. Strength adds 3 per level; Weakness takes off 4.
- **Charged hits:** a charged hit while falling is a critical (×1.5), but not while sprinting. A charged hit while sprinting knocks back further. A charged sword hit while standing or walking sweeps: 1 damage and a push to anyone right beside the target.
- **Shields:** swords no longer block; shields do. They're found in chests. Press **F** to swap the item in your hand with your off hand (the slot left of the hotbar), then hold right-click to raise it. A raised shield stops melee hits and arrows from the front and pushes melee attackers back. An axe hit knocks it down for 5 seconds. Shields wear out. Bots use shields too.

**Tumble**: everyone starts on the top of three floating layers of patterned blocks over a lava lake.
- **Tools** (a create option): **Snowballs** break the block they hit, push players back and set off the TNT hidden in the lower layers. **Shovels** break a block instantly, but only up close. **Both** gives everyone one of each (mouse wheel or LB/RB to switch).
- Fall into the lava and you're out for the round. The last player standing wins it.
- After two minutes the layers start crumbling away, faster and faster, so every round ends.
- A game is 3, 5 or 7 rounds (**Rounds** option), each on freshly generated layers. The bars along the bottom show each round: green you won, red someone else did. The most round wins takes the game.
- No damage or hunger, just the lava. Bots play Tumble offline.

**Glide**: fly an elytra round a looping course. There are three courses, **Canyon Run**, **Sandstone Spires** and **Magma Rift**, and races are 1 to 3 laps.
- Steer by looking. Dive for speed, pull up to climb, and hold R (Y on a controller) to look behind you. The flight follows vanilla elytra physics, including the smaller 0.6-block hitbox.
- **Green rings** score a point each, once per lap. **Golden rings** are checkpoints (2 points); pass all four to finish a lap. **Updrafts** (yellow sparkles) at the end of each lap carry you back up to the top.
- Crash into the walls three times, land, or stall, and you go back to your last checkpoint.
- **Score Attack**: the most points wins. Finishing 1st, 2nd or 3rd adds 20, 15 or 10, and anyone else who finishes gets 5.
- **Time Attack**: the fastest time wins, and your best time on each course and lap count is kept.
- Once the first player finishes, everyone else has 30 seconds to reach the end.
- HUD: standings on the left; time, speed and score on the right; a progress bar with everyone's position, the lap counter and your three hearts at the bottom.

**Create / Join / Friends**: each mini game opens a screen with three tabs (switch with left/right, Q/E, Tab or LB/RB):
- **Create**: pick Battle, Battle Royale, Tumble or Glide, then its create options. Tumble adds **Tools** and **Rounds**; Glide has **Course** and **Laps**, then **Create Score Attack** or **Create Time Attack**. Online Game, Public Game, Invite Only and Server Settings work as for Battle.
- **Join**: pick a game and what you want (Battle: **Round Length**; Tumble: **Tools**; Glide: **Course**), then **Join Casual** / **Join Competitive** (Glide: **Join Score Attack** / **Join Time Attack**). It searches the public games in your Photon region and puts you in the best match, preferring games still in the lobby, then the busiest. If a round is already going you join as a spectator.
- **Friends**: public Battle games that players you've played with before are in. Photon has no friends lists, so the game remembers the last 100 players you were online with.

**Creating a Battle game**: picking a game on the Create tab opens the create options. On the left are tick boxes and buttons; on the right, a description of whatever is selected:
- **Central Spawn**: everyone starts around the middle of the arena (Battle only).
- **Online Game**: makes the game a Photon server others join by address. Untick it to play offline against bots.
- **Public Game**: lists the server in Battle servers online now.
- **Allow friends of friends**: always greyed out, because Photon has no friends lists.
- **Invite Only**: only the players named in Server Settings can join.
- **Select Maps**: choose which maps the game goes through.
- **Server Settings**: the address, region, MOTD, player limit and invite list.
- **Round Length**: Short, Normal or Long.
- **Create Casual**: everyone keeps their skin, and spectators are bats.
- **Create Competitive**: skins with see-through body parts are swapped for plain ones, and spectating bats are invisible and silent to the players still fighting.

Click the Battle title, or press left or right on it, to switch to Battle Royale.

### Controls

| Key | Action |
| --- | --- |
| WASD | Move |
| Space | Jump / swim up / climb |
| Shift | Sneak |
| Ctrl or double-tap W | Sprint |
| Left click | Attack; hold to mine (Survival and Battle Royale) |
| Right click | Place block, eat/drink/draw bow (hold), open chest, throw splash potion, block with sword, equip armour |
| 1-9 / wheel | Hotbar |
| E | Inventory (move stacks with the mouse) |
| C | Crafting (Survival) |
| B | Waypoints (Survival) |
| Q | Drop item |
| F3 | Debug screen |
| Esc | Pause (Leave Game saves your world) |

**Mobile controls** (pocket-edition style): a square stick fixed bottom-left (push past the top of the frame to sprint), or a **D-pad** instead (Options > Controls > Touch Movement: slide between arrows, up-left/up-right appear while walking forward, double-tap forward to sprint, the middle is sneak), and pixel-art buttons on the right: jump, sneak and use in a column, with sprint and attack beside them. Tap sneak or sprint to toggle them, or hold them. While flying, jump and sneak go up and down. Small buttons at the top: drop (hold to drop the whole stack), inventory, pause, and chat when online. Drag the right side to look, tap the world to hit, hold still to use. Options > Controls has Touch Look Speed, Button Size, Button Opacity and Vibration.

**Update log:** the title screen shows the version (bottom left) and a **What's New** button with the changes in each version; it opens by itself the first time a new version loads.

## Every block and item, and turning blocks

**Turning blocks as you place them:** logs, hay, bone blocks, quartz pillars and basalt lie along the side you click. Furnaces, pumpkins, jack o'lanterns, dispensers and droppers face you. Stairs go upside down and slabs go to the top half when you click the top half of a side, or the underside of a block. A slab placed on a slab of the same kind makes a double slab, which drops both slabs back. Ladders and item frames hang on the wall you click. Rails, anvils and signs line up with the way you look. Repeaters and comparators point away from you. Each turned block is its own block id, mapped back to its item by `ROT_BASE` (`02f_rotate.js`).

**Farming:** use a hoe on grass or dirt to make farmland (it is wet if there is water within 4 blocks). Plant wheat seeds, carrots, potatoes, melon seeds and pumpkin seeds. Crops grow on their own in the light, faster on wet farmland, and bone meal speeds them up. Grown stems put a melon or pumpkin next to them. Nether wart grows on soul sand. Tall grass drops seeds sometimes. Leaves drop saplings, which grow into their own kind of tree (or straight away with bone meal). Cows and sheep follow wheat, pigs follow carrots and potatoes, chickens follow seeds.

**Blocks you use:** doors (oak, spruce, birch, jungle, acacia, dark oak and iron) and trapdoors open and close. Cakes are eaten a slice at a time. Levers click. Hold Sneak to place a block against any of these instead of using it.
- **Enchantment Table:** hold a tool, weapon, bow or armour and right-click the table. This costs 1 to 3 levels and the same number of Lapis Lazuli.
- **Anvil:** repair a damaged tool with its material (planks, cobblestone, ingots, diamonds...). Each one restores a quarter and costs a level. With an Enchanted Book in your inventory, the anvil enchants the tool instead.
- **Brewing Stand:** hold an ingredient and have Water Bottles in your inventory. Glistering Melon makes Healing, Ghast Tear makes Regeneration, Sugar makes Swiftness, Blaze Powder makes Strength, Magma Cream makes Fire Resistance and a Golden Carrot makes Invisibility. A Spider Eye makes Splash Poison and a Fermented Spider Eye makes Splash Weakness. Gunpowder turns potions into splash potions.
- **Cauldron:** fill it with a water bucket. Take the water back out with a bucket, or with a glass bottle to get a water bottle.
- **Jukebox:** play a music disc. Each disc plays an original tune generated for this game from the disc's name; no recorded music is included. Right-click again to take the disc out.

**Items:** fishing rods (cast into water, reel in when the float dips: fish, junk or treasure), spawn eggs for every creature, Bottles o' Enchanting (throw them for experience), fire charges, fireworks (launch them from the ground, or use one while gliding for a boost) and maps (an empty map becomes a map of the land around you while you hold it). Glass bottles fill at water. Bowls come back after you eat mushroom stew, and glass bottles come back after you drink a potion. Written books can be crafted. Minecarts, boats, horses, saddles, leads, name tags, armour stands, banners and paintings all work (see below).

**New blocks:** stained glass and panes (panes join up with each other and with walls), stained terracotta, red sandstone, jungle planks, emerald, lapis and redstone ores (all found underground), sponges, mushroom blocks, pistons, dispensers, droppers, command blocks, hoppers, daylight sensors, flower pots, rails, redstone torches, dust, repeaters and comparators, and more stairs and slabs. Redstone works (see below). Everything has its vanilla recipe, which also shows on the crafting screen.

## Redstone

Power comes from levers, buttons (stone 1 second, wood 1.5 seconds), pressure plates (wood and stone; gold and iron give power by how many things stand on them), redstone torches, daylight sensors (right-click to invert) and blocks of redstone. Dust carries power up to 15 blocks, losing one level a block, and draws itself joined up to its neighbours. Solid blocks pass power on the way the real game does: a block powered by a lever, a torch under it or a repeater powers dust next to it, while a block under plain dust only powers things right against it. Redstone torches turn off when the block they stand on is powered, and burn out if they flick too fast.

- **Repeaters:** 1 to 4 ticks of delay (right-click to change), and a repeater powered from the side locks.
- **Comparators:** compare mode or subtract mode (right-click). They read how full a chest, furnace, hopper, dispenser, jukebox or cauldron behind them is.
- **Things that use power:** lamps, iron doors and trapdoors (only power opens them), wooden doors, trapdoors and fence gates, TNT, note blocks (right-click to tune, 25 notes), pistons, dispensers, droppers, hoppers (power stops them), powered rails, activator rails and command blocks.
- **Pistons:** push up to 12 blocks. Obsidian, bedrock and some others can't be pushed; plants and torches break. Sticky pistons pull back the block in front, and slime blocks move the blocks stuck to them. Players and creatures in the way are pushed.
- **Command blocks** (creative only): right-click to type a command; it runs each time the block gets power. They take the same commands as the chat box, such as `say`, `time set`, `tp` and `gamemode`.

The engine runs at 20 ticks a second on the host (or in single player), in `15s_redstone.js`.

## Minecarts, boats, horses and the rest

- **Rails** join up and curve with their neighbours and climb one block at a time. Right-click a minecart to get in; W pushes it, Sneak gets you out. Golden rails boost a cart when powered and brake it when not. Detector rails give power while a cart is on them. Activator rails throw out the rider and set off TNT minecarts. Chest and hopper minecarts carry items (hopper minecarts pick them up), furnace minecarts push with coal.
- **Boats** float on water. Get in with right-click and steer by looking.
- **Horses, donkeys and mules** spawn on plains and savannas. Get on with an empty hand: the horse bucks you off until it trusts you. Then put on a saddle (and horse armour on horses, or a chest on donkeys and mules). Each horse has its own speed, jump and health. Hold Jump to fill the jump bar. Feed them wheat, sugar, apples, bread, golden carrots or hay to heal them and calm them down. Sneak and right-click to take things off.
- **Pigs:** saddle a pig and get on; hold a carrot on a stick to steer it.
- **Leads:** right-click an animal to lead it. Right-click a fence to tie it there.
- **Name tags:** right-click an anvil while holding a name tag to name it (costs a level), then use it on a creature. Named creatures never despawn.
- **Armour stands:** place them like a block, right-click with armour to dress them, right-click with an empty hand to take it back.
- **Banners:** 16 colours (6 wool and a stick). Put a banner in a 3x3 crafting grid at a crafting table with dyes to add a stripe, border, cross, circle and more. Up to six patterns. A cauldron with water washes off the last one.
- **Paintings:** hang one on a wall and it picks the biggest picture that fits. Uses the pictures from your resource pack.
- **The jukebox** still plays original tunes made for this game. The real music discs are copyrighted, so they are not included.

## 100 more items (version 3.0)

- **From Minecraft:**
  - Copper tools and armour (from raw copper: mine stone below sea level or iron ore, then smelt) and copper and iron nuggets.
  - Netherite (4 netherite scrap and 4 gold make an ingot; netherite scrap comes from mining netherrack or from chests). Put any diamond tool or armour piece with an ingot to upgrade it.
  - Turtle shell (5 turtle scutes), amethyst shards, echo shards and phantom membranes (skinwalkers), the Heart of the Sea, nautilus shells, goat horns, honeycomb and honey bottles.
  - Sweet berries, glow berries, beetroot (with seeds and soup), cocoa beans, chorus fruit (it teleports you), popped chorus fruit and suspicious stew.
- **New food:** cheese, pizza, burger, hot dog, fries, sushi, donut, chocolate bar, ice cream, pancakes, waffle, popcorn, apple and berry pie, muffin, candy apple, toast and honey toast, omelette, sandwich, salad, fruit salad, hot cocoa, apple juice, berry smoothie, energy drink, cotton candy, trail mix and cookie dough. Some give short effects.
- **New gadgets:**

  | Item | What it does |
  |---|---|
  | Magnet | Pulls items to you while it's in your hotbar |
  | Grappling Hook | Pulls you to a block up to 28 away |
  | Dynamite | Throw it; it explodes after 2 seconds |
  | Smoke Bomb | Smoke and 8 s of invisibility |
  | Bandage and Med Kit | Healing |
  | Pocket Watch | Shows the time and day |
  | Depth Meter | Shows your height and biome |
  | Feather Charm | No fall damage |
  | Recall Scroll | Takes you home |
  | Night Vision Goggles | See in the dark |
  | Scuba Mask | Never run out of air |
  | Winged Boots | Faster, with half fall damage |

- **Crafting parts:** flour, rope, cloth, gear, battery, lens, steel ingot, glue, iron plate, circuit.
- **Emerald tools.**
- **Icons:** most new icons are made from the pack's own item pictures, recoloured, so they keep the Minecraft look. The code is in `15zd_items100.js`. Since version 3.1 the rest have Minecraft-style pixel art (see below).

## Minecraft-style textures (version 3.1)

Every block, item, mob and armour texture now comes from the resource pack or is made from it, so the whole game has the Minecraft look.

- **Items the pack has no picture of** (40 of the new foods, gadgets and materials, plus the shield and banners) have pixel art drawn on a 16x16 grid of materials. A small shading engine colours it the way the game's own items are coloured: a dark outline in the material's own colour, light from the top left, shade on the bottom right, five shades per material and a little speckle. The art and the engine are in `15ze_mcart.js`.
- **Made from the pack's art:** the candy apple (the apple with a stick), the pocket watch (the clock with a crown), the depth meter (the compass in blue), the feather charm (the feather with a gold nugget), the smoke bomb (the firework star with a fuse) and the winged boots (the golden boots with wings).
- **Blocks:** pink petals and crystal clusters have new tiles. Every other block was already from the pack or recoloured from it.
- **Screens:** the furnace flame and the arrows in the furnace and the crafting table come from the pack's furnace screen.
- If you load a newer resource pack that has its own picture for one of these items, the pack's picture is used.

## PookieG PvP (version 3.8)

A new mini game: **Mini Games > Battle > PookieG PvP**. Pick the **Game**, the **Teams** (for the Arena) and the number of **Bots**, then press Create. Untick Online Game to play offline against bots; tick it to host a Battle server that others can join.

| Game | How you win |
|---|---|
| PookieG's Arena | A huge cyan arena: a crater of stepped walls, a raised middle ringed by a void moat with four bridges, towers with ladders, walls and pillars to hide behind, a glass spectator platform overhead (you watch from there when you are out) and a ranked duel pad. Free for All, 1v1 Duel (on the ranked pad), 2v2 or Red vs Blue. Last one (or last team) standing. |
| Training Area | Eight target dummies in iron and diamond armour. They don't die and heal when left alone. Damage numbers float up from every hit; the top of the screen shows your combo and damage per second. Leave from the game menu. |
| Sumo | Fists only and no damage: knock everyone off the platform. |
| Box Fight | A glass box with cover. Stone sword, bow and planks to build with. |
| Bridge Battles | Red vs Blue on two islands. Build across and drop into the other team's goal. First to 3 goals. You come back when you fall. |
| SkyWars | An island and a chest each, better loot in the middle. |
| Bed Wars | Two or four teams. Iron and gold come from the generator at your base, emeralds from the middle; right click the emerald block at your base to shop. Break the other beds. Without a bed you don't come back. |
| Build Fight | A big platform and stacks of blocks. |
| Crystal Training | Cyan crystals appear around the arena. Hit them with your sword (1 point) or an arrow (2 points); quick hits in a row add a combo bonus. 90 seconds. |
| Combo Duel | No damage. First to land 25 hits. |
| Parkour PvP | A jump course over the void with gold checkpoints. Punch the others off. First to the diamond finish. |

In the building games you can only break blocks that players place (wool, planks, end stone, glass, obsidian, ladders) and the beds. Teammates can't hurt each other. The arenas were made for this game.

The code is in `15zo_pvp.js`.

## Windows app

The game also comes as a Windows program. It is the same game as the website, in its own window, and it works offline (online play needs the internet as usual).

- **Minecraft-realzanized-Setup-<version>.exe** installs it for the current user (no administrator needed), adds Start menu and desktop shortcuts, and appears in Settings > Apps for uninstalling. Running a newer installer updates the game in place.
- **Minecraft-realzanized-<version>-win-x64.zip** is a portable copy: unzip it anywhere and run `Minecraft realzanized.exe`.

Worlds and settings are saved in `%APPDATA%\Minecraft realzanized`. They stay there if you uninstall, and both the installed and the portable copy use them. The app keeps its own saves, separate from the website's (a browser keeps those to itself).

**F11** (or **Alt+Enter**) toggles fullscreen. The developer tools can't be opened in the app. On laptops with two graphics chips, the app uses the stronger one. Links to websites open in your normal browser.

**Updates.** Put your website's address (for example `https://your-name.github.io/minecraft-realzanized/`) in `desktop/update-url.txt` before building, or in the `update-url.txt` next to the installed `.exe`. Each time the app starts, it checks that address. When the website has a newer version, the app downloads it in the background and asks to restart. This keeps app players on the same version as website players, which servers require. If no address is set, the app plays the version it came with.

The program is not code-signed, so the first time it runs Windows SmartScreen may say "Windows protected your PC": press **More info**, then **Run anyway**.

**Building it.** Run `./build-windows.sh` (on Windows in Git Bash; it also works on macOS and Linux, and Wine isn't needed). It needs Node.js 18 or newer and Python 3, and `makensis` from NSIS for the installer (without NSIS it makes the portable zip only). The results are in `desktop/dist/`. The app's code is `desktop/main.js` (Electron), the installer script is `desktop/build/installer.nsi`, and `desktop/build/afterPack.js` sets the `.exe`'s icon and version details.

## Laptop Optimizer (version 3.7)

Two new buttons in **Options > Video Settings**:

- **Laptop Optimizer: ON/OFF.** While you play, it checks the frame rate every two seconds. If the game is running slowly, it lowers the resolution 10% at a time (down to half), then the render distance (down to 3 chunks), then the particles. When the game runs smoothly again, it gives them back one step at a time, never above your own settings. The button shows what it has changed, for example *ON (70% res, 5 chunks)*. On battery (where the browser can tell), it caps the game at 60 fps to save power and lifts the cap when you plug in; your saved setting doesn't change. It is off by default. When it is on, the "Running slowly" tip doesn't appear.
- **Optimize for This Device...** reads the name of the graphics chip and looks at the computer's processor cores and memory. It then picks the settings: Potato for very basic chips, Low and Balanced for most laptops' built-in graphics, High for strong built-in graphics (Iris, Apple M-series), and High or PEAK for a graphics card. It also turns the optimizer on.

The code is in `15zn_optimizer.js`.

## Waypoints (version 3.6)

Press **B** (or **Waypoints** in the game menu) to open your waypoints. Type a name (like *Home*), pick a colour and press **Add here** to mark where you are standing.

- Each waypoint shows on your screen as a diamond with its name and distance (*Home 152 m*). When it is behind you or off to the side, an arrow at the edge of the screen points the way. Waypoints in another dimension aren't drawn; the list says which dimension they are in.
- In the list you can **Hide**, **Rename** or **Delete** each one, or turn them all off with **Show on screen**. In Creative, **Go** teleports you there.
- Where you last died is marked by itself (**Last death**).
- Waypoints are saved with your player (in your worlds, and with your player data on servers and Realms), so they follow you, and other players don't see them. The code is in `15zm_waypoints.js`.

## Structures, villages and secret bases (version 3.5)

Worlds made from version 3.5 on (generator 4) have big structures. Each kind has a grid of large cells and each cell may hold one, at a place picked from the seed. Where two would overlap, the same one always wins, so every player sees the same world whatever order they explore it in. Older worlds don't get them, so nothing lands on top of what you have built. Operators (or anyone playing alone) can find the nearest one with `/locate <structure>`.

| Structure | What is there |
|---|---|
| **The Fallen Kingdom** | A ruined castle on a levelled hill: curtain walls with battlements, four towers with ladders, a gatehouse with a fallen portcullis, a courtyard with a well and barracks, and the keep. **Traps:** arrows fly in the gate passage, and the floor in front of the keep gives way into a pit. **Hidden passage:** the wall behind the throne is cracked bricks; break through to the vault (diamonds, gold, relics). **Boss:** the **Fallen King** rises from his throne when you enter (320 health, gold armour, a boss bar; he slams the ground, his armour takes 30% of each hit, and he calls two Ancient Knights at half health). Ancient Knights guard the courtyard. |
| **The Lost Laboratory** | Under a small iron hut with a ladder: a quartz and iron hall with glass tanks (one still holds a Deep Sea Guardian), benches with brewing stands, iron cages, an office and a reactor room. Escaped experiments wander inside. |
| **Sky Ruins** | Floating islands high above the land, with vines hanging below, a ruined quartz temple, smaller islands joined by broken bridges, and chests. |
| **The Underground City** | A huge cavern deep underground with streets in a grid, stone houses (some fallen in), lamp posts and a tower in the plaza reaching the roof. A long stairway leads down from a ruined gateway on the surface. Knights, Void Stalkers and skeletons guard it. |
| **Deserted Pirate Ships** | At sea: a dark wooden hull, two masts with tattered black sails, a crow's nest, a captain's cabin, cannons, a hold below, and a skeleton crew. |
| **Cliff and swamp villages** | Houses on hillsides with steps down the slope; huts on stilts joined by boardwalks among lily pads. **Villagers** live there: right click one to trade (farmer, librarian, priest or butcher, each with their own trades). |

**Secret bases**, each hidden in its own way:

- **Waterfall Hideout:** a room in a hillside behind a curtain of falling water.
- **Mountain Bunker:** an iron hatch near a mountain top; a ladder leads down to a bunker.
- **Giant Tree Base:** a huge hollow tree with a door at its foot, a ladder inside and a treehouse in its crown.
- **Hollow Mountain Base:** a tunnel in a mountainside leads into a great dome with a house and a field inside.
- **Fake Lava Pool:** a pool of lava that isn't (the **Fake Lava** block). Step in and you drop into water, inside a base below.
- **Hidden Library:** stairs go down from a small ruin and end at a wall of bookshelves. Walk up to it and it slides open.
- **Bedrock Laboratory:** a lab at the bottom of the world, walled with bedrock. A narrow shaft with a ladder leads down to it from just under the surface.
- **Ocean Floor Bunker:** a bunker of prismarine and glass on the sea floor. A dry glass tube with a ladder goes up to a little raft with a lantern.
- **Abandoned Mine Base:** old tunnels with rails, supports and cobwebs, and the miners' base at the end. A shaft under a wooden headframe leads down.
- **Village Underground Lab:** in a cliff village, one house's carpet hides a ladder down to a lab.

The code is in `15zk_structs.js` (the framework, the big structures, the villages, the Fallen King, villagers and trading) and `15zl_bases.js` (the secret bases, Fake Lava and `/locate`).

## Eight new biomes and eight new creatures (version 3.4)

Worlds made from version 3.4 on use generator 3, which adds eight biomes placed by climate next to the others. Older worlds keep the land they were made with, so nothing already built moves.

| Biome | What is there |
|---|---|
| **Crimsonwood Forest** | Dark red crimsonwood trees (some huge, with branches and hanging leaves), red leaves drifting down, a red mist at sunset. Ruins buried under the forest floor: a broken pillar and a vine-hung hole lead down to an old room with a chest. |
| **Crystal Fields** | Open meadows of **Glowing Blue Grass**, blue orchids and crystal clusters, giant leaning crystals, and **crystal caves** underground (hollow rooms lined with crystal and crystal ore). |
| **Frozen Hollow** | Snowy hollows with frozen trees, **frozen lakes**, **abandoned frozen villages** (broken huts of snow bricks and spruce, a frozen well, chests) and **Frost Ore** in the stone, which drops **Frost Shards**. |
| **Ashlands** | **Black Ash** ground with basalt and magma, **volcanoes** with lava in their craters, **rivers of lava**, burnt trees and basalt spires. **Ash storms** roll in now and then: the sky goes dark and ash blows past (everyone sees the same storm). |
| **Forgotten Jungle** | Tall jungle trees and giant 2x2 ones hung with vines, **overgrown temples** (stepped mossy pyramids with a chest inside), **ruined stone bridges**, and **hidden villages** of huts on stilts joined by rope bridges. |
| **Dreamshroom Woods** | **Dream Moss**, giant glowing purple **Dreamshrooms** in a purple mist, glowing spores in the air, and **mushroom houses**. Dreamshroom caps drop **Dreamshroom Spores**: brew them at a brewing stand for a **Potion of Night Vision**. |
| **Bone Valley** | Hills covered in bone, **giant fossils** half buried in the ground, and **fossil caves** (a cavern with bone in the walls, a skeleton and a chest of **Ancient Relics**). |
| **Abyssal Reef** | Parts of the deep ocean where the floor drops a long way, covered in **glowing coral**, with **giant sunken ruins** of prismarine and sea lanterns. |

The new creatures (spawn eggs and `/summon` work for all of them):

- **Moss Golem**: an old stone golem overgrown with moss, now and then in woods by day. It fights monsters near it and throws them in the air. It only fights you if you hit it. Takes a quarter less damage.
- **Cave Merchant**: a rare trader deep underground (you hear him humming in the dark). Right click him to trade: he sells things for emeralds (diamonds, golden apples, ender pearls, name tags, Night Vision potions...) and buys what you dig up (coal, iron, gold, bones, Frost Shards, crystal shards; an Ancient Relic is worth 8 emeralds). Each merchant has his own trades.
- **Void Stalker**: a purple shadow at night in the Crimsonwood, the jungle, Bone Valley, the Dreamshroom Woods and the Frozen Hollow. It teleports behind you, and away when hit. Its hits weaken you.
- **Crystal Beetle**: a harmless glowing beetle with crystals on its back (Crystal Fields and Crystal Forests). Drops crystal shards.
- **Ash Walker**: a charred walker of the Ashlands, out by day too. Its hits set you on fire.
- **Deep Sea Guardian**: guards the Abyssal Reef. It keeps its distance, charges a beam for two seconds (you see it go from purple to yellow) and fires it for 6 damage.
- **Dream Fox**: a lavender fox of the Dreamshroom Woods. Tame it with **Sweet Berries**; it follows you and fights for you.
- **Ancient Knight**: a knight in old armour in the Crimsonwood and Bone Valley at night. Strong, and its armour takes 40% of every hit. Sometimes drops an Ancient Relic.

New blocks and items: Crimsonwood logs, planks (they work in every wooden recipe) and leaves, Glowing Blue Grass, Frost Ore, Black Ash, Dream Moss, Dreamshroom caps and plants, glowing cyan and pink coral, Frost Shards, Dreamshroom Spores, the Potion of Night Vision and Ancient Relics. Four crystal shards make a Blue Crystal block. The code is in `15zi_biomes.js` (the biomes) and `15zj_mobs3.js` (the creatures).

## Realms (version 3.3)

A Realm is a server world that stays online when its host leaves. To make one, open a world to a server (**Open to Server** in the pause menu, or **Host a Server**) and set **Realm** to **On**. Players join it with its address like any server.

- **The host leaves:** the player who has been on the longest takes over hosting straight away, from the live world, and everyone else carries on with them after a moment of loading. Bans, the whitelist, operators and the names registered with passwords all carry over.
- **Copies:** every minute or so (and soon after someone joins) the host sends everyone a copy of the whole world, compressed and a little at a time so the game doesn't stutter. Each player's copy is also brought up to date with what they see when they leave.
- **Nobody is on:** anyone who has played on the Realm can open it again. Join it from the server list as usual; if nobody is hosting, your game opens it from your copy and hosts it. If two people open it at the same moment, the second one joins the first.
- **Copies that went separate ways** (two people played it at different times without meeting) can't be merged. When you join a Realm whose world doesn't contain your copy's latest changes, your copy is kept as a Singleplayer world called "... (your copy)".
- The Realm lives only in the players' browsers, so if nobody who has played it opens it, it isn't online. There is no server of ours involved: it runs on Photon like any other server.
- **Coming back keeps your things** (3.4): leaving and joining back gives you what you had: inventory, armour, off-hand item, XP, health, position and dimension. Everyone's latest player data is shared with everyone on the Realm every few seconds, and the host sends its own when it leaves, so this works when someone else has taken over hosting or when the Realm is opened again from a copy.
- The code is in `15zh_realms.js` and `15zhk_keep.js`.

## The sea update (version 3.2)

- **Squid** (the resource pack's own squid) and **fish**: cod, salmon (cold water and rivers), tropical fish (eight colours, in schools) and pufferfish. Fish swim in schools, dart away from you, and flop about and suffocate on land. Pufferfish puff up when you come close and poison you on touch. Hit a squid and it squirts ink in your face.
- **The Megalodon** (200 health, deep ocean only, rare). It finds you in the water or in a boat, circles closer and closer, then charges with its jaws open. A bite does 10 damage, knocks you out of your boat and closes its jaws over your screen. You hear a heartbeat while it is near. Drops 2 to 4 **Megalodon Teeth** (two teeth and a stick make a **Shark Tooth Sword**: 8 damage, 900 uses), raw fish and sometimes a Heart of the Sea.
- **The Kraken** (300 health, very deep ocean, mostly at night, rare). It lies on the sea floor, rises under swimmers and boats, grabs you and drags you down, squeezing every 1.5 seconds. Its eye fills your screen when it grabs you. It lets go after about 6 seconds or when you deal it 40 damage. Drops ink (black dye), nautilus shells, the **Kraken Eye** (eat it for Strength and Absorption) and often a Heart of the Sea.
- Both have boss bars when they are close. Spawn eggs exist for all of them, and `/summon megalodon`, `/summon kraken` and so on work.
- Sea creatures run their own swimming code (`15zg_sea.js`): they move freely in all directions in water and keep to it. The host runs them and sends what the big ones are doing to everyone, so the jaws, tentacles and scares match on every screen.

## The Poolrooms (version 3.2)

The game has a noclip glitch: sometimes you end up inside a block. That glitch is still there, but now it takes you somewhere: if your head is inside a solid block for more than half a second, or you fall out of the bottom of the Overworld, the screen tears and you wake up in **the Poolrooms**.

- An endless maze of small white tiles, beige floors, still pools of water and humming ceiling lights that sometimes flicker. There are halls, tall halls with pillars and ceilings hanging down in blocks, and low tiled corridors. You arrive at a random spot far from the middle.
- **The exit:** in every 96 x 96 block stretch there is one short wall standing on its own with a dark doorway and a green **EXIT** sign above it. Walk through the doorway to go back to where you were before you glitched. Dying in there sends you home as usual.
- **Watchers** live there: tall, thin, pale things with a face. They don't move while you look at them, and come for you fast when you don't. Stare at one too long and it rushes you anyway. When one reaches you, it is very close for a moment. More of them come the longer you stay.
- The Poolrooms' tiles can't be broken in there. They are a dimension like the Nether (`15zf_pool.js`): built from the world seed the same way on every computer, saved with the world, and it works in multiplayer (each player who glitches goes on their own; if the host isn't there, your own game runs the Watchers).
- The tiles and the light panels are in the Creative inventory if you want to build your own.

## Same version for everyone

Every player builds the world from the seed on their own computer, so players on two different versions of the game see different terrain and biomes. Servers now let in only players on their own version (`15zb_versync.js`). Someone with an older page is told to reload. If the host is the one behind, the player is told to ask the host to reload. The server list shows a server's version when it differs from yours. A page that has been open for a while checks every 10 minutes for a new version and offers to reload.

## Accounts

Sign in with a name and a password: press **Sign In** under your character on the title screen (or **Options > Profile > Sign In**). Once you are signed in, the button shows your name; press it to sign out. You need to be signed in to join or host a server.

- **How it works:** there is no account server (the game runs from GitHub Pages and Photon), so your account is worked out from your name and password. PBKDF2-SHA-256 with 200,000 rounds turns them into a P-256 key pair. The same name and password give the same account on any device. Upper and lower case in the name don't matter.
- **Servers remember you:** the first time you join a server, it stores your name with your public key in its world save. Every later join must carry a fresh signature from the matching private key. That signature is tied to that server's room, its host and the time, and can only be used once. Someone joining with your name but a different password is turned away: *"The name ... is already registered on this server with a different password."* They can't get your inventory, items, position or operator powers there.
- **Hosts never see your password or private key**, only your public key, so a host can't sign in as you anywhere else.
- **Forgotten password:** it can't be reset. An operator on a server can free your name there with `/account reset <name>`, and the next person to join with it registers it. `/account list` shows the registered names.
- **Signing out:** the account is remembered on the device until you press Sign Out. While you're signed in, your name can only be changed by signing out.
- **Limits:** a name is protected on each server from the first time its owner joins it. On a server you have never joined, whoever joins first with a name registers it there.

## Keeping servers open

- **Big messages:** Photon Cloud disconnects a client that pushes about 500 KB through it in a short time. The data a joining player gets (every changed block in the world) grows past that in a well-played world. Messages over 24 KB are now compressed (deflate), cut into 24 KB parts and sent about 9 a second. Everything sent after a big message waits for it, so events always arrive in order. Messages meant for one player are only sent to that player.
- **Reconnecting:** if a connection drops, the game reconnects and rejoins the same server: guests try for 24 seconds, the host for 90 seconds (re-opening the server if it emptied). Everyone waits 20 seconds for a missing player or host before counting them as gone, and someone who was cut off doesn't drop everyone else when they get back.
- **Background tabs:** browsers slow page timers in background tabs, down to once a minute after a few minutes. A small worker (`08c_netkeep.js`) ticks every 50 ms. It keeps the heartbeat and Photon's keep-alive going, and while the tab is hidden it runs the world at 20 ticks a second.

## Mystical forests, ruins and skinwalkers

- **Item names:** point at an item in any menu to see its name and enchantments. On a touch screen, tap it.
- **Forests:** forests, birch forests and dark forests have deeper green grass, leaves and tall grass, green mist, drifting motes and weeping willows hung with leaves and vines. The forest grass is a new texture made from the pack's own grass and dirt. Grass outside the forests is unchanged.
- **Hearts:** the health hearts are blue (#3938e5).
- **Ruins:** every ruin has a small buried vault under the chiseled stone brick in the middle of its floor. The chest inside holds common supplies 4 times out of 5. The other time it's a treasure chest: always an Enchanted Golden Apple, plus diamonds, a diamond block, emeralds, golden apples, enchanted diamond weapons, tools and armour, a Totem of Undying, bottles o' enchanting and more.
- **Enchanted Golden Apple:** Regeneration II (20 s), Absorption IV (2 min), Resistance (5 min), Fire Resistance (5 min).
- **Skinwalkers:** go two in-game days without sleeping and they spawn at night (one at a time, two after four days). A skinwalker copies the skin and name of one of the players and keeps its distance, watching. When you look straight at it, get close or hit it, it twists and stretches into its true shape, a gaunt figure nearly 3 blocks tall. Then it hunts you, leaping at you, and a boss bar shows its health (80). Daylight sends it away and sleeping resets the count. `/summon skinwalker` brings one in for testing.

## Beating the game: the Nether, the End and the Ender Dragon

Survival now has a full journey from the first night to the credits.

**A more natural Overworld (new worlds)**
- New worlds use a rebuilt terrain generator: continents and oceans, long **mountain ranges** with stone cliffs and **snow-capped peaks**, rolling hills, and **rivers** winding through their own valleys to the sea. The world is 160 blocks tall to fit the mountains.
- Biomes are placed by temperature and rainfall, so cold, temperate and hot places sit next to each other the way they should, and every border is blended. The six custom biomes are all still there, mixed in with new vanilla ones: **Birch Forest**, **Taiga** (spruce and pine), **Savanna** (acacia), **Desert** (cactus, dead bushes), **Dark Forest** (2x2 dark oaks, mushrooms), **Windswept Hills** and **Rivers**.
- More plant life: tall grass, ferns and large ferns, eight new flowers and the two-block lilac, rose bush and peony, red and brown mushrooms, sugar cane on river banks, pumpkins, boulders, fallen logs, ponds and lava pools, cave mouths, and **ruined portals** with a chest of loot.
- Worlds saved before this update keep their old terrain (and get strongholds too), so nothing you built moves.

**Water, lava and fire**
- Water and lava now **flow**: water spreads 7 blocks and falls, lava spreads 3 (7 in the Nether), two sources make an infinite water source, and when they meet you get **obsidian** (from still lava) or **cobblestone**. Buckets pick up and pour both. Water boils away in the Nether.
- Fire looks and behaves like the game's: animated flames on all sides, smoke, crackling. It spreads to wood, leaves, wool and grass (more easily upward), burns blocks away, is started by lava next to flammable things, and burns out (forever on netherrack); rain puts it out.
- Beds: you wake up next to your bed after dying; if the bed is gone you go back to the world spawn.

**The Nether**
- Build an **obsidian frame** (at least 4 wide and 5 tall, corners optional, up to 23x23) and light it with **Flint and Steel**. Stand in the purple swirl for 4 seconds. Portals link like the game: 1 block in the Nether is 8 in the Overworld, and an existing portal nearby is used, otherwise a new one is built for you.
- The Nether: huge caverns, a lava sea, soul sand, gravel, magma, glowstone, nether quartz ore, fire, mushrooms and nether wart.
- **Nether Fortresses**: nether brick bridges on tall arches, **blaze spawners**, a nether wart garden and treasure rooms.
- New creatures: **Zombie Pigmen** (neutral; hit one and they all come for you), **Ghasts** (their fireballs explode; punch one back), **Blazes** (fireballs, drop **Blaze Rods**), **Wither Skeletons**, and Magma Creatures.

**Strongholds and the End**
- **Endermen** roam at night (don't look them in the eye) and drop **Ender Pearls**. Throw a pearl to teleport. Blaze Rod -> 2 Blaze Powder; Blaze Powder + Ender Pearl -> **Eye of Ender**.
- Throw an Eye of Ender and follow it: it flies toward one of the three **strongholds** hidden deep underground 640-1150 blocks from the middle of the world. The portal room has 12 **End Portal Frames** over a pool of lava; fill them all with eyes to open the **End Portal**.
- **The End**: a dark floating island of end stone, ten obsidian pillars with **End Crystals** (two in iron cages), endermen everywhere, and the **Ender Dragon** (200 health, boss bar). It circles, strafes you with breath, charges, and lands on the exit portal to breathe acid. Crystals heal it: break them first (arrows work). Beds explode outside the Overworld...
- When the dragon dies the **exit portal** opens and the **Dragon Egg** appears. Jump in for the ending (our own words), then you are back home. The fight stays won in your save.

**Feeling more like the game**
- **Experience**: orbs from creatures and ores, a level bar above the hotbar, and the classic level-up sound.
- **Weather**: rain (snow in cold places and high up), dark thunderstorms with lightning that can start fires, and rain sounds.
- **Beds**: sleep through the night and set where you respawn.
- Ambient sounds in caves, underwater, the Nether and the End; lava pops and crackling fire; portal hums; the Nether's red haze and the End's dim sky.
- The vanilla blocks above use the resource pack's own textures only. **No existing texture or block design was changed.**

Multiplayer: everyone can be in a different dimension. Players only see the people in the same dimension as them, block changes and portals are shared, and creatures and dropped items in a dimension the host isn't in run on the computer of the player who is there.

## The Battle mini game


Open `index.html` in a browser, or host it with GitHub Pages (below).

- **Play Game**: Battle vs bots on Temple, Cavern, Cove, Crucible or Skyhold
- **Temple** (new): a ruined stone-brick temple deep in a jungle cave, after the Battle key art: centre chests inside the temple and in the shrine on top (ladder inside), a lily-pad moat you can cross by bridge, stepping stones or the lily pads themselves, a jungle floor with ruins and trees, and a gallery round the cave wall
- **Bots that play like players**: they keep a sensible inventory, loot, then go hunting (with route-finding over stairs, ladders and drops), shoot with bows at people they can't reach, and give up on anything they can't get to instead of standing still
- **Play Online** (in Mini Games): Battle Servers on Photon, the same server system as Survival multiplayer
- **Enchanted items**: Sharpness, Knockback and Fire Aspect swords and axes; Power, Punch, Flame and Infinity bows; Protection armour. They show a purple glint, list their enchantments in the inventory tooltip, and turn up in chests (more often in the centre ones). Turn them off with **Enchanted Loot** in Game Rules.
- **Console look and feel** (matched to Xbox One Edition Battle footage): raised console HUD with the 8-slot player colour strip, a small animated model of you on the left, kill messages in the chat area, contextual button prompts, "Invulnerability wears off / has worn off! Fight!" messages, rounds that start behind a "Downloading terrain" loading screen with tips, block info panels when you look at a block, and an end-of-round scoreboard with kills, awards, favourite weapon, damage inflicted/received and round time. In-Game Tooltips and Animated Character can be turned off in Video Settings.
- **Practice**: lobby town with a movement playground (ice, slime, soul sand, cobwebs, ladders, slabs, stairs, water)
- **Help & Options**: name, skin, round length, hunger rate, item respawn, grace period, Showdown, Take Everything, central spawn, bots, maps, Battle Royale settings


## Host on GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repo: **Settings > Pages > Build and deployment**, set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. After a minute the game is live at `https://<your-username>.github.io/<repo-name>/`.

### Online multiplayer for the Battle mini game (Photon servers)

Battle uses the same Photon server system as Survival (see Multiplayer above), with the same Photon App ID.

- **Mini Games → Play Online** opens **Battle Servers**: your saved Battle servers (a separate list from the Multiplayer screen) and **Battle servers online now**, the public Battle and Battle Royale servers in your home region. Each row shows the address, the mode, the next or current map, whether it is in the lobby or mid-round, the MOTD, players and ping. Join Server, Direct Connection, Add / Edit / Delete and Refresh work as on the Multiplayer screen.
- **Host Server** opens the Battle create screen (above) with Online Game ticked: pick the address (`name` or `name:region`), MOTD, max players (up to 20), public listing and an invite list, then Create Casual or Create Competitive. Competitive servers say so in the list. You are the host: you run the bots, chests and round timer, and you set the game rules from the lobby. Battle servers can also be hosted from Multiplayer → Host Server.
- The host's commands work here too (`/kick`, `/ban`, `/pardon`, `/op`, `/whitelist`, `/list`, `/msg`, `/say`, `/time`, `/stop`); the pause menu has **Server Settings** while you host.
- **When the host leaves:** quitting closes the server for everyone ("Server closed"). If the host's connection drops instead, the round carries on: the next player becomes the host (bots included) and the server keeps its address and listing. The bans and whitelist stay with the old host.
- If you're not the host, taking from chests, picking items up and dropping them happen instantly on your screen; the host checks each move and takes an item back only if someone else got it first. After a round everyone goes back to the lobby.

`server/server.js` (`node server/server.js`, or `npm start`) still serves the game files on your network if you'd rather not use GitHub Pages; online play itself goes through Photon.

### Resource packs

Players can load any Java Edition resource pack (`.zip`) or a client `.jar` they own from **Resource Packs**. Packs are kept in that browser only. Both 1.8 and modern file names are supported, including `sounds.json` sound events.

**Java keys:** F5 cycles first person / third person behind / in front, F1 hides the GUI, F3 shows the debug screen, T (or /) opens chat in multiplayer.

**Mouse:** some Mac browsers report mouse movement too big while a button is held, which made the camera turn faster whenever you clicked. Mac Click Fix (Controls, Auto = on for Macs) undoes it: it learns how much the browser inflates movement from how fast you move just before and after each click, and divides it back out. Controls > Raw Mouse Input picks between raw input (no OS acceleration) and normal input; Auto uses normal input on Macs.

**Connection:** the Tab lobby panel and the F3 screen show your ping and which server you are on, and you get a warning in chat if it stays above 250 ms. Lag comes mostly from distance: host in the Photon region closest to your players.

**Options & mobile:** Help & Options opens Java-style Options screens (Video Settings, Music & Sounds, Controls, Game Rules, Maps). Mobile Controls (Auto/ON/OFF) adds a touch joystick, drag-to-look, tap-to-attack, hold-to-use and buttons for jump, sneak, sprint, inventory and drop. Settings are saved in the browser.

**Default packs:** `pack.zip` (Template Resource Pack 1.8) and `sounds.zip` (Enhanced Audio r7) sit beside `index.html` and load automatically when the page is hosted (GitHub Pages, or any local web server). Browsers block this when you double-click `index.html` from disk, so either host it or load the packs once from the Texture Packs menu.

**Dressing Room:** the player preview beside the title menu opens the Dressing Room, where you can set your name and import your own skin (64x64 or legacy 64x32 PNG). Imported skins are saved in your browser and sent to other players in online games.

**Title logo:** `logo.png` beside `index.html` is the Minecraft:realzanized title logo (loaded automatically when hosted; if the page is opened straight from disk a drawn version is used instead). Mini Games shows `logo_battle.png`. Replace `logo.png`, or pick an image under Texture Packs → Title logo image, to use your own.

## Editing the code

The game lives in `src/` (numbered JavaScript files plus `shell.html`); `vendor/photon-realtime.js` is the Photon Realtime JavaScript SDK (browser build). After editing, rebuild the single file:

```
python3 build.py
```

| File | What it does |
| --- | --- |
| `01_core.js` | Math, noise, zip reader |
| `02_blocks.js` | Blocks, shapes, procedural textures |
| `02b_biomeblocks.js` | New biome blocks and ores, and their textures |
| `03_items.js` | Items, 1.8 stats, loot tables, icons |
| `03b_survitems.js` | Gems and raw metals, mining speeds, what each block drops |
| `04_world.js` | Battle maps, lobby town, Battle Royale, lighting |
| `04b_maps.js` | Cove, Crucible and Temple |
| `04c_inf.js` | Endless world: chunk ring buffer, biomes, terrain, caves, ores, trees and structures, chunk lighting, streaming |
| `05_gl.js` | WebGL, compact chunk meshes, models, item meshes |
| `06_pack.js` | Resource pack loader |
| `07_game.js` | Entities, combat, hunger, effects, projectiles, drops |
| `07b_mcphys.js` | Java Edition movement physics (20 TPS) |
| `08_net.js` | Multiplayer core (host rules, host hand-over); the old relay clients, no longer used by the menus |
| `08b_photon.js` | Photon Realtime transport: servers by address, the lobby list for the server browser, error messages |
| `09_flow.js` | Match flow, lobby, chests, MCBR timeline, net events |
| `10_bots.js` | Bot AI, including route-finding |
| `11_render.js` | Audio and rendering |
| `11b_gfx.js` | Graphics presets, world/sky/water shaders, shadows, bloom, day/night, ambient particles |
| `12_hud.js` | HUD |
| `13_ui.js` | Menus, input, local player |
| `14_main.js` | Main loop |
| `15_survival.js` | Survival: worlds and saving, loading, death and respawn |
| `06b_derive.js` | New block and item textures made from the resource pack's own art |
| `15b_craft.js` | Recipes, inventory screen, furnace, placed chests, tool abilities, durability, Survival name tags |
| `15c_lcecraft.js` | Console-style crafting screen |
| `15d_gadgets.js` | The unique tools |
| `02c_moreblocks.js` | TNT, wool colours, lanterns, biome bricks, stone types and the other new blocks |
| `03c_moreitems.js` | Mob drops, dyes, new foods, tools and weapons |
| `06c_derive2.js` | Textures for the new blocks and items, mob skins from the pack |
| `15bz_morerecipes.js` | Recipes and smelting for the new things |
| `15cz_tabs.js` | The new recipes on the crafting screen tabs |
| `15e_mobs.js` | Mobs: models, AI, spawning, multiplayer sync, explosions and TNT, mob radar |
| `15f_locator.js` | Multiplayer locator bar |
| `15g_creative.js` | Creative mode: item menu, flying, instant breaking, pick block |
| `15h_servers.js` | Servers: the Multiplayer and Battle Servers screens, hosting, joining, bans/whitelist/kicks, saved player data, Tab player list |
| `15i_commands.js` | Chat commands, run on the server host with operator permissions |
| `15l_combat.js` | Java 1.9+ combat for Battle and Battle Royale: attack cooldown, damage, crits, sweeps, shields, the off hand |
| `15k_minigames.js` | Tumble and Glide: arena and course generation, rules, rounds, elytra flight, bots, HUD and results |
| `15j_battlecreate.js` | The Battle create screen (Casual / Competitive) and the Competitive rules; its picture is `battle_art.jpg` |
| `02d_vanilla.js` | Vanilla blocks: birch/acacia/dark oak/spruce leaves, plants and flowers, flowing water and lava levels, nether and End blocks, portals, beds |
| `03d_vanillaitems.js` | Ender pearls and eyes, blaze rods, buckets of water and lava, nether items; mining times and drops for the new blocks |
| `04d_terrain.js` | Terrain v2: continents, mountains, rivers, climate biomes, new trees and plants, ruined portals, strongholds, loot chests |
| `04e_dims.js` | Nether and End generators, Nether Fortresses, the End island, pillars and exit portal |
| `06d_vanillapack.js` | Foliage tints and derived tiles (turned bed tops, End portal) from the resource pack |
| `15bw_vanilla.js` | Recipes, fuel and smelting for the vanilla things |
| `15m_dims.js` | Dimensions: travel, saving all three, Nether and End portals, flowing liquids, fire, buckets, beds, pearls, eyes, multiplayer |
| `15n_mobs2.js` | Nether and End creatures, spawners, fireballs, the Ender Dragon fight, End Crystals, boss bar |
| `15o_atmos.js` | Experience, weather and lightning, ambient sounds, the ending, menu entries |
| `15q_news.js` | Version number and the What's New update log |
| `02e_allblocks.js` | The rest of the vanilla blocks: stained glass and terracotta, panes, crops, farmland, saplings, doors, trapdoors, cake, rails, redstone decorations, enchanting table, anvil, cauldron, brewing stand |
| `02f_rotate.js` | Turned blocks: the extra ids for each facing and axis, the turned tiles, and the placement rules (`orientFor`) |
| `03e_allitems.js` | The rest of the vanilla items: hoes, seeds and crops, fish and the fishing rod, books, bottles, brewing ingredients, records, minecarts, maps, fireworks; mining for the new blocks |
| `15r_allitems.js` | What they do: farming and crop growth, trees from saplings, doors, the enchanting table, anvil, brewing stand, cauldron, jukebox tunes, fishing, spawn eggs, fireworks, maps, and all the new recipes |
| `02g_redstone.js` | Ids for every state of the redstone blocks, rails, banners and note blocks |
| `03f_rsitems.js` | Mining and drops for the redstone blocks |
| `06e_rsdust.js` | Tinted redstone dust for each power level |
| `15s_redstone.js` | The redstone engine: power, dust, torches, repeaters, comparators, pistons, hoppers, dispensers, note blocks, command blocks |
| `15t_vehicles.js` | Rail shapes, minecarts, boats, riding, and saving these per dimension |
| `15u_horses.js` | Horses, donkeys, mules, saddled pigs, leads, name tags, armour stands |
| `15v_banners.js` | Banners and patterns, paintings |
| `08c_netkeep.js` | A steady clock from a worker, which keeps networking going in background tabs |
| `15z_netkeep.js` | Background heartbeats and world ticks, and the reconnecting messages |
| `02h_lush.js` | The mystical forest tiles (grass, leaves, tall grass) without a pack |
| `06f_lush.js` | The same tiles made from the resource pack |
| `15w_tips.js` | Item names when pointing at or tapping a slot in any menu |
| `15x_forest.js` | Forest fog and willows, which columns are forest, the Enchanted Golden Apple, the ruin loot |
| `15y_skinwalker.js` | Skinwalkers: spawning, disguise, transformation, hunting, boss bar |
| `15za_accounts.js` | Accounts: sign in, key derivation (PBKDF2 + P-256), signed joins, the host's checks, `/account` |
| `15zb_versync.js` | Version check on joining, version in the server list, "new version" notice |
| `15zd_items100.js` | The 100 new items: definitions, icons, recipes, drops and what they do |
| `15ze_mcart.js` | Minecraft-style pixel art for items and tiles the pack has no picture of, and the shading engine that draws it |
| `15zf0_poolface.js`, `15zf_pool.js` | The Poolrooms: the noclip glitch, the tiled maze, the exit, the Watchers |
| `15zg_sea.js` | The sea update: squid, fish, the Megalodon and the Kraken, their swimming, scares and boss bars |
| `15zh_realms.js` | Realms: copies of the world for everyone, hosting handed over when the host leaves, opening a Realm from your copy |
| `15zhk_keep.js` | Keeping your things: the full player save, Realm players' data shared between everyone, the Sign In button |
| `15zi_biomes.js` | The eight new biomes: their blocks, land, trees, structures, weather and loot |
| `15zj_mobs3.js` | The eight new creatures: models, skins, behaviour, the Cave Merchant's trades, where they spawn |
| `15zk_structs.js` | Big structures (the Fallen Kingdom, the Lost Laboratory, Sky Ruins, the Underground City, pirate ships), villages, the Fallen King, villagers and trading |
| `15zl_bases.js` | The secret bases, Fake Lava and `/locate` |
| `15zm_waypoints.js` | Waypoints: markers and distances on screen, the list (B) |
| `15zn_optimizer.js` | The Laptop Optimizer and Optimize for This Device |
| `15zo_pvp.js` | PookieG PvP: the arena, the ten games, the Bed Wars shop |
| `16_guard.js` | Anti-cheat |
| `desktop/` | The Windows app (Electron): `main.js`, the installer script and the icon; built by `build-windows.sh` |

## Coming next

Structures (Lost Civilization, Sky Castle, Overgrown Temple, Forgotten Village, mushroom villages, villages), the bosses (Ancient Golem, Frost Dragon, Magma Titan) and the End cities.

## Credits

- Battle Royale rules and the Easter-head structure follow the MinecraftBattleRoyale datapack by Zakru.
- Inspired by Minecraft: Legacy Console Edition Battle by 4J Studios / Mojang.
