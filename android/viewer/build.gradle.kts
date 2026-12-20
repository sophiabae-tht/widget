plugins {
    id("com.android.application")
}

// "Prototypes": opens a web prototype in a WebView, without Chrome's address bar,
// under the emulator's own status and gesture bars (scripts/emulator.mjs starts it with the prototype's link).
android {
    namespace = "com.thrivemobile.prototype.viewer"
    compileSdk = 37

    defaultConfig {
        applicationId = "com.thrivemobile.prototype.viewer"
        minSdk = 31
        targetSdk = 37
        versionCode = 1
        versionName = "0.1"
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
