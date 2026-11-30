# Magaluf 2012 soundtrack (Version 88)

Seven tracks made with PixelLab music in the Version 85 style (beat and bass lead, dry stabs, no soaring melody), each
made into a loop. They're in Tim's PixelLab music library under the names below. The game is already wired for them
(`MAG_MUSIC` in `tools/v86/mag2012.js`, loop points from `tools/v88/music.json`): it looks for each file at
`web/music/v88/<file>` and, until the file is there, plays the track the stage had before.

PixelLab's file host is blocked from Claude's sessions, so the files have to be downloaded by hand: open each loop in
the PixelLab music library, download the MP3 and save it under the file name below. Nothing else needs changing.

| Save as `web/music/v88/` | PixelLab library name | Stage | bpm | Loop (s) | Replaces |
|---|---|---|---|---|---|
| `magcheck.mp3` | mbc-mag-check (loop) | Check-in (the Inn, the pool) | 124 | 41.517 to 87.144 | beach |
| `magstrip.mp3` | mbc-mag-strip (loop) | School Disco (the strip) | 128 | 40.658 to 95.732 | club |
| `magkelly.mp3` | mbc-mag-kelly (take 2) (loop) | Billy No Mates (Kelly) | 130 | 39.915 to 100.672 | lockdown |
| `magtim.mp3` | mbc-mag-tim (loop) | Down to Your Pants (Tim) | 132 | 35.434 to 107.687 | deepcover |
| `magseb.mp3` | mbc-mag-seb (loop) | Lost Property (Seb) | 140 | 34.064 to 88.981 | codered |
| `magroof.mp3` | mbc-mag-roof (loop) | Rooftop Rampage | 138 | 44.350 to 127.813 | heist |
| `magboss.mp3` | mbc-mag-boss (loop) | every Magaluf boss | 150 | 34.435 to 92.044 | boss2006 / bosselba |

Each loop request made two takes; take 1 of each is the one wired in (the loop points above belong to it). Kelly's first
song would not loop, so hers is a loop of the song's second take. The other takes are in the library too if one sounds
better: swap the file and copy its loop points into `MAG_MUSIC`.

Not done yet, because both need the files: loudness matching (the Version 85 tracks sit at -14.3 LUFS; these play at
volume 1 for now), and finding the first beat in Kelly's track so the MC clash's beat ring follows the music exactly
(it counts at 130 bpm from the stage clock for now, as before).

Prompts (all 70 s asked; excluded: vocals, singing, fade out, orchestra, pads, guitar solo; the boss allows orchestra hits):
- magcheck: Balearic poolside house: bright four-to-the-floor drums, crisp offbeat hats, bouncy plucked FM bass, dry sunny piano-style stabs, a few quiet steel-drum blips late on.
- magstrip: 2012 big-room electro house: pounding kick, a snare-roll build into a fat buzzing FM bass riff, dry detuned stabs, quiet square blips.
- magkelly: UK bassline house: punchy drums with a strong clap, a warping wobbly FM bassline, dry organ stabs, a quiet vocal-chop blip; a cheesy bar with a mirror ball.
- magtim: comedic 2-step: swung drums, sneaky plucked FM bass, stop-start dry stabs like someone tiptoeing, a cheeky square riff late on.
- magseb: 2012 half-time dubstep: heavy half-time drums, a growling wobble bass that gets angrier, dry low stabs, a hi-hat that speeds up.
- magroof: dark trance: driving drums, rolling offbeat and sixteenth-note FM bass, gated minor stabs, a quiet square arpeggio late on.
- magboss: 2012 hard electro boss: hammering riffs on dry stabs, orchestra hits, driving distorted sixteenth-note FM bass, big snare fills.
