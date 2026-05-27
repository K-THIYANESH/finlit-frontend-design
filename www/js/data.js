const appData = {
    farmer: [
        {
            id: "farmer_1",
            season: "Pre-Sowing",
            focus: "Credit & Planning",
            slides: [
                {
                    img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800",
                    text_en: "🌱 Level 1: Financing the Season.",
                    voice_en: "Karthik needs thirty thousand rupees for seeds and fertilizer. The monsoon is uncertain.",
                    pos: "top-1/4 left-10"
                },
                {
                    img: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800",
                    text_en: "Funding options: Personal reach or Institutional support?",
                    voice_en: "Rain forecast is uncertain. Choosing the right source of credit is critical for seasonal stability.",
                    pos: "bottom-1/3 right-10"
                }
            ],
            prompt_en: "How will you fund this season?",
            choices: [
                {
                    label: "Private Lender (10% Monthly)",
                    feedback: "Capital obtained quickly, though the monthly interest rate will significantly increase the total repayment amount.",
                    effect: { money: 30000, debt: 45000, stress: 30, safety: -20, tag: "moneylender" },
                    moral: "High-interest short-term loans can challenge long-term profitability."
                },
                {
                    label: "KCC Bank Loan (4% Yearly)",
                    feedback: "Institutional processing takes time, but the low annual interest rate ensures debt remains manageable.",
                    effect: { money: 30000, debt: 31200, stress: 5, safety: 10, tag: "bank" },
                    moral: "Institutional credit offers seasonal security at a lower cost."
                },
                {
                    label: "Own Savings",
                    feedback: "No debt incurred. However, using all liquidity now means using basic inputs which may impact the final yield.",
                    effect: { money: -15000, debt: 0, safety: 5, tag: "savings" },
                    moral: "Self-funding avoids debt but requires careful resource allocation."
                }
            ]
        },
        {
            id: "farmer_2",
            season: "Early Season",
            focus: "Spending Control",
            slides: [
                {
                    img: "https://images.unsplash.com/photo-1592994864461-97402aafe3d1?auto=format&fit=crop&q=80&w=800",
                    text_en: "🎉 Scenario 2: Seasonal Celebrations. It's festival time and social expectations are high.",
                    voice_en: "Festival season has arrived. Balancing family joy with financial goals is the current priority."
                }
            ],
            prompt_en: "How much will you allocate for the festival?",
            choices: [
                {
                    label: "Full Allocation (₹15,000)",
                    feedback: "The family celebrates fully, though your cash reserves for upcoming input costs are now low.",
                    effect: { money: -15000, safety: -15, tag: "big_spend" },
                    moral: "Large discretionary spending reduces the buffer for farm emergencies."
                },
                {
                    label: "Partial Allocation (₹5,000)",
                    feedback: "A moderate celebration that respects the budget while keeping ₹10,000 for upcoming bills.",
                    effect: { money: -5000, safety: 5, tag: "balanced_spend" },
                    moral: "Balanced spending maintains both social ties and financial health."
                },
                {
                    label: "Defer Spending",
                    feedback: "Personal sacrifice was made, which has significantly strengthened your position for future education fees.",
                    effect: { money: 0, safety: 20, tag: "no_spend" },
                    moral: "Prioritizing long-term goals over immediate consumption builds wealth."
                }
            ]
        },
        {
            id: "farmer_3",
            season: "Mid Season",
            focus: "Digital Safety",
            slides: [
                {
                    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
                    text_en: "📱 Scenario 3: Verification. A trader offers a premium price for instant digital settlement.",
                    voice_en: "A trader offers a better deal for digital payment. Verification of the transaction is key."
                }
            ],
            prompt_en: "The trader shows a payment confirmation screen. How do you proceed?",
            choices: [
                {
                    label: "Proceed Immediately",
                    feedback: "The screenshot was not authentic. Without third-party verification, the payment was lost.",
                    effect: { money: -20000, safety: -30, tag: "scammed" },
                    moral: "Transaction visibility should be verified through your own banking portal."
                },
                {
                    label: "Request Cash Only",
                    feedback: "The transaction is settled physically. You chose full security over the digital premium price.",
                    effect: { money: 10000, safety: 0, tag: "cash_safe" },
                    moral: "When digital trust is missing, traditional methods provide a safety net."
                },
                {
                    label: "Verify on Personal App",
                    feedback: "Professional approach. By checking your own bank app, you confirmed the transfer before releasing the crop.",
                    effect: { money: 15000, safety: 15, tag: "verified" },
                    moral: "Self-verification is the cornerstone of digital financial safety."
                }
            ]
        },
        {
            id: "farmer_4",
            season: "Risk Event",
            focus: "Insurance",
            slides: [
                {
                    img: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&q=80&w=800",
                    text_en: "☁️ Scenario 4: Risk Mitigation. Crop insurance is available for ₹1,200.",
                    voice_en: "Government insurance is available. Weather reports suggest a challenging storm ahead."
                }
            ],
            prompt_en: "Will you opt for crop insurance?",
            choices: [
                {
                    label: "Enroll in Insurance",
                    feedback: "The storm impacted the yield, but the insurance payout protected your income.",
                    effect: { money: -1200, safety: 25, tag: "insured" },
                    moral: "Insurance is an investment in stability, turning risks into managed costs."
                },
                {
                    label: "Retain the Cost",
                    feedback: "The weather event caused significant damage. Without insurance, the loss is directly felt by the farm.",
                    effect: { money: -10000, safety: -40, tag: "uninsured" },
                    moral: "Carrying 100% of the risk can lead to sudden financial shocks."
                }
            ]
        },
        {
            id: "farmer_5",
            season: "Harvest",
            focus: "Saving vs Spending",
            slides: [
                {
                    img: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800",
                    text_en: "🌾 Scenario 5: Yield Management. Profit: ₹80,000.",
                    voice_en: "The harvest is complete with a strong profit. Success brings new allocation choices."
                }
            ],
            prompt_en: "How will you allocate your harvest profit?",
            choices: [
                {
                    label: "Upgrade Transport",
                    feedback: "Immediate mobility is improved, though the asset's value will decrease over time.",
                    effect: { money: -60000, safety: -10, tag: "bike" },
                    moral: "Prioritize productive assets that can generate future income."
                },
                {
                    label: "Deposit in Bank",
                    feedback: "Liquidity is preserved. This buffer will support the farm during future price fluctuations.",
                    effect: { money: -40000, safety: 20, tag: "saved_harvest" },
                    moral: "Consistent savings provide the foundation for scaling your business."
                },
                {
                    label: "Irrigation Upgrade",
                    feedback: "Significant capital expense that has made your farm much more resilient to climate change.",
                    effect: { money: -70000, safety: 40, tag: "irrigation" },
                    moral: "Strategic reinvestment is the fastest way to increase farm productivity."
                }
            ]
        },
        {
            id: "farmer_6",
            season: "Emergency",
            focus: "Resilience",
            slides: [
                {
                    img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=800",
                    text_en: "🏥 Scenario 6: Unexpected Expense. A medical requirement arises needing ₹25,000.",
                    voice_en: "An unplanned emergency has occurred. Prompt financial response is required."
                }
            ],
            prompt_en: "How will you meet this unplanned expense?",
            choices: [
                {
                    label: "Utilize Savings",
                    feedback: "Your previous discipline allowed for an immediate response without external debt.",
                    effect: { money: -25000, safety: 10, tag: "used_savings" },
                    moral: "Emergency funds are the bridge between a crisis and a recovery."
                },
                {
                    label: "Borrow Externally",
                    feedback: "Capital was secured, though the high-interest terms will impact your next season's budget.",
                    effect: { debt: 40000, safety: -30, tag: "debt_trap" },
                    moral: "Emergency debt often carries the highest cost to your financial future."
                },
                {
                    label: "Asset Liquidation",
                    feedback: "The asset was sold to cover costs. Net worth decreased, but you remained debt-free.",
                    effect: { money: 15000, safety: 0, tag: "sold_early" },
                    moral: "Converting assets to cash is a valid way to handle shocks without borrowing."
                }
            ]
        },
        {
            id: "farmer_7",
            season: "End Year",
            focus: "Outcome",
            slides: [
                {
                    img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800",
                    text_en: "🧠 Scenario 7: Seasonal Overview. The cycle is complete.",
                    voice_en: "One year has passed. Let us review the cumulative impact of your decisions."
                }
            ],
            prompt_en: "View your final seasonal result...",
            choices: [
                {
                    label: "Review Outcome",
                    feedback: "Collating seasonal data...",
                    effect: { type: "outcome" }
                }
            ]
        }
    ]
};
