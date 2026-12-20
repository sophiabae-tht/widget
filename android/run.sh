#!/bin/zsh
# Build the widget app, install it on the running emulator and put the widget on the home screen.
#
#   ./run.sh            build + install + add widget + screenshot (shot.png)
#
# Reinstalling an app removes its widgets from the launcher, so this re-adds it every time
# (it taps "Add to home screen" in the system dialog for you).
set -e
cd "${0:A:h}"

export JAVA_HOME="${JAVA_HOME:-/Applications/Android Studio.app/Contents/jbr/Contents/Home}"
ADB="$HOME/Library/Android/sdk/platform-tools/adb"
PKG=com.thrivemobile.prototype.molina

./gradlew :app:assembleDebug -q --console=plain
"$ADB" install -r app/build/outputs/apk/debug/app-debug.apk >/dev/null

# Open the app's "Add widget to home screen" button, which calls requestPinAppWidget()
"$ADB" shell am start -W -n $PKG/.MainActivity --es screen pin >/dev/null
sleep 2

tap_text() {  # tap the centre of the on-screen element whose text is $1
  "$ADB" shell uiautomator dump /sdcard/ui.xml >/dev/null
  local xy=$("$ADB" exec-out cat /sdcard/ui.xml | grep -o "text=\"$1\"[^>]*bounds=\"[^\"]*\"" | head -1 |
    grep -o 'bounds="[^"]*"' | grep -o -E '[0-9]+' | tr '\n' ' ' | awk '{print int(($1+$3)/2), int(($2+$4)/2)}')
  [[ -n $xy ]] || { echo "Couldn't find \"$1\" on screen"; return 1; }
  "$ADB" shell input tap ${=xy}
}

sleep 2
tap_text "Add to home screen"
sleep 2
"$ADB" shell input keyevent KEYCODE_HOME
sleep 3
"$ADB" exec-out screencap -p > shot.png
echo "Widget is on the home screen (screenshot: android/shot.png)"
