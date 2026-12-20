plugins {
    id("com.android.application")
}

android {
    namespace = "com.thrivemobile.prototype.molina"
    compileSdk = 37

    defaultConfig {
        applicationId = "com.thrivemobile.prototype.molina"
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
