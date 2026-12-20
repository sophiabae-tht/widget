package com.thrivemobile.prototype.molina

/** Flex Card purses, as in molina-flexcard/app.js (NATIONS_PURSES). Placeholder data. */
data class Purse(val name: String, val short: List<String>, val amount: String)

val PURSES = listOf(
    Purse("2026 Health Screening Rewards", listOf("Health", "Screening"), "$375.00"),
    Purse("Over the Counter, Food & Produce", listOf("OTC, Food", "& Produce"), "$143.00"),
    Purse("Post Discharge Incentives", listOf("Post", "Discharge"), "$50.00"),
    Purse("Health Risk Assessment Rewards", listOf("Health Risk", "Assessment"), "$25.00"),
)
