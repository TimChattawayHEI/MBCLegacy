# Things to Do

## New (30 October)

### Combat
- [x] Super recharge is too slow. Either speed up how fast the bar refills, or add pickups that top it up
  - Done (V65): fills about three times as fast per hit, and knockouts and food top it up too
- [x] Back kick is pointless. Drop it and put the special on that button
  - Done (V65): U, V and the touch button where BACK was fire the special. With a weapon and no special ready, it throws the weapon
- [x] Seb's headbutt (mini special): redo the animation as a spring-loaded headbutt. He arches his back first, then snaps forward into it
  - Done (V65): leans back on the coil, then snaps through with a quicker, longer lunge
- [x] Check every other lad's special animations for their supers and fix any that look off
  - Done (V65): all nine fired in game. Fixed Sam's lights out, where foes' speech bubbles floated in the dark. Worth a look on a real phone too

### Art
- [x] Rebuild the health bars in Meshy
  - Done (V65): gunmetal plate, boss bar frame and glass-tube fills; the other HUD panels match
- [x] Pearcy's golf mini-game (The Long Drive): fix what's broken, and give it Meshy graphics
  - Done (V65): the lake at golden hour painted in Meshy. Played through on desktop and phone with no errors; the one thing found broken was the swing meter's words sitting on the yard labels. Tim: if something else was broken for you, say what and I'll fix it

### Bugs
- [x] Hidden characters (Thet, Ash) can be selected before they're unlocked, and the game bugs out. Locked lads must not be pickable anywhere
  - Done (V65): the online lobby, a guest who hadn't picked, the pub and a carried-on run could all hand you a locked lad. One check now covers every route

### Also done 30 October (Tim's chat requests)
- [x] Faint joins on Charing Cross and the Smoking Area smoothed
- [x] Fishery pegs, Jo's rota, Nozzer's chair and the smoker repainted in Meshy
- [x] Every place-to-place join in the stage pictures blended (Arrivals apron to hall, and the rest)
- [x] Boss intro cards with Meshy portraits for every boss
- [x] Seb redrawn from Tim's photos: buzz cut, ginger stubble, no sunglasses, no camo (grey-olive shirt over a white tee, jeans, boots, watch)
  - Done (V68): every move, his select pose, his portrait (also his group chat face) and his title pick card. Same frame counts, so his timings haven't changed. `tools/v68_build.py` patches the page directly like V66 and V67

### Updates
- [x] In-app updates: the app downloads only the changed game files from GitHub and restarts itself, no APK download. A full APK only when the Android side changes
  - Done (V66): the card says UPDATE READY and Restart switches it in (or it goes in next time the app opens). Everyone needs this one APK the old way first; the first real in-app update will be the build after it. Not yet tried on a real phone
