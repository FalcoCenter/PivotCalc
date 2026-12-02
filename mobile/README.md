# Pivotcalc Android

This folder contains the Android app workspace. The original GitHub Pages website at the repository root is kept unchanged.

## Build

The GitHub Actions workflow `.github/workflows/pivotcalc-android.yml` builds a debug APK whenever this folder changes on the `android-app` branch, and also supports manual runs.

The first build uses Google's official AdMob demo app and banner IDs only. Never publish a test-ad build as the production release. Replace these IDs with the app's own AdMob IDs only after the AdMob app is registered and reviewed.

## App identity

- Display name: Pivotcalc
- Android application ID: `com.falcocenter.pivotcalc`
- Ad format in phase 1: adaptive banner at the bottom
- Rewarded ads: deferred to a later release

The website's root `index.html` is the current source reference. The mobile entry file is kept separately so Android-specific native ad integration does not alter the live website.

Build note: GitHub Actions installs npm dependencies without dependency caching; no package-lock.json is required for the workflow.

Android SDK note: CI explicitly installs platform-tools, Android API 36, and build-tools 36.0.0; it does not request the retired `tools` SDK package.
