# Dhun Lounge

DHUN CAFÉ — FINAL MASTER PROMPT

Build a premium, immersive, cinematic nostalgic music website called:

Dhun Café

Tagline:

“some songs become memories.”

The uploaded reference image is the visual inspiration for the overall atmosphere and interaction style.

Do NOT copy the reference website's branding, text, artwork, logo, exact assets, or pixel-perfect layout.

Create an original experience inspired by the same concept:

a cozy café + nostalgic Hindi/indie music + cinematic atmosphere + minimal floating UI.

1. CORE CONCEPT

Dhun Café should feel like a virtual cozy café where someone comes to sit, relax, and listen to songs connected with memories.

It should NOT feel like:

Spotify

Apple Music

YouTube Music

a SaaS dashboard

a normal music player

a typical portfolio website

It should feel like:

“You walked into a quiet café, found your favorite corner, and put on a song that reminds you of someone.”

The experience should be:

cozy + nostalgic + romantic + cinematic + peaceful + intimate + Indian indie

The background is the main visual.

The interface should feel like it is floating inside the café.

2. USE MY UPLOADED BACKGROUND

IMPORTANT:

Use the uploaded café background image provided with this prompt as the main website background.

Do NOT replace it with another image.

Do NOT generate a different hero image.

Do NOT put the image inside a card.

The image must cover the entire viewport.

Use:

background-size: cover

background-position: center

min-height: 100vh

edge-to-edge rendering

The café image should dominate the screen.

3. BACKGROUND TREATMENT

Add a subtle cinematic overlay so the UI remains readable.

Use:

very soft dark overlay

warm color grading

subtle vignette

extremely subtle film grain

tiny floating dust/light particles

Optional:

A very slow background movement/parallax effect.

The animation should be extremely slow and almost unnoticeable.

DO NOT use:

neon effects

flashy gradients

aggressive particles

excessive blur

heavy animation

The background should still look like a beautiful real café.

4. BRANDING

Main title:

Dhun Café

Subtitle:

some songs become memories.

Place the branding approximately in the center of the screen.

Typography:

elegant serif / cinematic display font for Dhun Café

modern clean sans-serif for supporting text

warm white / ivory text

subtle text shadow

elegant letter spacing

The title should be large enough to be noticeable but should NOT cover the background.

Do NOT create a traditional logo.

Do NOT add a navbar.

5. INITIAL EXPERIENCE

When the website opens:

Show the full café scene.

Center:

Dhun Café

some songs become memories.

Below it, show a small elegant circular play button or:

Enter Café

The opening should feel cinematic.

After the user interacts with the page:

start the selected song

smoothly reveal the music player

smoothly reveal the playlist

keep the background visible

IMPORTANT:

Do not force autoplay with sound before user interaction because browsers may block it.

Use the first user interaction to start audio.

6. DESKTOP LAYOUT

The main desktop composition should be:

┌─────────────────────────────────────────────────────────┐
│  10:28 PM                              small controls   │
│                                                         │
│  ┌──────────────────┐                                  │
│  │ NOW PLAYING      │                                  │
│  │                  │            DHUN CAFÉ             │
│  │ 🎵 Zulfaaan      │      some songs become memories. │
│  │ 🎵 Tu Meri Rahe  │                                  │
│  │ 🎵 UDI UDI       │                                  │
│  │ 🎵 Zulfein       │                                  │
│  │ 🎵 Farak         │                                  │
│  │ 🎵 Noor          │                                  │
│  └──────────────────┘                                  │
│                                                         │
│                     ┌─────────────────────────┐         │
│                     │ album  Song  ◀ ▶  ━━━━ │         │
│                     └─────────────────────────┘         │
└─────────────────────────────────────────────────────────┘


The visual hierarchy must be:

Background → Dhun Café → Left Playlist → Bottom Music Player

Everything should remain subtle.

7. LEFT-SIDE PLAYLIST

This is an important part of the design.

Create a floating playlist panel on the LEFT side.

Position:

left: 32–48px

vertically centered

width: approximately 280–320px

max-height: around 60–70vh

The playlist should NOT cover the center title.

Playlist Header

At the top:

NOW PLAYING

Small subtitle:

your evening soundtrack

Use elegant small typography.

8. SONG LIST

Use these songs:

Zulfaaan

Tu Meri Rahe

UDI UDI

Zulfein

Farak

Meena Bazaar

Banjaare Barsaat

Noor

Tere Nainon

Barbaad

Woh

Dikshant

Gula...

Kaafi Hai Na

