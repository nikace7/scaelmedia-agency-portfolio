# Generation prompts

The prompts used to make the keyframes and clips in Google Flow (Nano Banana for stills, Veo 3.1 for video).
Each clip used the previous clip's end frame as its start frame. `[STYLE BIBLE]` stands for the full style prompt,
pasted at the start of every prompt; Flow has no negative-prompt box, so the negative prompt went at the end as "Avoid: …".

These are the original prompts. Clips were rendered with a violet-blue accent and later graded to amber
(see [case-study.md](case-study.md#4-a-colour-grade-that-doesnt-read-as-ai)).

## Revisions that mattered

- **"Letter" → "sheet of glass".** "A frosted glass letter" made Veo draw an alphabet glyph on the glass.
  Clips 3 and 7 were re-rendered describing "a thin rectangular sheet of frosted glass", with
  "NO alphabet characters, NO lightning, no cross-dissolves" added.
- **Clip 3 growth.** The first version looked like a circuit board; the re-render asked for organic, thread-like
  growth out of the envelope.
- **Loops.** Loop clips use the same image as start and end frame, then are played forward and backward on the page
  so the seam is invisible.

## Style prompt (put this at the start of every prompt)

```
Premium 3D CGI render, high-end tech brand commercial aesthetic, Octane/Redshift quality.
Pure obsidian black void background (#050505) with soft vignette fading to black at edges.
Materials: polished liquid chrome and frosted translucent glass.
Single accent color: electric violet-blue glow (#6C5CFF), used sparingly as emissive light.
Soft rim lighting, subtle volumetric haze, gentle caustics, shallow depth of field.
Minimal, clean, luxurious, cinematic. Ultra-detailed, 8K.
```

## Negative prompt (use with every prompt)

```
text, letters, words, numbers, typography, watermark, logo, signature, UI, people, hands, faces,
colorful background, gradient background, clutter, multiple light colors, camera shake, fast motion,
cuts, scene change, flicker, morphing artifacts, warped geometry, low resolution, blurry, noise
```

---

## Keyframe images (make these first)

**K1: Sealed envelope (hero)**
```
[STYLE BIBLE] A single sealed envelope made of polished liquid chrome, floating centered in the
lower-middle of the frame, tilted 15 degrees toward camera. A small circular glass wax-seal disc on
the flap glows soft violet-blue from within. Thin light sweep reflecting across the chrome surface.
Top 45% of the frame is empty black space. Front three-quarter view, 50mm lens.
```

**K2: Open envelope with a glass letter rising**
```
[STYLE BIBLE] The same chrome envelope, flap fully open, violet-blue light spilling upward from inside.
A thin sheet of frosted glass (a letter) hovers above the envelope, edges glowing faintly.
Same camera angle and framing as before. Top 40% empty.
```

**K3: Branching flow network, seen from above**
```
[STYLE BIBLE] Top-down view of a glowing network of thin violet-blue light threads branching from a
single source point on the left into a decision tree that spreads to the right, with small glowing
glass nodes at each split. Elegant, sparse, like a neural map. Left 35% of frame empty black for text.
```

**K4: Arc of glass email cards**
```
[STYLE BIBLE] Seven tall phone-shaped frosted glass panels floating in a gentle curved arc, evenly
spaced, faces blank and softly illuminated with violet-blue light, thin chrome bezels. Eye-level
camera, slight perspective. Panels occupy the lower 65% of frame, top area empty.
```

**K5: Chrome growth chart**
```
[STYLE BIBLE] Five polished chrome vertical bars rising left to right in ascending height like a
bar chart, tallest bar's top edge glowing violet-blue, tiny glowing particles drifting upward around
them, reflective black floor beneath. Right side composition, left 40% empty.
```

**K6: Ring portals**
```
[STYLE BIBLE] Three glowing violet-blue ring portals floating in a straight line receding into depth,
connected by a thin chrome rail/track, camera positioned behind the first ring looking through all
three. Symmetrical, centered, deep perspective.
```

**K7: Sealed envelope in front of an inbox portal**
```
[STYLE BIBLE] The chrome envelope sealed again, seal glowing bright, floating in front of a large
soft circular violet-blue light portal, like a glowing inbox opening. Centered composition,
bottom third empty for buttons.
```

**K0/K8: Ambient**
```
[STYLE BIBLE] Extremely dark scene, slow undulating liquid chrome waves at the very bottom of the
frame catching faint violet reflections, sparse tiny glowing particles drifting. 90% of frame near-black.
```

---

## Video prompts (start frame → end frame)

**Clip 0: Loader loop (3s)**
```
[STYLE BIBLE] A single liquid chrome droplet hovering in black void, gently pulsing and rippling
outward once, then settling back to its original shape. Static camera. Seamless loop, first and last
frame identical.
```

**Clip 1: Hero idle loop (6s). Start: K1, end: K1**
```
[STYLE BIBLE] The chrome envelope floats and breathes slowly, bobbing up and down 2-3%, rotating
very slightly left then back. A soft light sweep glides across its surface once. The seal pulses
gently. Static camera. Seamless loop.
```

**Clip 2: Envelope opens (6s scrub). Start: K1, end: K2**
```
[STYLE BIBLE] The glowing seal dissolves into light particles, the envelope flap slowly opens
upward, violet-blue light spills out, and a frosted glass letter smoothly rises out and hovers above.
Slow constant-speed motion, camera static with a very slight push-in. No cuts.
```

**Clip 3: Letter turns into flows (6s scrub). Start: K2, end: K3**
```
[STYLE BIBLE] The glass letter fractures softly into dozens of thin glowing violet-blue light threads
that stream outward and branch like a decision tree. The camera smoothly rises and tilts down until
it is looking straight down at the branching network. The envelope fades into darkness below.
Slow, continuous, elegant motion. No cuts.
```

**Clip 4: Flows turn into email cards (6s scrub). Start: K3, end: K4**
```
[STYLE BIBLE] The glowing nodes at the ends of the branches bloom and unfold into tall frosted glass
phone-shaped panels. The camera tilts from top-down back to eye level as the panels lift and
settle into a gentle curved arc. Light threads fade away. Slow, continuous. No cuts.
```

**Clip 5: Cards turn into a growth chart (6s scrub). Start: K4, end: K5**
```
[STYLE BIBLE] The glass panels slide together and stack, then transform and morph into polished
chrome vertical bars that rise one by one in ascending height. Tiny glowing particles float upward.
Camera drifts right and slightly lower for a heroic angle. Smooth, satisfying, constant speed.
```

**Clip 6: Process journey (8s scrub). Start: K6, end: moving through the third ring**
```
[STYLE BIBLE] The camera glides forward along a thin chrome rail, passing smoothly through three
glowing violet-blue ring portals one after another. Each ring brightens as the camera passes through
it. Constant forward speed, no rotation, no cuts. Ends just after passing the third ring into soft light.
```

**Clip 7: Finale (6s scrub). Start: soft light (end of clip 6), end: K7**
```
[STYLE BIBLE] Glowing particles gather out of the light and form the frosted glass letter, which
slides down into the chrome envelope. The flap closes, the seal ignites with violet-blue light, and
a large soft circular light portal opens behind it. Slow, continuous, no cuts.
```

**Clip 7b: Final call-to-action idle loop (6s). Start: K7, end: K7**
```
[STYLE BIBLE] The sealed chrome envelope hovers gently in front of the glowing portal, which slowly
breathes in brightness. Subtle particles orbit. Static camera. Seamless loop.
```

**Clip 8: Ambient background loop (10s). Start: K8, end: K8**
```
[STYLE BIBLE] Very slow undulating liquid chrome waves at the bottom of the frame, faint violet
reflections, sparse particles drifting upward. Nearly black. Static camera. Seamless loop.
```
