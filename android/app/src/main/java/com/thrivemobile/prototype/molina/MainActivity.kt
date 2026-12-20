package com.thrivemobile.prototype.molina

import android.app.Activity
import android.appwidget.AppWidgetManager
import android.content.ComponentName
import android.content.Intent
import android.graphics.Color
import android.os.Bundle
import android.view.Gravity
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView

/** Stand-in for the Molina app, so widget taps land somewhere and say where they'd go. */
class MainActivity : Activity() {

    private lateinit var title: TextView
    private lateinit var body: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val pad = (24 * resources.displayMetrics.density).toInt()
        title = TextView(this).apply { textSize = 22f; setTextColor(Color.parseColor("#1F2247")) }
        body = TextView(this).apply { textSize = 16f; setTextColor(Color.parseColor("#565A86")); setPadding(0, pad / 2, 0, pad) }
        val add = Button(this).apply {
            text = "Add widget to home screen"
            setOnClickListener { pinWidget() }
        }
        setContentView(LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(pad, pad, pad, pad)
            setBackgroundColor(Color.parseColor("#F9F9FB"))
            addView(title); addView(body); addView(add)
        })
        show(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        show(intent)
    }

    /** Ask the launcher to add the widget (shows the system "Add to home screen" dialog). */
    private fun pinWidget() {
        val manager = getSystemService(AppWidgetManager::class.java)
        manager.requestPinAppWidget(ComponentName(this, MolinaWidget::class.java), null, null)
    }

    private fun show(intent: Intent) {
        when (intent.getStringExtra(MolinaWidget.EXTRA_SCREEN)) {
            "pin" -> { title.text = "Molina widget prototype"; body.text = "Adding the widget…"; pinWidget() }
            "flexcard" -> {
                val i = intent.getIntExtra(MolinaWidget.EXTRA_PURSE, -1)
                title.text = "Care hub › Flex card"
                body.text = if (i >= 0) "Opened from the ${PURSES[i].name} purse (${PURSES[i].amount})." else "Opened from the Flex Card tile."
            }
            "home" -> { title.text = "Molina app"; body.text = "Opened from See more / Explore your benefits." }
            else -> { title.text = "Molina widget prototype"; body.text = "Long-press the home screen › Widgets › Molina widget, or tap below." }
        }
    }
}