Do not invent additional songs.

If an actual MP3 file is not available yet, keep its path configurable rather than using fake external audio.

9. PLAYLIST ITEM DESIGN

Each song row should contain:

small album artwork

song title

artist name

optional duration

Example:

┌─────────────────────────────────┐
│ ○  Zulfaaan                     │
│    Dikshant                     │
└─────────────────────────────────┘


Keep the rows compact.

Use warm white / muted white typography.

10. CURRENT SONG STATE

The currently playing song must be visually highlighted.

Use:

slightly brighter text

subtle translucent background

small animated playing indicator

optional tiny equalizer bars

Do NOT use bright neon colors.

The selected song should feel elegant, not flashy.

Example:

┌─────────────────────────────────┐
│ ♪  Zulfaaan                     │
│    Dikshant                     │
└─────────────────────────────────┘


11. PLAYLIST GLASS EFFECT

The playlist should use a subtle glassmorphism style.

Use:

translucent dark/warm glass

backdrop-filter: blur(16px)

subtle white border

low opacity

soft shadow

rounded corners: 20–24px

The café image must remain visible through the panel.

Do NOT make the panel completely opaque.

12. PLAYLIST SCROLL

If there are more songs than the available height:

playlist itself should scroll

page should NOT become unnecessarily scrollable

hide the scrollbar visually

use smooth scrolling

preserve the cinematic experience

13. BOTTOM MUSIC PLAYER

Create a floating music player at the bottom center.

It should look similar in spirit to the reference screenshot's compact floating player, but with completely original styling.

Width:

500–560px

Height:

approximately 70–85px

Mobile:

90–94% width.

Use a translucent glass capsule/card.

14. MUSIC PLAYER STRUCTURE

Player:

[ Album Art ]
[ Song Title
  Artist ]
[ Progress ]
[ Previous ]
[ Play/Pause ]
[ Next ]


Album artwork:

small

rounded or circular

subtle shadow

Song information:

Example:

Zulfaaan

Dikshant

Progress:

1:07 / 4:32

Controls:

Previous

Play/Pause

Next

The play/pause button can be slightly larger than the others.

Use Lucide icons.

15. MUSIC PLAYER STYLE

Use:

transparent dark glass

backdrop blur

subtle border

soft shadow

rounded corners

warm white icons

low opacity

The player should look like it is floating over the café scene.

Do NOT make it look like a standard rectangular audio player.

16. PROGRESS BAR

Add a thin progress bar.

Requirements:

clickable

draggable

updates in real time

current time

duration

smooth animation

Keep the progress bar elegant and thin.

17. AUDIO ENGINE

The music player must actually work.

Use:

HTML5 Audio API

Create a centralized song configuration.

Example structure:

{
  title: "Zulfaaan",
  artist: "Dikshant",
  audio: "/music/zulfaaan.mp3",
  cover: "/covers/zulfaaan.jpg"
}


Use local files from:

/public/music/

and artwork from:

/public/covers/

Example:

/public/music/zulfaaan.mp3
/public/music/tu-meri-rahe.mp3
/public/music/udi-udi.mp3
/public/music/zulfein.mp3


Do NOT use external streaming APIs.

Do NOT use fake audio URLs.

18. AUDIO FEATURES

Implement:

Play

Pause

Previous

Next

Seek

Volume

Mute

Song switching

Playlist selection

Automatic next song

Current song state

Progress tracking

Duration tracking

When a playlist song is clicked:

change current song

update title

update artist

update artwork

load local MP3

start playback

update progress

update bottom player

highlight selected playlist item

19. TOP-LEFT TIME

At the top-left show the user's current local time.

Example:

10:28 PM

Requirements:

automatically update

use local browser time

small elegant typography

low opacity

no large digital-clock design

20. TOP-RIGHT CONTROLS

Add very minimal floating controls:

Volume

Mute

Playlist toggle if needed

Fullscreen

Use small glass buttons.

Do NOT create a large navigation bar.

21. AMBIENT MODE

When music is playing, activate subtle ambient effects.

Examples:

tiny floating dust particles

slow light movement

subtle film grain

very gentle background parallax

album artwork slowly rotates

When paused:

reduce animation

stop album rotation

Do NOT create:

audio visualizers

neon equalizers

flashing lights

dancing gradients

The experience should remain peaceful.

22. MICRO INTERACTIONS

Use Framer Motion or CSS transitions.

Interactions should include:

Page load

Fade in:

background

branding

playlist

player

Song selection

Playlist item softly highlights.

Play

