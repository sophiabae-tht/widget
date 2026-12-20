# Native widget prototypes (Android)

Real Android home-screen widgets, built from the web prototypes in this repo, to check them on the emulator's home screen.
Not deployed: `android/` is in `.vercelignore`.

So far: **Molina FlexCard, Widget 1 (default state)**, from `molina-flexcard/`.

## Run it

Start the emulator (Android Studio › Device Manager), then:

```bash
./run.sh
```

It builds the app, installs it, adds the widget to the home screen and saves a screenshot to `shot.png`.
Reinstalling removes the widget from the launcher, so the script adds it again each time.
You can also open the folder in Android Studio.

## Where things are

- `app/src/main/res/layout/widget_molina.xml`: the widget layout (RemoteViews only)
- `app/src/main/res/layout/item_purse.xml`: one Flex Card purse in the flipper
- `app/src/main/res/values/colors.xml`: tokens copied from `molina-flexcard/styles.css`
- `app/src/main/res/drawable/`: icons converted from the prototype's SVGs, plus shapes
- `app/src/main/java/.../MolinaWidget.kt`: binds purses and tap actions
- `app/src/main/java/.../MainActivity.kt`: stand-in for the Molina app (where taps land)

## What a real widget can't do (found while building this)

- **No custom fonts.** The launcher ignores bundled fonts, so General Sans falls back to the system font
  (Roboto here, Google Sans on Pixels). Text uses `sans-serif` at weight 600 and `sans-serif-medium` (500).
- **No shadows or blur.** The tile shadow is dropped; the blue blob is a radial gradient.
- **Flipper animations must be a single `objectAnimator`**, not a `<set>`, or the widget fails to load.
- **The launcher picks the size.** At 4×4 the widget is taller than the design, so the extra height
  goes above "Powered by Thrive Mobile".