- [x] 15 November, Tim: "Updates in game are not working anymore", after build 181 (the new soundtrack). Checked: the release, its file list and all 87 changed files on GitHub are right, and the app's own updater code (Ota.java, run off the phone against the live release) takes 175 to 181 in 10 s and an older APK to 181 in 25 s. What changed is the size: 47 MB (62 MB from an older APK) against about 16 MB before, and the game showed nothing until all of it had downloaded, said nothing if it stopped, and waited 20 minutes before trying again. Closing the app throws away a part-done download
  - Done (V85, page only, so no new APK needed): on the menus the card now says DOWNLOADING with files and MB done; if it stops, UPDATE STOPPED with the reason and Try again, and it tries again by itself after a minute. `tools/v85_upd_build.py`, test `tools/v85/updtest.py` (fakes the app's updater; passes)
  - A phone still on 175 has to get 181 the old way first (keep the game open on a menu on wifi for a few minutes until UPDATE READY shows, or install the APK from the releases page); after that the card shows progress
- [ ] Android side, next time an APK is needed anyway: keep a part-done download across restarts (Ota.startup deletes `stage`), so a big update can finish over several sessions. Not worth forcing a full APK on its own
- [ ] Online lobby: warn when the two phones are on different versions (they'd drift out of sync), with an update button

### Tidy-ups (30 October evening)
- [x] Select screen: the lad's name (and the stage and difficulty headings) off the comic bursts; the name in the lad's colour
  - Done (V67)
- [x] Select screen: lad tiles, chapter tabs and stage list in the same type as the footer buttons; no cut-off "TAP A LAD..." hint on phones
  - Done (V67)
- [x] The Long Drive: yard markers upgraded
  - Done (V67): the fishery's Meshy peg boards standing in the lake with the yards on them (every 100 in red)

### Joins, blockers and fire (30 October, late)
- [x] Soundz FM roof: the parapet broke into a corner where the Master Control fight is. Now one straight wall and railing; the corridor ends at the ROOF door set in the wall
  - Done (V69), Meshy repaints
- [x] Elba Arrivals: the hard cut from outside to the hall. Now the terminal front ends in a corner, the hall is seen cut away, the full ARRIVI/ARRIVALS sign, and the floor meets the apron along a slanted kerb
  - Done (V69)
- [x] Orpington: the station front and the door out to the platform repainted so nothing cuts or sticks out over the floor; a ghost of the bench removed
  - Done (V69)
- [x] Charing Cross: the floor started over the tracks, so you could stand on the train or the buffers. The floor now starts at the platform edge, the columns, bins and signs block you, and the lines down the floor are smoothed
  - Done (V69)
- [x] Things painted on the floor block the way (the dive bar's end wall by the back door, the pergola post, the stools; the Soundz decks, sofa, door, air con box and mast; the plane and tug; ticket machines, seats, vending machine, open doors and benches; lamp posts, phone box and the underpass pillar; Charing Cross columns; the sandcastle)
  - Done (V69): FLOOR_BLOCK in tools/v69/v69.js, for players, foes and allies. If one feels wrong in play, it's a line in that list
- [x] The train: the carriage end looked stuck on and after the first carriage cut a window in half. Each carriage now draws its own walls and the end wall matches the carriage
  - Done (V69)
- [x] The N47: the grab poles were stubby poles on red blocks. Now floor to ceiling yellow poles with a red STOP button
  - Done (V69)
- [x] Carp Diem car park: two overlapping silver cars and a see-through red car. Now one estate, the smoker, then the red hatchback by the gate
  - Done (V69)
- [x] Faint joins on Ramsden's road and in the night fishery's sky smoothed
  - Done (V69)
- [x] The fire on the burning Espace, Ramsden's wrecks and bins, and the drive's crash: real animated fire (flames lick up and break off, sparks, glow) instead of rows of the small flame sprite; the Espace's smoke no longer a dark ball
  - Done (V69)
- [ ] Have a play through every stage on a phone and say if any block stops you somewhere it shouldn't, or any join still shows

### More Meshy (30 October, night)
- [x] The train and the N47 painted in Meshy: proper ceilings with strip lights and floors, no more black above the carriage
  - Done (V70)
- [x] Foreground layer: station columns, lamps, railings and a trolley slide past in front of the fighters (Charing Cross, Orpington, the Frequency, the alley); they go see-through when a lad is behind one
  - Done (V70), `FG_SET` in tools/v70/v70.js. More stages can be added there
- [x] Parallax skies: Elba airport, the beach and the dive bar's track have their sky as a slower layer
  - Done (V70), "parasky" in stages.json
- [x] Pickups and weapons repainted as one matching sheet (the cone, helmet and net kept, Meshy made them worse); the bus pole weapon matches the new grab poles
  - Done (V70)
- [x] Seb's artillery cut-in: the mortar pit painted in Meshy (flare, sandbags, forest)
- [x] Stage titles, GAME OVER and the win banner on a Meshy caption plate; game over and victory pictures behind them
- [x] Darts on a Meshy pub wall with the cabinet open round the board; the kiss game in the Meshy Soundz flat
- [x] App icon (a fist with a sovereign ring over London at sunset) and a splash screen while it loads
  - Done (V70). Shows on the next APK, not an in-app update
- [ ] Tim: say if any foreground piece gets in the way in a fight; it's one line per piece to move or drop

### Story (30 October, late night)
- [x] Comic pages at the big moments: Seb's loft and the jump to 1999, midnight on the millennium, landing on Elba, the Espace, Orpington station 2006, home to the present, arriving at Denise's, the fireball, and Big Gary at the end
  - Done (V71): painted in Meshy (tools/v71/comics.py); captions and speech are in COMIC_PAGES in tools/v71/v71.js, easy to change
- [x] An ending for every lad: finish the campaign as him to collect his, and they go up on a WHERE ARE THEY NOW wall at the Harvest Moon (past the trophy cabinet), where you can read them again
  - Done (V71)
- [x] The damage report after the endings: knockouts, food (and kebabs), specials, times Sam fell asleep, times on the floor, weapons thrown, bosses, rounds bought, lives lost, time, with Marc on the numbers
  - Done (V71)
- [ ] Tim: write the ending line for each lad (Tim, Seb, Pearcy, Byron, Kelly, Marc, Sam, Ash, Thet). Until then each shows "To be continued...". They go in ENDINGS in tools/v71/v71.js, or send them in chat
- [ ] Check the comic pages and endings in an online game (built for one phone; online they're shown on each phone on its own)

## New (31 October): Orpington 2001

A group night out before the 2006 chapter: meet at the Pizza Express bus stop, over the mini roundabout, past Ram Ba Ba, into the Blacksmiths, back to Ram Ba Ba for the coach, then Atlantis in Croydon. Full design in `tools/v72/ORPINGTON_2001.md`; Tim's photos (cleaned crops) in `tools/v72/ref/`.

Real street order, left to right (the mirror shop is past the Blacksmiths, not before it): Pizza Express corner (bus stop) | mini roundabout | Ram Ba Ba (corner of Church Hill, then the Young's frontage) | car park | Blacksmiths' single storey wing | Ye Olde Blacksmith | the mirror and lamp shop with PRIVATE PROPERTY! NO PARKING on its gable.

### Story and chapter
- [x] Decide where it sits in the campaign: between 1999 and Elba 2002 (it's 2001), with the time travel arc landing the lads there
  - Done (V72): between 1999 and Elba in ROUTE, its own chapter tab (ORPINGTON 2001) on the select screen and the route picker. Stages renumbered (ranks are kept by name, so nothing is lost)
- [x] Group chat opener in 2001 SMS speak on brick phones ("c u @ pizza xpress 8, dnt b l8"); a present-day chat flashback (the Blacksmiths is now Aksular, Ram Ba Ba became Fiesta Mexicana)
  - Done (V85): starting the chapter opens a present-day group chat (the Blacksmiths is Aksular now, Ram Ba Ba is Fiesta Mexicana, "Remember the texts? March 2001."), then the March 2001 comic page, then the Nokia. All five Orpington chats are now in 2001 text speak ("c u @ pizza xpress bus stop 8 ... dnt b l8"). Carrying a run on skips the present-day chat. `tools/v85/orpnight.js`
- [ ] Comic pages: Kelly knocked back at the Ram Ba Ba door; the coach to Croydon (replaces a coach fight, since the N47 is already a bus fight); 2am, everyone back on the coach and Kelly asleep on it
- [ ] Tim: confirm the night's details (what time the coach left, any other Blacksmiths or Atlantis stories worth a moment)

### Stages and mechanics (not just left to right)
- [x] 1. Pizza Express bus stop: lads arrive one at a time while you hold the stop against a rival crew
  - First pass (V72): THE HIGH STREET opens with a fight at the bus stop (HOLD THE BUS STOP). The lads arriving one at a time came in V73 (a lad turns up after each wave)
- [x] 2. The mini roundabout: a short Frogger-style crossing (zebra, Belisha beacons, Corsas, the red estate, a bus)
  - First pass (V72): cars come round the roundabout along the road (the moped hazard with a horn first); keep to the pavement. The proper Frogger crossing on its own screen came in V73
- [x] 3. Ram Ba Ba, first pass: no fight; a chalkboard by the shutter says ATLANTIS COACH 10.30 and starts the night's clock on screen
  - Done (V72): ATLANTIS COACH 10.30 pops up passing Ram Ba Ba. The on-screen clock is still to do
  - Done (V85): the night's clock, a Nokia screen at the top of every Orpington place: 20:00 at the bus stop, 20:30 at Ram Ba Ba, 20:40 into the Blacksmiths, 21:20 the pool room, 22:55 the Atlantis queue, and the dance floor's waves carry it to 02:00 at lights up. Each place starts at its own time and ticks a minute every four seconds, never past the next place. After Ram Ba Ba's chalkboard it also shows COACH 22:30, flashing orange from ten to ten
- [x] 4. The Blacksmiths, getting served: stealth in the L-shaped bar. The bar is in the corner so whoever's serving sees down both arms; keep Byron (looks like a kid) out of Sue's eyeline behind fruit machines and seating while the oldest-looking lad goes up
  - Done (V72): Sue pours with her back turned, turns round with a "!" and TURNING..., then WATCHING. Move in her sight (away from the fruit machines) and she clocks you and sends you back to the door; three strikes and it kicks off anyway; reach the bar for SERVED! and 2,000
- [x] 5. The Blacksmiths, it kicks off: Alan and Jeff start it round the pool table at the top of the L. Throwable horseshoes, pool cues and balls, wagon wheels off the walls rolling as hazards, the fruit machine gives a hold/nudge bonus when hit. Boss: Mick ringing the bell, Sue's "OI!" from behind the bar as a stun
  - First pass (V72): Alan (with regulars), Jeff as a mini-boss with his own card, then Mick: haymaker, belly barge down your lane, and LAST ORDERS (the bell brings two regulars in) when he's angry. Sue shouts "OI!" from behind the bar every few seconds: ears ringing for anyone on the floor (jump it). A cue and the fruit machine are there; horseshoes and rolling wagon wheels still to do
- [x] 6. The run back: auto-runner up the High Street to make the coach (bollards, bins, people); miss it and restart the run
  - Done (V85): THE RUN BACK, its own stage between the Blacksmiths and Atlantis. The lad runs by himself, right to left, from Ye Olde Blacksmith past the car park to Ram Ba Ba; up and down change lane, JUMP clears bollards, bins and kegs, A-boards and people have to be gone round (they shout OI!), forward sprints. Each knock is a stumble. A clock counts 10:26 to 10:30 (31 s on normal, 36 easy, 28 hard); the Atlantis coach waits outside Ram Ba Ba. Miss it and the coach pulls away and the run starts again, no life lost. Points for time to spare, a clean run and things dodged; its own rank
  - Art: the street is the Ram Ba Ba and Blacksmiths paintings joined, with the gap (car park wall, trees, the pub's white wing) painted by PixelLab's inpainting, scrolling slowly behind; the pavement is a repeating tile so it moves at running speed; the coach drawn by PixelLab in the style of the 61 bus; the bollard drawn by hand. About 50 generations. `tools/v85/runback.js`, `tools/v85/runback_art.py`, `tools/v85_runback_build.py`
  - Test `tools/v85/runtest.py`: on the route in order, a bot makes the coach first time (1 knock, 9 s to spare), points and rank, and missing it restarts with no life lost. Passes. Online co-op not tried: each phone runs its own lad
- [ ] Tim: play the run back on a phone and say if it's too easy or too hard (the time per difficulty is one line, runLimit), and whether the lads should be running with you
- [x] 7. Ram Ba Ba door: blag mini-game with a nerve meter, tapping to keep Kelly's Mass Head from inflating. Scripted to fail (it's canon): Kelly is refused and sits on the coach till 2am. Playing as Kelly: Snake on his brick phone, with a board
  - First pass (V72): at the Atlantis door, the bouncers let the lads in and turn Kelly away; playing as Kelly, he sits the night out on the coach and the stage ends. The nerve-meter blag and Kelly's Snake are still to do
  - Done (V85): the blag. At the Atlantis door the bouncer asks three questions (always "How old are you?", then two of date of birth, star sign, the wristband, who's on). A nerve meter: HIT when the needle is in the green for a cool answer ("Pisces."); miss or wait and you stammer ("Is that the crab?"), the green shrinks and the needle speeds up. Two cool of three: SMOOTH, 3,000. The wristband gets you in either way. Playing as Kelly the green is a sliver and he's refused regardless. Not done: Kelly's Mass Head inflating as the meter (it's the player's nerve instead)
  - Test `tools/v85/orpnighttest.py`: the chat order, the clock at four places, the blag both ways (SMOOTH and +3,000; silent and no bonus), through to the dance floor, no glitches. Passes
- [x] 8. Atlantis: rhythm brawler, hits land harder on the 2-step beat, strobes reveal foes; ends at 2am
  - First pass (V72): inside, a BEAT ring at the bottom of the screen; hits landed on the beat do 1.6x (ON BEAT!), and a strobe flashes every bar. The 2am finale and the coach home chat are in. Needs a garage track at the right tempo (it uses the Elba club music for now)
- [ ] Mini-games 6 and 7 go in the Harvest Moon arcade once met, like the others

### Characters (PixelLab, Tim has topped up credits)
- [ ] Mick (big, fat, bald, old, East End landlord), Sue (2000s older landlady, short blonde going grey), Alan (thin, blonde, unkempt, always half-cut), Jeff (huge, short dark hair, dirty polo shirt). Lightly tweaked names, since the APK gets passed round
  - Done (31 Oct): looks signed off; idle, walk, attack, hurt and knockdown for all four, plus Sue's shout and Mick's belly charge. Sheets in `tools/v72/src/`, notes in `tools/v72/pixellab_ids.md`
- [x] Build the game sheets for Mick, Sue, Alan and Jeff (as `tools/v53/foe_sheets.py` does), skipping the hit-smear frames noted in pixellab_ids.md
  - Done (V72): `tools/v72/foe_sheets.py` -> web/sprites/{mick,jeff,sue,alan}.png; the template falls and get-ups stitched into one knockdown row
- [ ] Atlantis bouncers, Ram Ba Ba door staff, a rival crew at the bus stop, clubbers
- [ ] Brick phone (Kelly's Snake), pool cue, horseshoe, wagon wheel weapon and pickup sprites

### Backdrops (Meshy, kept true to the photos, same style as the other stages)
- [x] Street strip: Pizza Express corner (dormers, white corner bay, blue roundel, TO LET board, barbers) to the roundabout, Ram Ba Ba (Young's fascia, roller shutter, Church Hill sign, X-pattern window rails, the 2nd floor TO LET board, IB 798 bollard), the car park, the Blacksmiths' wing, Ye Olde Blacksmith (black shutters, anvil and smith bracket sign, brass lanterns, barrel planters, chalkboards, flagpole, planted roof on the wing) and the mirror shop's NO PARKING gable
  - Fixed (31 Oct, Tim's notes): the road past Ram Ba Ba ran into a fence and there were flower beds in it. Ram Ba Ba repainted flat on, the Church Hill junction, the car park behind its wall, and the pavement widening smoothly to the pub; the road now runs straight through to the Blacksmiths
  - Done (first pass, 31 Oct): five panels and three bridges, one 5408 px strip with no visible joins, in `tools/v72/img/orp01/` (see LAYOUT.md there). Painted from the photos with `tools/v72/orp_panel.py`; joins with `tools/v72/bridge.py` (MIX=0 when a bridge keeps the cut)
- [x] No St George bunting on the Blacksmiths (that was the 2002 World Cup); a faded "Artichoke Inn" ghost sign as an easter egg
  - Done: no bunting; the ghost sign is on the end wall
- [x] Blacksmiths inside: the L-shaped room, bar in the corner, pool table at the top of the L, blacksmith's tools, wagon wheels and horse brasses on the walls, fruit machines, seating round the edges
  - Done (first pass): bi0, bi1, bi2, a 3440 px strip: door and seating, the bar jutting out of the corner with a bell over it (Mick's), the pool room with a fire exit
- [x] Atlantis outside: gold ATLANTIS on the navy oval with the merman crest, blue NIGHTCLUB, the white wave-shaped canopy, yellow brick with brown bands, blue bollards, DJ EZ posters in the ornate frames, a NO TRAINERS sign
  - Done (first pass): at0. The canopy's wave ribs run off the right edge; paint one more panel if the stage needs to scroll
- [x] Atlantis inside: dance floor, strobes, the DJ booth with a DJ EZ silhouette (posters and silhouette only, not his likeness or voice)
  - Done (first pass): ai0, DJ EZ banner over the booth
- [x] Atlantis inside: the gold crest on the wall came out looking like an elephant, not a merman. Repaint that bit
  - Done: ai1, a gold merman with a crown and trident
- [ ] Tim: check the panels look right to you (anything missing or wrong from real life), before they go in the game
- [ ] Floors: the strip's pavement and road are painted in perspective near the roundabout; cut a flat walkable floor (as V60 did) when the stage goes in
- [x] Wire the panels into stages.json / MESHY_BG once the strip is signed off
  - Done (V72): `tools/v72/orp_bg.py` fits and tiles them into web/bg/meshy/orp_*.png (drawn by the V64 Meshy code). Atlantis outside and inside joined with a cut-away of the club wall (door2.webp)

### Orpington 2001: still to do after V72
- [x] Tim: play the chapter on a phone (THE HIGH STREET, YE OLDE BLACKSMITH, ATLANTIS) and say what feels off
  - Done (31 Oct): the joins didn't blend, the High Street strip didn't work at all, you could walk up the walls, the crossing was over too quickly, the stealth wasn't explained (ran to the bar and nothing happened), Atlantis's outside to inside join was horrible, under 5 minutes for the lot. All reworked in V73, below
- [ ] The run back up the High Street to make the coach (auto-runner), between the Blacksmiths and Atlantis
- [x] A garage track for Atlantis at a steady 2-step tempo
  - Done: Alarm Call, 134 bpm; the BEAT ring follows the song itself (its loop is exactly 128 beats), so ON BEAT! lands with the music
- [x] Comic pages for the chapter (Kelly at the door, the coach, 2am) in tools/v71/comics.py
  - Done (V73): five pages, `tools/v73/comics.py`
- [x] A trophy for finishing the chapter, like the other chapters'
  - Done (V74): UNDERAGE (finish Orpington 2001), and NOKIA ROYALTY (300 in Snake)
- [x] Mick's boss card art (bosscard/) and Jeff's
  - Done (V74): Alan, Jeff and Mick, painted in Meshy from their sprites (`tools/v74/bosscards.py`)
- [ ] Sue: only her top half shows over the bar, clipped by a fixed line; check it sits right on a phone (looked right in the headless phone shot)

### Orpington 2001 rebuilt (V73, from Tim's play-test)
- [x] No more stitched strips: every place is one screen made from one Meshy painting, with a wipe to the next (`tools/v73/scenes.py`, web/bg/orp/). The High Street is four places (the bus stop, the crossing, Ram Ba Ba, outside the Blacksmiths); the Blacksmiths four (the lounge, the bar, the pool room, back to the bar for Mick); Atlantis two (the queue, the dance floor). Walk off the side the GO arrow points to
- [x] Walking up the walls: each place's floor line measured from its own painting, and the bar, the pool table, the lounge seating and the lamp posts block you
- [x] Bus stop: hold it against the Petts Wood lot; after each wave a lad turns up and fights with you (Sam last: "Bus was late"); they go on ahead to the Blacksmiths
- [x] The crossing is a proper Frogger on its own painted screen: four lanes, three crossings (over, back for Sam's phone, over again with the 61 bus), a hit sends you back to the kerb, mopeds can be jumped
- [x] Getting served explained with a how-to card, Sue's gaze drawn on the floor when she's watching, HIDE spots marked, an ID meter over your head that fills (not instant), an ORDER HERE spot, then carry the pints back to the lads' table (walk, don't run, dodge Alan). Six pints in three trips; IDed three times and it kicks off anyway. Byron gets IDed twice as fast
- [x] Atlantis: a queue down the road that moves only when it's calm; queue-jumpers push in and you sort them out; at the door Kelly is turned away (comic page), then a cut inside. The dance floor is packed with dancers on the beat; a few at a time stop (a "!") and come for you, five waves, then 2am lights on and the last lot
- [x] Comic pages: the bus stop (start), the spilt pint (it kicks off), Mick's last orders, the door, 2am (end)
- [x] Every new mechanic opens with a how-to card (HIT to go)
- [ ] Tim: play it again on a phone. Expected length now around 20 minutes for the chapter
- [x] Kelly's Snake: a bonus round after Atlantis (Kelly on the coach, 11pm to 2am, his Nokia, the battery dies after 90 seconds), then a SNAKE cabinet at the far end of the Harvest Moon with its own board (V74)
- [x] Horseshoes and cart wheels in the pub: horseshoes to pick up, swing or throw (CLANG!); cart wheels roll across the pool room and come off the wall when Mick rings the bell, with an arrow first, and flatten whoever they meet, foes too (V74)
- [x] Tim's notes on 1.81 (31 Oct): the lamp posts outside Pizza Express and the Blacksmiths blocked a big strip of the screen; you could walk up the shopfronts at the bus stop, Ram Ba Ba and the Blacksmiths; the Ram Ba Ba bouncer looked out of place; the Atlantis queue went up faster than it came down (past 50)
  - Done (V75): posts block only a small spot at their foot and are drawn over anyone behind them (you can walk round the back); the street places' floor line moved down to where the buildings actually meet the pavement (FT 406); the bouncer is gone; queue-jumpers no longer add to the queue, it only counts down (10 to the door), with four lots of them pushing in along the way
- [ ] Still on the list: the run back up the High Street to make the coach

### Orpington 2001: its own crowd (V76, 31 October)
Tim: build a bunch of new, unique NPCs with different attacks. Done (V76): ten locals drawn and animated in PixelLab (`tools/v76/pixellab_ids.md`), each with a move nobody else in the game has. They play as a group like the 1999/2006 crowds (flanking, piling in when you're held) and replace the reused 1999 lot in the chapter's fights
- [x] KAPPA KID (the bus stop, Ram Ba Ba): pops his trackies off by the poppers and cracks them like a whip from outside punching range (POPPERS!, TRACKIED!)
- [x] RAZOR KID: rides his Razor scooter straight through you along his line (step out of it), or kicks it at you along the floor (jump it), then has to go and fetch it. Knock him off mid-ride: WIPEOUT!
- [x] FROSTED TIPS: a spinning roundhouse that catches both sides, a knee slide along the floor (jump it), and he stops to check his hair the first time you hit him (he takes extra damage while he does)
- [x] SCRUNCHIE: throws her Nokia 3310, which comes back to her hand (hits going and coming); knock her down and it drops (STILL WORKS). Down to her last mates, she rings her brother
- [x] GARAGE MC (street and Atlantis): gets on the mic, three sound waves roll out (they shove you back, the first one dizzies you close up) and his mates speed up. Get behind him
- [x] THE BUILDER (outside the pub, the bar, the pool room, Mick's bell): an unstoppable shoulder barge that skittles his own lot too, and seeing stars if he hits the wall; throws bar stools (a red ring shows where it lands)
- [x] THE OLD BOY: slow and doesn't flinch; hooks you round the neck with his walking stick from across the room, reels you in and gives you a dig (mash to slip it)
- [x] POOL SHARK (the pool room): a cue jab with twice anyone's reach, and the break: three balls along the floor in a spread that flatten his own lot too
- [x] MOSCHINO (the queue, the dance floor, 2am): shakes the champagne and sprays it; caught facing him, you're blinded (held, slowed, the screen fizzes). Turn your back
- [x] RAVER (the dance floor): glowstick flurries, only on the beat on the dance floor; his whistle sets the dancers round him off early (off the floor it rings your ears)
- [x] Props drawn by hand: the scooter, a bar stool, the 3310 (`tools/v76/props.py`)
- [ ] Tim: play the chapter on a phone and say which of them are too much or too little

### Orpington 2001: lighting (V77, 31 October)
Tim asked what Meshy could do with lighting: it has no live lighting, but it can paint a light map of each place, and the game moves it. Tim chose the glow layers and lighting on the fighters
- [x] Glow layers for all nine places: Meshy repaints each backdrop with only its lights left (windows, lamps, signs, neon, the stage lights); the layer takes its colours from the painting itself so it sits exactly on it (`tools/v77/glow.py`, 81 Meshy credits plus one re-roll for Ram Ba Ba, which Meshy had shifted)
- [x] The places dim a little for the time of night and the glow moves: street lamps flicker, the pub glow breathes, the Atlantis neon buzzes now and then, the dance floor pulses on the beat; a car's headlights sweep along the pavement and shop fronts at the bus stop, Ram Ba Ba and outside the Blacksmiths every so often
- [x] Lighting on the fighters (players, the lads, every foe and NPC): night blue on the street, warm in the pub, purple in the club, and the nearest lights fall on them from their side (street lamps, windows, the pool table lamp, the fruit machines changing colour, headlights, the crossing's cars, the club's sweeping beams). Walk under a lamp and you light up
- [ ] Tim: check it on a phone, that it isn't too dark on the street and that the dance floor (14 dancers, all lit) still runs smoothly
- [ ] Next if wanted: painted lit/unlit pairs for the big moments (Atlantis at 2am with the house lights up, last orders dimming the Blacksmiths)

### Snake on a phone (V78, 31 October)
- [x] Tim: the Snake controls don't work well, maybe an up/down/left/right overlay. Done (V78): on a phone, Snake had no stick and only turned by tapping left/right/above/below the middle of the screen. Now there's a D-pad of four big arrows beside the Nokia (on the right, or the left with the stick set to the right in Settings); a tap anywhere on the pad counts by which way it is from the middle, the arrow lights up, and a swipe anywhere on the screen also turns (every 30 px of finger travel is a turn, so you can steer without lifting). Same on the coach and the Harvest Moon cabinet

### Quality of life (V79, 31 October)
Tim asked for quality of life ideas, then for all six
- [x] The "!" warning before a big move now covers the ten Orpington locals too (the Builder's barge, the Old Boy's hook, Moschino's champagne and the rest), lifted clear of each sprite's head
- [x] How-to cards stop the game the first time only; after that a one-line reminder at the top while you play (Settings: HOW-TO CARDS, FIRST TIME ONLY / EVERY TIME)
- [x] An arrow at the edge of the screen for anyone walking in off it, on every stage (red for a boss)
- [x] Auto-turn on a phone: punch with nobody in front and someone right behind, and you turn round to hit them, unless you're pushing the stick the way you face (Settings: AUTO-TURN, ON / OFF)
- [x] Settings: LIGHTING, FULL / LOW (low keeps the glowing backdrops, skips lighting the fighters, for older phones)
- [x] Orpington stages carry on from the place you'd reached (the bar, the pool room, the dance floor) when you carry a run on after the app closed; RESTART STAGE still starts from the top
- [x] Found while testing: a how-to card appearing mid-punch left the punch stuck (a glitch message on screen); fixed
- [ ] Tim: try AUTO-TURN on the phone and say if it turns you when you didn't want it to

### Menus redesign (31 October, mockups)
Tim: the title goes straight into character select, the options along the bottom are cluttered and hard to read, and the level select is messy now Orpington 2001 is in (the chapter tabs wrap onto two lines). Mockups on a claude.ai Design canvas ("MBC Legacies menu redesign"): a start menu, the lad select, two takes on the level select, and a Ready screen
- [x] Mock up: a start menu between the title and the lads (CARRY ON with the saved run, NEW GAME, PLAY ONLINE, THE HARVEST MOON, TROPHIES, SCORES, SETTINGS; the name and sound top right), so the bottom bar goes
- [x] Mock up: lad select with faces in the roster, the steps as 1 LAD / 2 STAGE / 3 GO, PLAY AS TIM on the card, BACK to the menu top left, nothing else along the bottom
- [x] Mock up: level select A (chapters down the side with a picture each, the chapter's stages as picture cards, START HERE) and B (the years as postcards on a timeline, the stages listed under it)
- [x] Mock up: a Ready screen with the difficulty folded in (Language moves to Settings)
- [x] Tim: pick a level select (A or B) and say what to change, then build it into the 3D title's HTML layer (#t3)
  - Done (V82): Tim picked A. Built into the real menus over the 3D street: the start menu (the lads lined up on the road to its right, the logo above it), the header on the select screens (back, the steps that tick off with what you picked, your name), faces in the roster, the chapters down the side with NEW on Orpington 2001 until you've a rank there, the stages as picture cards, START HERE, then 3 GO. SETTINGS on the menu opens the settings panel on its own. Language moves to Settings
- [x] Tim: Byron's roster picture was just his head next to the others' head and shoulders (his card is a smaller, big-headed figure). Done (V82): each lad's face is framed from his own card (`tools/v82/faces.json`), so they all match
- [x] Tim: wrong card art for Byron and Kelly. Byron's looked like his cartoon game sprite, not the version made from his photo, and Kelly's was far more pixelated than the other lads'. Done (V83): both repainted with Meshy (`tools/v83/ladcards_fix.py`), his photo face first and Tim's card as the style to match, so they're smooth comic art like the rest. The old ones are kept as `tools/v65/img/ladcard/<lad>_v65.webp`. Their roster faces were reframed in `tools/v82/faces.json`, and `tools/v82_build.py` now refreshes the faces when that file changes
- [ ] Tim: try the new menus on the phone (the start menu buttons, the roster faces, the chapter list)

### Hits and specials that look powerful (31 October, idea from Streets of Rage 4)
Tim asked if Meshy could make the attack and hit effects look as clear and strong as SoR4's. Meshy isn't the tool for it: it paints single pictures, and an effect needs 4 to 8 frames that match each other on a see-through background. PixelLab's VFX workbench is built for exactly this (free on the subscription), and most of the SoR4 feel comes from code, not art. What the game has now: one small star spark (`fx/hit.png`) and a round burst (`fx/hitbig.png`), both the same whichever way the hit goes, plus hitstop, shake and the white flash already in place.
- [x] Swoosh trails: a bright arc that follows the fist or foot on every attack (curved for hooks and spins, straight for jabs and kicks), white core, coloured edge, drawn with 'lighter' blending and fading over 3 or 4 frames. Biggest single change
  - Done for Tim (V80): every combo hit (jab, jab, hook, kick) leaves a glowing trail in his colour that follows his fist or foot, white core, snapped to three colours so it sits with the pixel art; the finishing kick's is wider and lingers longer. Shapes are in SWOOSH in `tools/v80/fx.js` (knee and swing are there for Kelly and Sam). Not yet on jump kicks, dashes, weapons or mini specials
- [x] Each lad's own effect colour, the way SoR4 gives each fighter one; used on swooshes, sparks and his special
  - Done (V81): Tim blue, Seb lime, Byron teal, Pearcy gold, Kelly purple, Marc red, Sam pink, Thet silver, Ash ginger orange. Picked so no two look alike in a crowd (Byron, Pearcy, Sam, Thet and Marc moved off their select-screen colours for that). FX_COL in `tools/v81/fx.js` and `tools/v81/sparks.py` if Tim wants any changed
- [x] Every lad's trails fitted to his own moves (V81): the heavies hit higher, Kelly's knee and Sam's big swing have their own shapes, Thet's are half size, and Ash's are all kicks (a low kick and a roundhouse). SW_FIT in `tools/v81/fx.js`
- [x] Directional hit sparks: new spark sheets in PixelLab's VFX workbench that spray the way the hit travels, a light one for jabs and a big one for combo enders, knockdowns and specials. Flip with the attacker's facing
  - Done for Tim (V80): a light spark (flash, ring, forward streak, sparks spraying on) and a heavy one for the finisher and knockdowns, both in his blue. In his PixelLab My effects as "Tim hit spark (light)" and "(heavy)" if he wants to move the sliders; `web/fx/tim_spark.png` and `tim_spark_big.png`
- [x] Combo enders feel heavier: the finisher's freeze is already 0.09s (0.12s for Seb and Pearcy) against 0.05s for other hits, so this is the victim flashing white then the lad's colour, a short sharp shake, and speed lines behind the knockback
  - Done (V85): any knockdown or big hit from a lad. The victim flashes white, then his colour for a moment; a sharp shake; streaks in white and his colour trail behind the body as it flies. Code in `tools/v85/hitfx.js`, patched in by `tools/v85_hitfx_build.py`
- [x] Landing: a ground shockwave ring and dust when someone hits the floor hard
  - Done (V85): a dust ring along the floor and puffs rolling out both sides whenever a body lands hard (knockdowns, throws, KOs), with a small shake for bosses and big lads. In Tim's My effects as "Carp Diem ground slam"
- [x] Specials and supers: a big swirl or burst in the lad's colour at the start, and the screen darkened slightly behind him for a moment (SoR4's star moves do this)
  - Done (V85): a flash, rays, a ring and three arcs whirling out behind him in his colour ("Tim special burst" in his My effects, recoloured for the others by `tools/v85/hitfx_art.py`), and the stage dims for half a second while the fighters stay bright
- [x] Weapon hits and head shots (V85): a hit with a weapon throws a chunky orange THWACK with grit instead of the lad's spark ("Carp Diem weapon thwack"), and a head shot flicks sweat off the back of the head the way the hit travels ("Carp Diem sweat spray"). `tools/v85/hitfxtest.py` shoots each one with the clock frozen
- [ ] Tim: play a few fights and say if the colour flash, the speed lines, the dust ring or the dim are too much or too little
- [x] Mini specials (hold HIT): a signature effect for each lad, made in PixelLab's VFX workbench (in Tim's My effects as "<Lad> mini: ..."), plus a flash of his colour over the screen on the last hit
  - Done (V81): Tim a whirl ring round him and a shockwave at his feet; Seb a BONK burst with cartoon stars; Byron turf and dust sprayed along the slide; Pearcy a white powder cloud with gold glitter; Kelly tyre tracks and sparks off the wheels; Marc a red tornado; Sam a big heart blown forward that bursts into little ones; Thet snapping teeth at ankle height; Ash fiery spinning kicks with a flame ring. Timing and placing in MINI_FX in `tools/v81/fx.js`. The flash is skipped when screen shake is set to less
- [ ] Tim: try each lad's mini special on the phone and say which ones need to be bigger, smaller or different
- [ ] Check it on a phone: effects must stay readable in a crowd and not drop frames on the dance floor
- Where Meshy could still help: painted stills, e.g. a backdrop behind each lad's super cut-in
- [x] Tim: play a few fights as Tim and say if the trails and sparks feel right, then roll them out to the other lads
  - Done: Tim was happy with V80; V81 gives every lad his own

### Things to smash (15 November)
- [x] Every breakable gets three looks from PixelLab: whole, dented and wrecked (V85). One hit dents it, the third breaks it: a white pop, the dust ring, bits in its colour (plus glass for the phone box, vending machine and pub table), the food or weapon jumps out and lands on the side you hit it from, and the wreck stays on the floor for the rest of the stage (the phone box and vending machine still stand, so they sort by depth with the fighters)
  - New kinds, styled off the old bin: red phone box (drawn at 3x so it stands taller than the lads), newspaper A-board, wooden crate, drinks vending machine, pub table with pints, shopping trolley, striped deckchair. The old bin, keg, cool box and suitcase got dented and wrecked looks too (scaled down to match their size)
  - Placed: Frequency (phone box, A-board), Soundz (crate), the fishery and Peg Nine (crate, deckchair), the Social, Dive Bar, Club and both pub rooms (pub table), Arrivals (trolley, vending machine), the beach (two deckchairs), Ramsden (trolley), Orpington Station (vending machine, A-board), Charing Cross (phone box, vending machine), the Smoking Area (crate, trolley)
  - Art in `tools/v85/smash_src` (some PixelLab states came back with a fake grey checker painted behind them; it was cleaned off), code in `tools/v85/smash.js`, patched in by `tools/v85_smash_build.py`. `tools/v85/smashtest.py` shoots every breakable on every stage whole, dented, breaking, mid-pop and wrecked: no page errors, no missing sprites. 230 generations
- [ ] Tim: say if the phone box at 3x looks too chunky next to the painted one on the Frequency (it sits further along the street from it), and if any stage wants more or fewer things to smash
- [ ] Bot note: in the pub's bar room the bot sometimes gets stuck above the counter while the darts thrower hovers at its corner (happens before this change too, 1 run in 5). A real player just steps down; worth a look if anyone reports it

### Livelier backgrounds (15 November)
The Meshy paintings stay exactly as they are: the movement is a layer drawn on top of them (the same place the club's DJ and Ramsden's fires already live), behind the fighters.
- [x] Pilot on The Frequency (V85): the shop neon breathes and BOOKIES stutters out now and then (its glow on the pavement with it), the fairy lights over the shops twinkle, the street lamps glow and have moths round them, one of the underpass strip lights flickers, drops land in the puddles, a black cat sits on the park wall flicking its tail, and a fox trots across the park every so often, back the other way next time
  - Code in `tools/v85/alive.js` (ALIVE lists each stage's signs, bulbs, lamps, strip lights, puddles and critters), patched in by `tools/v85_alive_build.py`. `tools/v85/bulbs.py` finds the fairy-light bulbs in a painting. `tools/v85/alivetest.py <stage> --gif` shoots the stage at a few clock times and records a clip
  - PixelLab critters made for all the stages in one go (25 generations): fox, cat, pigeon walking and pecking, pigeon flying, seagull flying and standing, rat, duck, a carp jumping, heron, dragonfly, moth, a sailing boat, a flag. Strips in `tools/v85/alive_src`
- [x] Tim was happy with the Frequency pilot; rolled out to the other 12 painted stages (V85):
  - Soundz: ON AIR glowing, the records turning on the decks, city lights out of the windows and off the roof, the corridor lights flickering, the mast's red light blinking, the roof fan turning
  - Arrivals airport: the plane's propellers turning, gulls over the hills, the tower beacon, the baggage belt moving, a row on the arrivals board flipping
  - Dive Bar: the telly flickering, the coffee machines steaming, the cigarette machine light; outside, fireflies in the dusk and birds going over
  - The beach: the lifeguard flag flapping (the painted one is painted out under it), the sea glinting, gulls, a sailing boat crossing the horizon very slowly, a gull standing by the towels
  - The club, outside: DISCO and the door neon (DISCO stutters), lamps with moths, lights in the hills, a cat on the wall
  - The Social: the string of coloured bulbs twinkling
  - Orpington Station: lamps and moths, drops in the puddles, the departures board, strip lights, the ticket machines and vending machine glowing, a fox on the far platform now and then
  - Charing Cross: lamps, the big departures board, city windows, pigeons pecking and walking on the concourse, one flying under the roof
  - The Smoking Area: lamps, the green fire door glowing, the air con fan, drops in the puddles, steam off a vent, a cat, rats running along the wall
  - The fishery and Peg Nine: sun (or dawn) glinting on the water, ducks paddling across, a carp jumping now and then, a heron at the edge, dragonflies by the reeds, smoke off the smoker; mist drifting over Peg Nine and a bite alarm blinking
  - Ramsden: windows in the burning towers going on and off (the fires and embers were already there)
  - `tools/v85/alivetest.py` shoots every stage at three clock times with no page errors; bot clears the beach, the fishery, Charing Cross and the alley as before
- [ ] Tim: play a few of them on the phone and say if anything is too busy, too small to notice, or in the wrong place (every position is one number in ALIVE in `tools/v85/alive.js`)

### Sound effects (15 November)
Tim upgraded PixelLab to Tier 2 (sound and music need it; the allowance went to 4,800 generations this cycle).
- [x] 33 recorded takes made in PixelLab (V85) for 27 sounds: punches (3 takes), heavy hits, swings and falls (2 each), KO, ouch (2), grab, throw, landing, the special, glass smash, wood breaking, thunk, dart, pint clink, splash, boom, gunshot, fire, airhorn, record scratch, whistle, door, moped, car horn, snore, spray hiss. Each play picks a take and nudges the pitch a little. Sounds without a take (pickups, the special bar, jumps, the fruit machine, sirens, the jokes) keep their arcade bleeps, and so does every sound while the files load
  - Code in `tools/v85/sfx.js`, patched in by `tools/v85_sfx_build.py`; takes in `web/sfx` (24 kHz mono WAV, trimmed and levelled, 1.3 MB); prompts and PixelLab ids in `tools/v85/sfx_prompts.json`. `?classicsfx` in the address plays only the old sounds, to compare
  - PixelLab's file host is blocked from Claude's sessions, so the files came through a PixelLab sandbox packed into an image; worth knowing if more are made
- [ ] Tim: listen on the sound board artifact (Carp Diem sound board, in your artifacts) and say which takes to redo, and once merged, whether any are too loud or quiet in play (one number each in SFX_VOL)
- [x] Batch 2 (V85): enemies now have voices. A grunt on about a third of their hurts, a cry when knocked down, one voice at a time so a crowd doesn't babble; women (ladette, Lady Addict, ragazza, sunbather, club girl, IT girl, Denise, Sue, Scrunchie) get their own. Also eating (food pickups), picking up a weapon, a jump, a crowd cheer at every stage clear, and a roar when a boss arrives (not on Denise, Sue or Lady Addict). 14 more takes, 15 generations
- [x] Title theme (V85): a new garage track from PixelLab music in the soundtrack's style (132 bpm, FM bass and swung beat lead, sparse square riff), made into a loop: the intro plays once, then 39.1 s to 93.4 s repeats. Plays on the title screen (it was silent), the select screen, the group chats and the endings; the old sequencer tune stays as the fallback. `web/music/title-theme.mp3`, key `title` (with from/end in TRACKS). The second take was refused by PixelLab's music service as too close to a catalogue recording, so it wasn't used
- [x] Tim on the title theme: "amazing, best so far by a lot" (15 November). Worth using PixelLab music for more tracks in the same style
- [ ] Tim: listen to the new voices on the sound board and say if they fit
- [x] Tim, 15 November: "The voice sound effects are very loud over the music" and "every time an npc is knocked down they make a loud groan which is spammed over and over as you knock down big groups of people"
  - Done (V85): measured as the ear hears it, the cries were about 17 dB over the music and the grunts about 14 (the punches about 11), and takes of one voice differed by up to 7 dB. Every voice take is now levelled to match the others (SFX_TRIM) and the voices sit just above the music: grunts lowest, cries and the lad's ouch a little higher, the crowd cheer and a boss's roar higher still (SFX_VOL in `tools/v85/sfx.js`)
  - Knockdowns: a cry at most once every 1.6 s whoever it comes from, one knockdown in three (two in three on the last), the same enemy at most once every 5 s, and no grunt over a cry. Grunts one hit in four, at most every 0.8 s. A crowd of 10 knocked down at once now gives one groan; ten seconds of a busy crowd fight gives about 3 cries and 5 grunts (was about 18 cries)
- [ ] Tim: say if the voices are now right against the music, or want a notch either way (one number each in SFX_VOL)

### The new soundtrack (15 November)
- [x] Every stage and boss track made again with PixelLab music in the title theme's style (V85, Tim: "Yes do them all"): 20 stage keys (garage, soundz, arrival, naval, social, pegnine, airport, road, divebar, beach, club, ramsden, platform, train, terminus, smoking, nightbus, codered, heist, alarmcall) and 6 boss themes (boss, boss1999, bosselba, boss2006, lockdown, lady). Each was asked for in the old track's tempo and feel, then made into a loop: the intro plays once, then the main part repeats, as the title theme does. 356 generations (2,964 left until 13 December)
  - Files in `web/music/v85/<key>.mp3` (128k, cut at the loop end, 41 MB). Loop points, file lengths and loudness-matched volumes in `tools/v85/music.json`; code in `tools/v85/music.js`, patched in by `tools/v85_music_build.py`. Prompts and PixelLab ids in the work notes and the claude.ai project's `soundtrack/README.md`
  - Atlantis: the new Alarm Call is 134.12 bpm with its loop exactly 154 beats, so the BEAT ring follows the new track's own tempo and first beat (measured, not assumed)
  - Coming back from a mini-boss picks up inside the loop, not the intro. A new file that won't load falls back to the old track. `?oldmusic` in the address plays the old tracks everywhere, to compare
  - Six loops clicked at the join (smoking worst, then boss, nightbus, train, arrival, bosselba); the 10 ms before each loop end now blends into the audio before the loop start, and smoking's loop moved 40 ms earlier off a drum hit, so all six join as smoothly as continuous audio
  - Test: `tools/v85/musictest.py` (all 26 decode at the right length, loop points, gain, mini-boss resume, fallback, ?oldmusic, beat phase). Passes
- [ ] Tim: listen on the sound board (Carp Diem sound board, now with a soundtrack section: each track new, a 12 second clip across its loop seam, and the old one) and name any to redo. Redoing one costs about 14 generations
- [ ] The app grows by 41 MB with both soundtracks inside it, and the next in-app update downloads it. Once Tim is happy with the new ones, the old files the new ones replace (about 24 MB in `web/music/`) can go, which also drops `?oldmusic` and the old-file fallback. Keep `alarmcall2`, `deepcover` and `title-theme.mp3`

### Music for the moments and the pub (15 November)
- [x] In the Smoking Area's style, as Tim asked (dark half-time grime, 140 bpm: sparse heavy drums, sub bass slides, dry low stabs, no lead). PixelLab music, about 170 generations (V85; 2,762 left until 13 December)
  - Stings, played once over silence: a stage cleared, the last boss down (the clear sting waits if the boss one is still going), game over, ON THE TAB (then the stage's music comes back after 3.4 s) and each chapter's title page. PixelLab returned full loops rather than endings, so each is the first two bars of take 1 (three for game over) from the downbeat, with a fade. Before this those moments were silent or cut the music dead
  - Own loops for the pub (it played the Social's), darts and the fruit machine, penalties, kiss chase, stay awake, the long drive, Snake, and Kebab Siege (it had the N47's). `?oldmusic` gives each the track it had; a file that won't load falls back to it too
  - Stay Awake's first version had a drone and PixelLab couldn't loop it (twice, not charged); remade with a steady beat. Four loops clicked at the join (pens worst); blended as before
  - `tools/v85/stings.js`, patched in by `tools/v85_stings_build.py` (which runs the music build first); prompts and ids in `tools/v85/music_prompts.json`. Test: `tools/v85/stingtest.py` (13 checks) and `musictest.py` (now 34 tracks). Both pass
- [ ] Tim: listen on the sound board (new sections: the pub and its games, and Moments with both takes of each sting) and say which to swap or redo
- [ ] Garage-style first tries of the pub, pub games and clear sting were made before Tim asked for the Smoking Area style (30 generations); not used

### Songs with vocals and the jukebox (16 November)
- [x] Songs with vocals (PixelLab create_music with lyrics): 14 in the style of the stage themes (MCs on the verses, sung or chanted choruses, the words about the lads): The Frequency (MC Mystery), Soundz FM, Arrivals, The High Street, Ye Olde Blacksmith, Atlantis, The 21:12, The Smoking Area, The N47, Naval Operations, The Social, Ramsden, and two jungle posse cuts (Pass the Mic, Pass the Mic 2 with five different voices). Two takes of each. All on the sound board with their words
- [x] Three guitar songs in a mid-2000s British indie style about the 2006 night out: Orpington Station, Charing Cross, Fourteen Miles
- [x] Sound board: star ratings (1 to 5) for each take, a best-take vote and a top five. Kept on each person's device for now (Copy my votes sends them); it becomes a shared vote once the board's public link is off and people are invited as Editors
- [x] The jukebox (V85), at the far end of the Harvest Moon past the Snake cabinet (the pub is 200 px longer). Three pages: SONGS, GUITAR (both takes as the A side and B side) and SOUNDTRACK (the game's own tracks, offline). The song plays in the pub in place of the pub track while you walk about, pauses during a pub game, goes on to the next song when it ends, and stops when you leave. Art by PixelLab in the style of the arcade cabinet (10 generations)
  - The songs are in `jukebox/` at the top of the repo, not in `web/`, so the in-app update doesn't download them (34 files, about 80 MB at 128 kbps). The jukebox streams them from GitHub (main), so they need signal and only work once this is merged; without signal it says so and the SOUNDTRACK page still works
  - `tools/v85/jukebox.js`, `tools/v85_jukebox_build.py`, test `tools/v85/juketest.py` (opens it, every page, the soundtrack, both sides streaming, STOP, no signal, leaving). Passes
- [ ] Tim: pick a take of each vocal song for its stage (the sound board's votes will help); then each stage plays its song once at the start and drops back to its loop
- [ ] Atlantis's dance floor timed to the vocal garage track's 132 BPM once a take is picked

### Talking portraits (15 November)
- [x] The 12 portraits (the lads, Denise, Jo, Nozzer) talk (V85). When one of them says something in a stage, their face pops up beside the speech bubble and the mouth follows the letters of the line, then shuts; in the WhatsApp-style group chat the newest message's face talks. The Nokia text chats stay still (they're texts)
  - PixelLab drew five mouths per face (shut, a, o, e, f; 3 generations each, 36 in all); only the mouth area was pasted onto the original portraits (`tools/v85/mouths.py`), so the faces stay the hand-made ones. Strips in `tools/v85/talk_src`, code in `tools/v85/talk.js`, patched by `tools/v85_talk_build.py`
- [ ] Tim: say if the face beside the speech bubble is too much in a busy fight (it can be limited to story lines, or made smaller)

### Hand-drawn small effects (15 November)
- [x] The little effects the code drew as plain circles and polygons are pixel art now, on the same grid as the other effect sheets (V85; Tim picked this from the Tier 2 list). Smoke puffs (exhausts, plaster dust, Pearcy's powder, steam) are a cartoon puff that billows and breaks up, in two sizes, and the biggest smoke uses the poof in the same greys; kicked-up dust is the puff in sandy browns; flames are a flame tongue that flares and dies; sparkles a four-point star that pops and shrinks; plus hearts, water drops, the sleep Zs, and debris and glass as chunky outlined bits that tumble a quarter turn at a time. Movement is unchanged; only the drawing is new, and the old drawing stands in until the sheets load
  - The puff and the flame are from PixelLab's effects tool (free; in Tim's My effects as "Carp Diem smoke puff" and "Carp Diem flame lick"); the tiny ones (a few pixels each) are drawn pixel by pixel in `tools/v85/vfx_art.py`. Code in `tools/v85/vfx.js`, patched in by `tools/v85_vfx_build.py`
  - Puffs are see-through as the old ones were (big ones at half), after the first try hid Pearcy inside his own White Out cloud. See-through wind flecks keep their old look
  - Test: `tools/v85/vfxtest.py` (every effect at four moments of its life; `--root` for a before and after). smashtest and fxtest still pass with no page errors
- [ ] Tim: play a few stages and say if any puff, flame or sparkle is too big, too solid or too busy (each is one line in `v85Part` in `tools/v85/vfx.js`)
- [ ] Rings (the shouts and the speaker waves) are still drawn by the code: they grow and travel too far for a fixed sheet. Worth a drawn version if they look out of place next to the rest

### For whoever builds next
- [ ] Re-running `tools/v64_build.py` adds another copy of the Meshy backdrop line in `drawStageBg` each time (there are ten now; harmless but untidy). `title3d_build.py` undoes V65's locked-lad fixes in the page. V66 to V71 patch the page directly for that reason

### The bosses talk (15 November)
- [x] All 18 boss intro cards talk (V85): once the card slams in, the boss's mouth follows the letters of their line, as the lads' faces do, and they let out their own sound in place of the generic roar (a cackle for Lady Addict, a shriek for Denise, a gurgling roar for Big Gary, a wheezy cackle for Nozzer, a drunk shout for Alan...). Covers the Parkie, Master Control, Denise, Lady Addict, Big Gary, Big Gaz, Don Vito, Big Tony and Little Nicky, Il Carabiniere, I Fratelli, the Ticket Inspector, Lewisham Lenny, the Jeweller, the Far Bank, Nozzer, Alan, Jeff and Mick
  - Mouths: PixelLab's mouth tool on a 64px crop of each head (3 generations each), then only the mouth area pasted back onto the painted card (`tools/v85/bossmouths.py`), so the cards are otherwise untouched. Strips, crops and GIFs in `tools/v85/bosstalk_src`
  - Sounds: PixelLab sound effects (1 generation each; they can't say words, so each is wordless), trimmed, limited and levelled with the other voices. About 75 generations in all
  - Code `tools/v85/bosstalk.js`, patched by `tools/v85_bosstalk_build.py`. Test `tools/v85/bosstalktest.py` (every card loads, is shut before it lands and talks after, plays its own sound once, the generic roar skipped under it). Passes
- [ ] Tim: say if any boss's sound doesn't fit (one PixelLab call to redo, about 1 generation)

### Music (31 October)
- [x] Atlantis: use Alarm Call (key `alarmcall`, or `alarmcall2` for the alarm on every other beat). Whoever builds Atlantis: set the stage's `music` to that key. Tim: say which version
  - Done (V72): Atlantis plays `alarmcall` (alarm on every beat). Tim: say if you'd rather have `alarmcall2`; it's one word in STAGES.orp_atlantis in tools/v72/orp2001.js

#### Music available for new levels
All in `web/music/` and registered in `TRACKS` (index.html, after the main table), so a new stage only needs `music: '<key>'`. Each is a seamless loop of about a minute. Source is in the claude.ai project under `soundtrack/`.

| Key | Track | Style | Source |
|---|---|---|---|
| `alarmcall` | Alarm Call (alarm every beat) | Spy-thriller 2-step garage, 134 bpm, G minor, guitar-style chip riff, blaring alarm on the beat. **Used: Atlantis (V72)** | songs5.py |
| `alarmcall2` | Alarm Call (alarm every other beat) | The same with the alarm on beats 1 and 3 only | songs5.py |
| `codered` | Code Red | 136 bpm, A minor, chugging riff, two-tone police siren on every beat (chase feel). **Used: The High Street, Orpington 2001 (V72)** | songs7.py |
| `lockdown` | Lockdown | 130 bpm, C minor, heavy galloping riff, low buzzer on 2 and 4, half-time breakdown. **Used: Mick's boss fight at the Blacksmiths (V72, BOSS_MUSIC.orp_pub)** | songs7.py |
| `heist` | Heist | 138 bpm, F# minor, stop-start octave riff, rising dive klaxon on every bar. **Used: Ye Olde Blacksmith, getting served and the fight before Mick (V72)** | songs7.py |
| `deepcover` | Deep Cover | Four-channel NES-style chiptune 2-step, 132 bpm, E minor, plucky pulse riff, triangle sub with glides | songs6.py |

- [ ] Still free: `alarmcall2` and `deepcover` (the run back to the coach could take Deep Cover). When a level takes one of these, note it here; when a track is clearly not going to be used, delete its file from `web/music/` and its line in `TRACKS` so the app stays small

## New (9 November): voice chat in online co-op

Tim asked if voice chat was possible. It is: the co-op link is already a direct WebRTC connection, and voice rides on it. Two-player co-op first; the Harvest Moon later if it gets used. Plan in `tools/v84/VOICE_CHAT.md`.

### Tim
- [x] Go ahead with the defaults: open mic with a mute button (not push to talk), voice off until you switch it on in the lobby (then it remembers), music dips while your mate talks
- [ ] Sign up for Metered's free Open Relay (20 GB a month) and send the login details. They go in `web/net.json` (format in the README) and reach phones as an in-app update. Until then voice only works where the phones can connect directly
- [ ] Install the new APK when it's out (the update card will offer the download, not an in-app update: the mic permission needs a real APK). Both phones need it for voice

### Build (V84)
- [x] Android: mic permission in the manifest, a `WebChromeClient` that grants the mic only, sound kept on the loudspeaker while your mic is live (unless headphones are in), `MBCNative.canVoice()`, mic off when the app goes to the background and back on when it returns
  - Done (V84): `android/`. Java not compiled here; the branch's APK build is the check
- [x] An audio slot in the lobby's WebRTC offer and answer (`rtcStart`), the mic attached later so muting never touches the connection. Mono Opus, 24 kbps, silence sends nothing
- [x] The relay server in `iceServers` (from `web/net.json`, empty for now); HUD shows DIRECT, RELAY or VIA SERVER, the lobby LINK: THROUGH THE RELAY
- [x] Mate's voice with its own volume; music dips while they talk
- [x] Lobby VOICE pill (top right) and each lad's voice status, a mic button by pause, a speaker mark on your mate's panel when they talk (tap the panel to mute them), M to flip your mic
- [x] Settings: VOICE VOLUME, MUSIC WHEN TALKING (only on an app that can do voice). The online pause is shared with no menu, so mute lives on the HUD instead of in pause
- [x] An old app on the other phone still plays (no voice, the lobby says they need the new app, your mic stays closed)
- [x] Tests: `tools/v84/test.py`, two pages with Chrome's fake mic over the test relay: voice both ways, mute (nothing sent, the mic released), unmute, the music dip, the speaker mark, a full fight with voice on staying in step, the HUD buttons, background and back, quitting, settings, an old-app guest, relay-only with no relay server (falls back to the server). All pass. Headless, the second page runs slow, so its input delay climbs to 11 or 12 frames with or without voice; real phones are the real test

### Real phone checks
- [ ] Two phones on wifi and on 4G: you can hear each other, game sound stays on the speaker, no echo with the sound up, the mic light goes off on mute and when the app closes
- [ ] The input delay (shown on the HUD) is no worse with voice on than off
- [ ] With headphones in, sound stays in the headphones

### Later
- [ ] Voice in the Harvest Moon (needs a hosted voice service; proximity voice at the bar would be the fun bit)

## New (14 November): deeper lad animations, three-quarters on (V85)

Tim asked to spend the spare PixelLab allowance on the lads: more depth, cleaner moves. Every lad is redrawn standing three-quarters on to the camera (Streets of Rage style), with more frames per move and seven new moves. Enemies are unchanged.

### Build (V85)
- [x] Stance picked with Tim from a pilot of Tim side on against three-quarters on: three-quarters on
- [x] All nine lads (Tim, Seb, Byron, Pearcy, Kelly, Marc, Sam, Thet, Ash) redrawn from one three-quarter stance frame each, so every move starts from the same pose: idle, walk, run, jab, cross, kick, flying kick, knockdown and get up, special, mini, grab, knee, throw, pickup, swing, back kick
  - Done (V85): 8 to 12 frames a move where most had 4 to 6; 23 rows a lad. Each lad keeps his own moves (Thet's jumping uppercut and leg sweep, Ash's kicks, Sam's yawn, Kelly's Mass Head, Seb's spring headbutt)
- [x] New moves: a proper jump (crouch, rise, hang, drop, land), the flying kick played right through, a body-shot hurt that alternates with the head shot, a dazed sway (stunned, drowsy), a struggle when netted or grabbed, the dash attack, and a victory pose when the stage is won
- [x] Hit flashes, speed lines and stray specks the generator drew in are cleaned out or left out of the picks
- [x] Ash's GINGER SNAP: the new sheet draws the spin itself, so the old left-right flip is off for him
- [x] `tools/v85/lad_sheet.py` builds each sheet and its frame picks, `tools/v85_build.py` patches the page (re-runnable), `tools/v85/test.py` puts each lad through every state headless. All nine pass with no page errors
- [x] Weapons and effects lined up with the new art (Tim: "special effects and weapons are off a bit")
  - Done (V85): a new two-handed swing row for every lad (`bat`), used for weapon swings and the weapon dash, so a stick or net now swings flat at chest height instead of into the floor. Fist points now ignore boots and Ash's chinos, so a held weapon stays in his hand on every frame. Combo swooshes are placed from each lad's actual fist or foot on the hit frame (`tools/v85/strike.py`, worked out in `tools/v85_build.py`), with an uppercut swoosh for Thet. Kelly's MASS HEAD redrawn (the old run hid his face behind a giant fist and drew its own blast) and the big head now lifts just his head. Kelly's hook lost a stretched-arm smear frame. Kelly's BMX 360 spins again (the Ash fix had switched it off)
  - `tools/v85/fxtest.py` freezes the clock and shoots every lad holding a weapon, mid-swoosh, mid-mini and mid-special, for before and after sheets (`--root` another checkout)
- [x] Enemies three-quarters on, pilot: the Townie and the Parkie
  - Done (V85): each kind gets its own three-quarter stance, then idle, walk, attack, both hurts (head and body take turns), a knockdown that lands flat and gets up, dazed and a struggle when grabbed. The Townie also gets a wild haymaker for the second hit of his combo and a jumping uppercut for his anti-air; the Parkie a litter picker stab (the claw forward this time; the first stance held it backwards), his whistle and an overarm lob for the balls. `tools/v85/foe_sheet.py` builds the sheets, `tools/v85_foes_build.py` patches the page (foeFrame learns the new rows only for kinds marked deep, so everyone else draws as before), `tools/v85/foetest.py` freezes the game and shoots each kind in every state
  - Knockdowns (lads and enemies) and the lads' jumps are now drawn on the ground: the game already lifts them, so the art's own height was doubling it
- [x] The rest of the enemies and bosses the same way (roughly 10 to 12 generations a kind), in stage order. `tools/v85/foes/PLAN.json` tracks each sheet (stance, attack note, status); `tools/v85/foes/overrides.json` lists the frames dropped from each row; `tools/v85/clean.py` strips the blood sprays PixelLab adds to hurt frames
  - Done (72 of 72 sheets, plus the Townie and Parkie pilot): bouncer, vibez, chunk, ladette, dti, mc, angler, warden, carpbro, farbank, regular, darts, nozzer, denise, tracksuit, hoodie, lady, sec, handler, ragazzo, ragazza, carab, gianni, marco, luca, paolo, lifeguard, beachm, beachf, mafioso, clubm, clubf, beast, quick, city, itgirl, burb, hoops, snood, puffer, hood, grappler, dipper, lookout, stag, groom, noface, leathers, shades, denim, shellsuit, tuba, commuter, oldboy, smiler, inspector, lenny, jeweller, alan, jeff, sue, mick, kappa, razor, frosted, scrunchie, garagemc, builder, codger, shark, moschino, raver
  - Still to do: nothing. Worth a play-through to spot any frame that reads oddly in motion (hurt rows on shark, moschino and raver had a stray attacker's fist drawn in, so those frames are dropped or re-rolled)
- [x] Bot playthrough of every stage (headless, god mode, tools at /home/claude/work/play in the session): 19 of 21 stages cleared with no page errors and no frame out of range. The Social timed out on Denise (the bot can't wear her down; she clears fine once beaten) and the Kebab Siege is endless by design. The Frogger crossing was skipped. Fixed from the review: the attack wind-up showed the punch already out on razor, garagemc, quick, grappler and tuba (now the stance, then the hit), kappa's whip now cracks on the extended frame, and Big Tony's charge and Don Vito's far move use the right frames
- [x] Bosses now flinch on a hit: a quarter of a second from their hurt rows (head, then body, alternating), skipped while they wind up, strike, charge, lie down or are held, so the AI and the telegraphs are unchanged
- [x] Rows the bot hardly reached, hand-checked with frozen-clock shots (15 November): dazed, grabbed and the anti-air uppercut on all 76 kinds, plus Mick's belly, Denim's slide, the Dipper's steal and dodge, and every boss being held. All read correctly; nothing needed fixing. `tools/v85/foetest.py <kinds> --only dazed,grabbed,uppercut` repeats it
  - Small note: Mick's belly wind-up and barge use his stance rather than a row of their own (the belly itself has one). Fine as is
- PixelLab: about 1,480 of this cycle's 4,800 generations used (Tier 2 from 15 November; resets 13 December)

### Tim
- [ ] Play each lad on a phone and say which moves look off (wrong frame on the hit, a pose that turns his back, size)
- [ ] Thet came out a little smaller than before (37 px tall, was 42). Say if he should be bigger
- [ ] Merge the PR when happy (main publishes the release and the in-app update)

### Later
- [x] The swooshes (`SW_FIT`) were placed for the old side-on sprites: check they still sit on the new fists and feet
  - Done (V85): fitted from the art, see above

## New (30 November): Magaluf 2012, Byron's stag

Byron's stag do, June 2012: a new chapter between Nightlife 2006 and Carp Diem. School disco night on the strip, everyone split up, three stories told side by side, then Seb on the roof of the Inn at 4am. Full design in `tools/v86/MAGALUF_2012.md` (also in the claude.ai project as `claude/MAGALUF_2012.md`); every PixelLab and Meshy id in `tools/v86/ART_LOG.md`.

### First slice (V86, 30 November)
- [x] The chapter in the campaign between the N47 and Carp Diem: its own chapter (MAGALUF 2012, "The stag do", NEW tag) on the 3D select and the route picker; starting it starts at CHECK-IN; the Harvest Moon stop after it
- [x] 1. CHECK-IN: the Inn (the upside-down house across the road), then the pool. POOL OLYMPICS how-to; anyone knocked down at the pool edge goes in (SPLASH!). Boss THE REP: megaphone blasts roll along his lane (jump them, two at once when he's angry), every second blast leaves him HOARSE (dazed); POOL GAMES whistle twice brings in lilo lads
- [x] 2. SCHOOL DISCO: four places down the strip (SHOTZ and PARADISE, BUCKETS, ROO BAR, ZODIAC). The TV crew follows the fight: when the red light's on you're ON AIR, points double and the VIEWERS count climbs (plate at the bottom). Byron gets IDed. Mid-boss THE CRAWL LEADER waves his flag and the crowd comes. Boss THE HEADMASTER: DETENTION freezes anyone in front of him (jump it or get out of his line; miss and NOBODY LISTENS, he's dazed), ASSEMBLY twice brings in the school disco kids
- [x] The 2012 crowd from PixelLab, three-quarters on like V85 (`tools/v85/foe_sheet.py`, strips in `tools/v85/src/m*`): Towel Crew, Lilo Lad (inflatable flamingo), Hen, Bucket Lad, Tout, Shot Girl (lobs shots), Stag Lad (toga), two School Disco kids, the Rep, the Crawl Leader, the Headmaster, the TV cameraman and presenter
- [x] Backdrops: 11 Meshy paintings from research (no trip photos), one per place (`tools/v86/scenes.py` -> `web/bg/mag/`); the TripAdvisor sign on the club painted out
- [x] Chats (present day "Ten years since my stag", June 2012, the strip, 1:10am "where r u") and comic pages pmag, pdisco, ptv (Seb, arms out, middle of the strip); the roof, taxi and wallet pages are painted ready for later stages (`tools/v86/comics.py`)
- [x] How it's built: `tools/v86/mag2012.js`, patched in by `tools/v86_build.py` (re-runnable). Test `tools/v86/test.py` plays the chapter through with a bot (every place, the Rep's megaphone, detention, ON AIR, the ring-outs, no page errors, no missing files). Passes; Orpington and the run back still pass
- [ ] Tim: play CHECK-IN and SCHOOL DISCO on a phone and say what feels off (too easy, the ring-out edge, the megaphone, ON AIR)

### Version 87 (30 November): every stage scrolls, the split stories and the roof
- [x] Tim's feedback on V86: the stages jumped screen to screen; now every Magaluf stage scrolls like Orpington's first level (and the Version 64 stages): one long Meshy picture each, the V86 paintings carried on to the right (`tools/v86/longbg.py`, panels in `tools/v64/img/mag_*`, `tools/v64/meshy_bg.py` -> `web/bg/meshy/mag_*`)
- [x] Tim's feedback: people stood up on the walls and sunbeds ("flying"). Each floor now starts where the painted buildings meet the ground; Check-in has two floors, the street and then the pool deck
- [x] Tim's feedback: the Shot Girl's legs were cut off (her rows were drawn cropped at the hips, so she also looked bigger). Redrawn full length
- [x] 3a. BILLY NO MATES (Kelly; player two online is Marc): strangers adopt Kelly and fight beside him until their pints run out; Tim in his pants runs past the window; Marc turns up; boss MC EGO, the MC clash (hit on the beat to win the crowd, win it and he's booed off; his bars roll along the floor)
- [x] 3b. DOWN TO YOUR PANTS (Tim): the uniform is armour (blazer, tie, shirt, trousers go one by one), then Tim in his pants (a full new lad sheet, `timpants`); Kelly glimpsed in a bar with strangers; THE TAXI RANK: two cabs drive off, the third takes double the fare off your pub tab (or an IOU)
- [x] 3c. LOST PROPERTY (Seb; player two online is Sam): Sam and Pearcy alongside, back up the hill to the Inn; Seb's RAGE bar fills (hits and time), then he rages; the butter knife at the Inn
- [x] 4. ROOFTOP RAMPAGE (your own lad back): the 4am hotel crowd (Dressing Gown, Night Porter, Security); gaps between the roofs (miss the jump: SPLASH into the pool and back to the edge); boss SEB in his school uniform (rants to win back his rage, leaps across in the TV pose, the knife bends); played as Seb, the boss is the HEAD OF SECURITY. Ends with the wallet comic and chat
- [x] Canon-locking: each split story swaps in its own lads for the stage; the roof gives your lad back
- [x] WHERE'S THE STAG?: Byron walks past with a different gang in each split story; get close to spot him (+1500, counted 1/3, 2/3, 3/3)
- [x] Comic pages ptaxi, proof, pwallet in; chats for each story (Tim's time stamps); school uniform unlock flag set at the end of the roof (`settings.magUniform`)
- [x] Test `tools/v86/test.py` plays all six stages with a bot and checks each scrolls
- [ ] Tim: play it on a phone. Things to judge: the floor heights, the strangers, the clothes coming off, the taxi, the gaps on the roof, the MC clash's beat ring
- [ ] Tim: where was Byron all night? (the last chat line is a placeholder; a comic page for it too)
- [ ] Tim: check the new Meshy panels (some repeat a shop or the hotel hut; the bar's window appears twice). V88b repainted the joins, which took out some of the repeats
- [x] The Shot Girl's new walk barely moved her legs: re-rolled (V88)
- [x] The OUTFIT toggle: school uniform sheets for Tim, Seb, Kelly and Marc (V88, see below)
- [x] Uniform sheets for the other five lads: Byron, Pearcy, Sam, Thet, Ash (V88), so all nine lads have one
- [x] Tim's blazer-off and shirt-off looks (V88): two more full sheets, `timb` (shirt and tie) and `tims` (bare-chested), so the strip-down goes uniform, shirt and tie, bare chest, pants
- [x] Trophies: AS SEEN ON TV, DOUBLE FARE, WHERE'S THE STAG?, LOST PROPERTY, BARE MINIMUM, MC MISTRE (V88)
- [x] The taxi rank and the MC clash as pub cabinets (V90, see below)
- [x] Boss card art for the Rep, the Crawl Leader, the Headmaster, MC Ego and the Head of Security (V88)
- [x] Seb's boss card (V90)
- [x] The chapter's own music (V88): seven PixelLab tracks (a stage theme each, plus a Magaluf boss theme), made into loops and wired in (`MAG_MUSIC`, `tools/v88/music.json`)
- [ ] Tim: download the seven loops from the PixelLab music library into `web/music/v88/` (names and file names in `tools/v88/MUSIC.md`). PixelLab's file host is blocked from Claude's sessions. Until each file is there, its stage plays the track it had before
- [ ] Once the files are in: match their loudness to the Version 85 tracks, and find the first beat of Kelly's track so the MC clash's beat ring follows it
- [x] BlackBerry-era phone screen for the 2012 chats; the present-day group chat comes first (V88)

### Version 88 (30 November): Magaluf's neon, trophies, BlackBerry chats and the school uniform
- [x] Dynamic lighting for every Magaluf stage (`tools/v86/maglight.js`, `tools/v86/lights.py`): the neon signs and lamps are found in the paintings and glow on their own layers (steady, buzzing, chasing), the night stages are dimmed so the neon carries them, the signs spill colour on the pavement, the club has beams and a mirror ball, the TV crew has a camera light, the taxis have headlights, and the lads and foes pick up the colour of the lights they walk past
- [x] Six trophies for the chapter; finishing it unlocks the school uniform
- [x] The 2012 chats on a BlackBerry (BBM, its keyboard and the time of night), opened by today's group chat
- [x] School uniform sheets for all nine lads: `timu`, `sebu`, `kellyu`, `marcu`, `byronu`, `samu`, `pearcyu`, `thetu`, `ashu` (`tools/v85/lad_sheet.py`, rows in `tools/v85/src/<lad>u`). Byron's stag cameo walks past in his too. The lads wear them on the night stages of Magaluf, and everywhere once OUTFIT is set to SCHOOL UNIFORM (in settings, after finishing the chapter). A lad in uniform still draws his weapon
- [x] Boss intro cards: the Rep, the Crawl Leader, the Headmaster, MC Ego, the Head of Security
- [x] Every lad's special and second move redrawn in uniform (V88), so nobody flashes out of it any more
- [x] The jabs kept turning the lads' backs to the camera, so most of them reused the cross as the jab: all seven now have their own (V90)
- [ ] Tim: the uniforms on a phone, and the neon (too strong, too weak?)

### Version 88b (30 November): Tim's bug list from playing Magaluf on his phone
- [x] The scenes didn't join up ("three separate images stuck together"): every join on all six stages repainted. A grey band is blanked round each join and Meshy paints it afresh (`tools/v88/meshy_band.py`, `tools/v88/fix_seams.py`); `meshy_bg.py` matches the repaint's colour to the picture round it and joins it along the least visible line instead of a straight fade. Check-in's street now climbs a few steps up onto the pool terrace; the strip's kerb and road run on from the start. A second, narrower band went over the four places where the first one cut a sign or the pool in half, and the roof's second upside-down house was painted out
- [x] The taxi drove backwards along the pavement: the cab faces the way it drives now, and pulls into the taxi bay on the road behind the pavement (the lad walks to the kerb to get in)
- [x] On the roof you looked like Seb but the portrait and the special were your own lad: the uniform of the lad you played on the stage before stayed on after the roof gave your own lad back. A uniform the game put on is now always swapped for the right one (and taken off when the lad changes)
- [x] The roof gaps were black boxes: drawn as a drop now, the parapet broken at the back with the night beyond, the far block's inner wall lit (it shifts as you scroll), darkness, the pool glinting at the front, a concrete lip either side
- [x] Seb walked straight across the gaps in the end fight: he hops them now, gets knocked back to his own side, and a leap that would land in one lands on the far side. Foes at a gap wait a beat and hop it in an arc (no more standing at the edge for ages, no more teleporting); the mates hop it to follow you; anyone knocked into one still goes in the pool
- [x] Boss fights were hit, get knocked down, repeat. Every Magaluf boss now: covers up after six quick hits (GUARD!, hits bounce off) then shoves, so mashing stops working and the damage goes in his openings; at half health SECOND WIND (a shock ring to jump, then new moves): his rain (beach balls, board rubbers, bottles, Seb's suitcase, radios) landing on rings marked on the floor round you, and for the Rep, MC Ego and the Head of Security a big leap (BELLY FLOP, STAGE DIVE, BODY SLAM) that leaves him STUCK and dazed if it misses
- [x] The Shot Girl still had no legs: her PixelLab character itself was drawn cut off at the hips, so every row made from it was too. A new full-length character (Shot Girl v3, `tools/v86/ART_LOG.md`) and all nine rows redrawn; she's now the same height as the Hen and the School Disco Girl
- [ ] Tim: play the bosses again and say if the guard is too strict (six hits in two and a half seconds) and whether the second-wind moves are fair
- [x] Tim: "the text conversations are very short and not a lot of depth to the jokes". All ten Magaluf chats rewritten, most about twice as long, with the night's jokes planted early and paid off later: Seb's "safe place" (Learnt my lesson in 2006... the wallet was in it all along), Tim packing one pair of pants, Marc refusing to pay for anything (then buying three buckets, then walking everywhere: "Character building"), Sam asleep wherever he sits down, Byron looking 12 (with a pencil case), Kelly renamed Big Kev by a hen do, and nobody, Byron included, knowing where Byron was ("...Long story", left for Tim to fill in)
- [ ] Tim: read the new chats and change anything that isn't how the lads talk (they're in `tools/v86/mag2012.js`, `Object.assign(CHATS, ...)`)
- [ ] "The jump stops working" in the end fight: it was Seb walking over the gap; if Tim meant his own jump button stopped working, that still needs looking at (could not make it happen in the headless test)

### Version 89 (1 December): one long scene a stage, a busy strip, and Seb the toughest fight in the game
Tim's feedback on V88b: "the level joins are still terrible. It should be one long scene like the original levels", "first level of Magaluf looks like everything is closed, not a busy Magaluf strip with flashing lights and signs", "even the old Orpington levels seem more alive, puddles, rain", "the Seb fight at the end is super easy and I know he will be sad if it's not the toughest fight in game".
- [x] Every Magaluf stage repainted from scratch as one continuous scene (`tools/v89/scene.py`): each Meshy panel is given the last HALF of the picture so far and carries it on, every new panel is colour-matched and joined along the least visible line, and a panel that breaks its own picture at the middle (or leaves grey, or repeats a moon or a building) is thrown away and painted again, up to six times. Where a cut still showed, a band round it was blanked and painted afresh (`--band`). `stages.json` "strip": "strip89" makes `meshy_bg.py` use the one strip instead of the old panels and patches
- [x] The strip is open and heaving: SHOTZ, PARADISE, CLUB TROPICANA, THE LIONS DEN, a live sports bar, BUCKETS, THE ROO BAR, MARBELLA NIGHTS, VODKA REVOLUTION, THE OFFICE and ZODIAC with its searchlights, every doorway full, bunting and party lights across the street, the pavement wet with the neon in it. Tim's back streets to the seafront taxi rank, Seb's climb back up to the INN, Kelly's packed bar (dance floor, mirror balls, DJ booth, the stage) and the roof (fairy lights, washing lines, the upside-down house lit up behind) painted the same way
- [x] Moving scenery on every Magaluf stage (`tools/v89/alive.py`, the game's ALIVE system): the fairy lights and bulb borders found in each painting twinkle on their own, rain rings spread on the puddles of the night streets and the roof, gulls over the pool and the roof, a cat and the town's windows going on and off on the roof, a red mast light blinking, a rat by Tim's bins, sun glinting on the pool
- [x] The roof gaps redrawn to sit in the new roof: looking down the hotel's inside wall (balconies, warm lit windows) to the pool far below
- [x] SEB is the hardest boss in the game: 720 health (the next is 640), twice a boss's poise, faster, and three acts, each opened with a shock ring to jump. 1, WHERE IS MY WALLET: a three-punch combo (the third knocks you down), the rant (he heals unless you hit him out of it), the TV-pose leap. 2, THE KNIFE BENDS: RAMPAGE, a charge down his lane (miss and he hits the air-con, dazed), the suitcase rain. 3, FULL RAGE (glowing red): three leaps in a row each landing a shock ring then OUT OF BREATH, EVERYBODY OUT (arms out in the TV pose, then a ring right across the roof), the rant takes three hits to break, and once, near the end, NOT. CALM. gives him a quarter of his health back
- [x] Tim: "Kelly's level still has cuts". Six cuts in the bar (the counter and the dance floor stepping) repainted with bands (`tools/v89/scene.py --band`), this time with no lettering allowed in a repaint (the first try wrote nonsense on the signs: HAPZY HITS, KARAKA), so the new neon there is pictures (stars, music notes, cocktail glasses, beer mugs); four narrow repaints went over the signs the band edges had sliced
- [ ] Tim: play Seb's fight and say if it's hard enough (or too hard): the numbers are at the top of `magSebBoss` in `tools/v86/mag2012.js`
- [ ] Tim: walk every stage on a phone and say where the painting still jars

### Version 90 (2 December): polish
- [x] Seb's boss card: furious in his uniform, stubble (not a beard), the butter knife (`tools/v86/bosscards.py`, `BOSS_ART['SEB (RAGING)']`), so every Magaluf boss now has intro art
- [x] Seb's hill had the same three places twice (Kebab House, Pizza King, Magaluf Club near the start and again near the end): the second run repainted as a churros stand, an INK tattoo parlour and EL LORO, a late bar with a neon parrot (`tools/v89/scene.py --band` now takes `NAMES=` for the places to paint)
- [x] Two new cabinets in the Harvest Moon, past the jukebox (the pub is wider for them), each with its own board (`tools/v90/cabinets.js`). THE TAXI RANK (Tim, in his pants, 4am on the seafront): flag cabs as they pass, OFF DUTY ones never stop, then stop the fare needle in the driver's green band (cheaper scores more, under it he drives off, over it is DOUBLE FARE), clean deals in a row multiply, 90 seconds to get the lads home. THE MC CLASH (Kelly as MC Mistre against MC Ego in the bar): hit the blue beats as they reach the ring (PERFECT or GOOD), keep quiet through Ego's red bars or you're HECKLED, hits in a row multiply, fill the crowd and Ego is BOOED OFF, the beat speeds up over 70 seconds. They open when you finish Down to Your Pants and Billy No Mates
- [x] Proper jabs in uniform for Seb, Marc, Byron, Sam, Pearcy and Thet, and a quick snap kick for Ash (kicks only), all with their chests to the camera (`tools/v86/ART_LOG.md`)
- [x] The test bot walks over to Byron when he passes (it used to miss him) and strips Tim through the game's own strip on a timer (the knockdowns only landed in some waves), so the stag and pants checks don't fail at random any more

### Version 91 (2 December): the lads' ending pages
- [x] A painted comic page for four lads' endings, in the same Meshy style and from the same lad cards as the chapter pages (`tools/v91/endings.py`, `web/bg/comic/pages/x<lad>_0.png`): Seb strolling off a casino's red carpet arm in arm with glamorous women covering him in kisses; Byron refereeing a cup final in a packed floodlit stadium (plain red against plain white, no real club badges); Pearcy fronting his band on a big stage, tin of lager in the air; Sam asleep in a deckchair on the beach while his family build a sandcastle round his feet
- [x] Each page shows before that lad's WHERE ARE THEY NOW? card, at the end of a run (yours, and your mate's online) and when you read his ending again on the wall at the Harvest Moon (`tools/v91/endings.js`). A lad with no page goes straight to his card as before
- [ ] Tim: rewrite the four placeholder captions (`ENDING_PAGES` in `tools/v91/endings.js`) and write the ending lines in `ENDINGS` (`tools/v71/v71.js`); the cards still say To be continued...
- [ ] Tim: ideas for Tim, Kelly, Marc, Ash and Thet's ending pages

## Carried over from the build plan

### Firebase rules (Tim to paste, from the README)
- [ ] One up-to-date rules paste covering everything added since Version 55: shared boards, `players`, `online`, `invites`, `chat`, `saves` and `restore`. Until then scores, presence, chat and cloud saves only half work. Tick this off if it's already done

### Online co-op
- [ ] A proper test with two real phones
- [ ] The pub and the bonus rounds are skipped in an online game
- [ ] Per-player tabs in co-op (competitive totals), whose round it is, and 1v1 darts and penalties

### Real phone checks
- [ ] Friends' scores save to the boards from their own phones
- [ ] The stick dead zone, running and speech bubble sizes feel right on a phone and a tablet
- [ ] Pause menu settings, CARRY ON and chat skip (Version 45) on a phone, and online
- [ ] A full play as Ash on a phone
- [ ] The pub and its mini-games on a phone