Album artwork begins slowly rotating.

Pause

Artwork rotation stops.

Hover

Buttons have subtle opacity/scale transition.

Playlist

Soft fade/slide animation.

Keep animations between approximately 200–600ms.

Do NOT over-animate.

23. RESPONSIVE DESIGN

Desktop

Show:

left playlist

center branding

bottom music player

top controls

Tablet

Reduce:

playlist width

typography

player width

Maintain the same composition.

Mobile

Do NOT permanently show the left playlist.

Instead:

Show a small playlist button.

When clicked:

Open playlist as a bottom sheet / side drawer.

Mobile layout:

       Dhun Café

  some songs become memories.


        Background


┌───────────────────────────┐
│ Album  Song       ▶       │
│        ━━━━━━━━━━━        │
└───────────────────────────┘

             ♪ Playlist


Keep controls touch-friendly.

The café image must remain visible.

24. NO NORMAL NAVBAR

Do NOT create:

Home

About

Services

Contact

Login

Signup

Dashboard

This is an immersive single-page music experience.

Only show the controls necessary for the café/music experience.

25. COLOR SYSTEM

Use a warm, muted palette derived from the café background.

Primary text:

warm white / ivory

Secondary text:

muted cream / gray

Glass:

dark translucent brown/black

Borders:

very subtle white opacity

Accent:

a very subtle warm beige/gold tone.

Avoid bright colors.

26. TYPOGRAPHY

Recommended:

Brand:

Elegant serif/display font.

UI:

Clean modern sans-serif.

The combination should feel:

vintage + modern

Do not use overly decorative fonts that reduce readability.

27. COMPONENT ARCHITECTURE

Keep the React project clean.

Suggested components:

src/
 ├── components/
 │    ├── CafeBackground.tsx
 │    ├── CafeBrand.tsx
 │    ├── Playlist.tsx
 │    ├── PlaylistItem.tsx
 │    ├── MusicPlayer.tsx
 │    ├── TopControls.tsx
 │    ├── AmbientEffects.tsx
 │    └── MobilePlaylist.tsx
 │
 ├── data/
 │    └── songs.ts
 │
 ├── hooks/
 │    └── useAudioPlayer.ts
 │
 └── App.tsx


Keep audio state centralized.

Avoid duplicated audio logic.

28. PERFORMANCE

The website should feel smooth.

Requirements:

optimize image rendering

lazy load playlist artwork when appropriate

avoid unnecessary React re-renders

keep animations GPU-friendly

do not run expensive particle effects

keep audio state efficient

Target smooth interaction around 60fps.

29. ACCESSIBILITY

Include:

accessible button labels

keyboard controls where possible

visible focus states

readable contrast

touch-friendly mobile controls

semantic buttons

Keyboard shortcuts if easy:

Space → Play/Pause

Arrow Right → Next / seek

Arrow Left → Previous / seek

30. IMPORTANT DESIGN RULES

The following rules are mandatory:

DO:

Keep background dominant

Keep UI minimal

Use glassmorphism

Use subtle animations

Use elegant typography

Use left-side playlist

Use bottom-center player

Use local MP3 files

Make everything functional

Make it responsive

DO NOT:

Copy the reference website

Copy its branding

Use its text

Add a normal navbar

Make it look like Spotify

Add unnecessary cards

Add neon effects

Add excessive gradients

Add excessive animations

Cover the café background

Use fake music-player buttons

Use fake external audio URLs

31. FINAL VISUAL TARGET

The final page should feel approximately like:

A cinematic café scene

with:

Dhun Café

some songs become memories.

A subtle playlist floating on the left.

A compact music player floating at the bottom center.

Small time/control elements at the top.

Nothing else.

The user should immediately think:

“This isn't a website. This feels like a place.”

32. FINAL QUALITY BAR

Before finishing, verify:

Background fills entire screen

Uploaded café image is actually used

Dhun Café branding is centered

Left playlist works

Playlist scrolling works

Song selection works

Local MP3 files are supported

Play/Pause works

Previous/Next works

Progress bar works

Volume works

Mute works

Current song updates everywhere

Album artwork updates

Automatic next song works

Mobile playlist works

Responsive layout works

Animations are subtle

No unnecessary navbar exists

No fake buttons

No placeholder dashboard

No excessive UI

The final result should be production-quality, cinematic, minimal and emotionally nostalgic.

THE EXPERIENCE

Dhun Café

some songs become memories.

🌿☕🎧

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/ec7b211c-4e19-4a95-b859-573b780d8c4e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
