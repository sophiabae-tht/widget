package com.thrivemobile.prototype.viewer

import android.annotation.SuppressLint
import android.app.Activity
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Color
import android.graphics.Rect
import android.os.Bundle
import android.view.WindowInsets
import android.view.WindowInsetsController
import org.json.JSONArray
import android.webkit.JavascriptInterface
import android.webkit.WebView
import android.webkit.WebViewClient

/**
 * Shows a web prototype with no browser UI, under the emulator's own status bar and gesture bar
 * (the prototypes hide their drawn copies of those, as they do in a phone's browser).
 *
 *   adb shell am start -n com.thrivemobile.prototype.viewer/.ViewerActivity --es url <link>
 *
 * The user agent gets " ThrivePreview" so the prototypes know there's nothing to make full screen
 * (fullscreen-guide.js hides its "Full screen" pill).
 *
 * The page sits between the bars, as in Chrome, unless it asks to be drawn behind them with
 * <meta name="system-bars" content="overlay"> (a home screen, whose wallpaper goes under the bars). Then it
 * gets html.system-bars and the bars' heights as --system-top and --system-bottom, to keep its content clear.
 *
 * A page can keep Android's back gesture off spots near the screen's sides, as a launcher does for a widget's
 * resize handles: window.ThriveViewer.exclude(JSON of [{x, y, w, h}] in CSS px), and exclude("[]") to let it go.
 */
class ViewerActivity : Activity() {

    private lateinit var web: WebView
    private var behindBars = false
    private var top = 0
    private var bottom = 0

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        WebView.setWebContentsDebuggingEnabled(true) // chrome://inspect on the computer
        web = WebView(this).apply {
            setBackgroundColor(Color.WHITE)
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.mediaPlaybackRequiresUserGesture = false
            settings.userAgentString = settings.userAgentString + " ThrivePreview"
            webViewClient = object : WebViewClient() { // keeps links in the app, not Chrome
                override fun onPageStarted(view: WebView, url: String?, favicon: Bitmap?) {
                    behindBars = false
                    layoutBars()
                }
                override fun onPageCommitVisible(view: WebView, url: String?) = askPage()
                override fun onPageFinished(view: WebView, url: String?) = askPage()
            }
        }
        web.addJavascriptInterface(GestureBridge(), "ThriveViewer")
        setContentView(web)

        // Edge to edge, the bars see-through with dark icons (the prototypes are light)
        window.setDecorFitsSystemWindows(false)
        window.insetsController?.setSystemBarsAppearance(
            WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS or WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS,
            WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS or WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS,
        )
        web.setOnApplyWindowInsetsListener { _, insets ->
            val bars = insets.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.displayCutout())
            top = bars.top
            bottom = bars.bottom
            layoutBars()
            insets
        }

        if (savedInstanceState != null) web.restoreState(savedInstanceState) else load(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        load(intent)
    }

    private fun load(intent: Intent) {
        // Opened from its icon, or reopened by Android after a reinstall: the last prototype it showed
        val prefs = getSharedPreferences("viewer", MODE_PRIVATE)
        val given = intent.getStringExtra(EXTRA_URL) ?: intent.dataString
        val url = given ?: prefs.getString(EXTRA_URL, null) ?: DEFAULT_URL
        if (given != null) prefs.edit().putString(EXTRA_URL, given).apply()
        web.clearHistory()
        web.loadUrl(url)
    }

    /** Does the page want to be drawn behind the bars? */
    private fun askPage() {
        web.evaluateJavascript("document.querySelector('meta[name=\"system-bars\"]')?.content === 'overlay'") { result ->
            behindBars = result == "true"
            layoutBars()
        }
    }

    /** Between the bars (padding), or behind them with their heights handed to the page. */
    private fun layoutBars() {
        if (behindBars) {
            web.setPadding(0, 0, 0, 0)
            val d = resources.displayMetrics.density
            web.evaluateJavascript(
                "(() => { const s = document.documentElement; s.classList.add('system-bars');" +
                    " s.style.setProperty('--system-top', '${top / d}px'); s.style.setProperty('--system-bottom', '${bottom / d}px'); })()",
                null,
            )
        } else {
            web.setPadding(0, top, 0, bottom)
        }
    }

    /** The page's no-back-gesture spots, in CSS px: turned into the WebView's own pixels (under its top padding) */
    private inner class GestureBridge {
        @JavascriptInterface
        fun exclude(json: String) {
            val d = resources.displayMetrics.density
            val list = JSONArray(json)
            val rects = (0 until list.length()).map { i ->
                val r = list.getJSONObject(i)
                val x = (r.getDouble("x") * d).toInt()
                val y = (r.getDouble("y") * d).toInt() + web.paddingTop
                Rect(x, y, x + (r.getDouble("w") * d).toInt(), y + (r.getDouble("h") * d).toInt())
            }
            runOnUiThread { web.systemGestureExclusionRects = rects }
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        web.saveState(outState)
    }

    @Deprecated("Activity back handling")
    override fun onBackPressed() {
        if (web.canGoBack()) web.goBack() else super.onBackPressed()
    }

    companion object {
        const val EXTRA_URL = "url"
        const val DEFAULT_URL = "http://127.0.0.1:5188/"
    }
}
