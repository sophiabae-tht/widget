package com.thrivemobile.prototype.molina

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.widget.RemoteViews

/** The Molina home-screen widget: Widget 1, default (balances loaded) state. */
class MolinaWidget : AppWidgetProvider() {

    override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) {
        for (id in ids) manager.updateAppWidget(id, build(context))
    }

    companion object {
        const val EXTRA_SCREEN = "screen"
        const val EXTRA_PURSE = "purse"

        fun build(context: Context): RemoteViews {
            val views = RemoteViews(context.packageName, R.layout.widget_molina)

            // See more / Explore your benefits → app home
            val home = openApp(context, "home", requestCode = 1)
            views.setOnClickPendingIntent(R.id.see_more, home)
            views.setOnClickPendingIntent(R.id.explore, home)

            // Call Member Services → dialer with the number filled in
            val dial = Intent(Intent.ACTION_DIAL, Uri.parse("tel:" + context.getString(R.string.member_services_number)))
            views.setOnClickPendingIntent(
                R.id.call_tile,
                PendingIntent.getActivity(context, 2, dial, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT),
            )

            // Flex Card purses: one collection item each, flipped by the AdapterViewFlipper
            val items = RemoteViews.RemoteCollectionItems.Builder().setHasStableIds(true).setViewTypeCount(1)
            PURSES.forEachIndexed { i, purse ->
                val item = RemoteViews(context.packageName, R.layout.item_purse).apply {
                    setTextViewText(R.id.purse_line1, purse.short[0])
                    setTextViewText(R.id.purse_line2, purse.short[1])
                    setTextViewText(R.id.purse_amount, purse.amount)
                    setTextViewText(R.id.purse_count, "${i + 1} of ${PURSES.size}")
                    setContentDescription(R.id.purse_root, "${purse.name}, ${purse.amount}. ${i + 1} of ${PURSES.size}")
                    setOnClickFillInIntent(R.id.purse_root, Intent().putExtra(EXTRA_PURSE, i))
                }
                items.addItem(i.toLong(), item)
            }
            views.setRemoteAdapter(R.id.purse_flipper, items.build())

            // Tapping a purse (or the tile around it) → Care hub › Flex card
            val flexTemplate = PendingIntent.getActivity(
                context, 3,
                Intent(context, MainActivity::class.java).putExtra(EXTRA_SCREEN, "flexcard"),
                PendingIntent.FLAG_MUTABLE or PendingIntent.FLAG_UPDATE_CURRENT,
            )
            views.setPendingIntentTemplate(R.id.purse_flipper, flexTemplate)
            views.setOnClickPendingIntent(R.id.flex_tile, openApp(context, "flexcard", requestCode = 4))

            return views
        }

        private fun openApp(context: Context, screen: String, requestCode: Int): PendingIntent =
            PendingIntent.getActivity(
                context, requestCode,
                Intent(context, MainActivity::class.java)
                    .putExtra(EXTRA_SCREEN, screen)
                    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP),
                PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT,
            )
    }
}
