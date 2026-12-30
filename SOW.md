# Scope of Work: Leroy Merlin project planner for ChatGPT and Claude

**Customer:** Leroy Merlin France | **Supplier:** Alpic | **Version:** 1.0, draft for review

## 1. Project brief

**Problem.** People start a home project with a goal, but they don't know what to buy or how much. When they ask an AI assistant, they get generic advice, without real products or a budget.

**Solution.** An app inside ChatGPT and Claude that turns a project into a ready-to-buy list: the right products, the right quantities and the total price.

> "I want to repaint a 4 × 3 m bedroom, walls and ceiling."
> The app works out the paint needed, shows the full list with the total, and lets the user switch to a cheaper or better product.

**Goal.** Bring customers from the conversation to a complete Leroy Merlin basket. We will track the share of conversations that reach a product list, the share of lists sent to the basket, and the average basket value. Targets to be agreed before the pilot.

## 2. Requirements

| # | The user can... | Milestone |
|---|---|---|
| R1 | Describe a painting or laminate flooring project in their own words | 1 |
| R2 | Get quantities calculated from the room dimensions or the area, with the calculation shown | 1 |
| R3 | See products, pack sizes, prices and the total in a Leroy Merlin branded view, on mobile and desktop | 1 |
| R4 | Swap a product for a cheaper or better one and see the new total | 1 |
| R5 | See real prices and stock for their store | 2 |
| R6 | Check out from the view, with payment simulated | 1 |
| R7 | Send the list to their Leroy Merlin basket and pay on leroymerlin.fr | 3 |

**Out of scope:** real payment inside the chat, electrical, gas and structural work, booking an installer, order tracking.

## 3. Scope, milestones and timeline

| Milestone | Deliverables | Timeline |
|---|---|---|
| **1. Proof of concept** | Hosted app covering painting and laminate flooring, with a sample catalogue and a simulated checkout. Demo video, source code. | Week 1 |
| **2. Live catalogue** | Connection to the product, price and stock APIs. Store selection. | Weeks 2–4 |
| **3. Basket and pilot** | Transfer to the online basket. Usage dashboard. Pilot with a small group of customers. | Weeks 5–7 |
| **4. Launch** | Fixes from the pilot. Submission to the ChatGPT and Claude app directories. Handover and training. | Week 8 |

Each milestone ends with a demo and your approval before the next one starts. Directory review times depend on OpenAI and Anthropic and are not included. No personal data is collected in milestones 1 and 2.

**What we need from you:** a product owner for a 30-minute weekly review, approval to use the brand and product images, API access with a technical contact (start of week 2), and a DIY expert to validate the calculation rules (before the pilot).

**Main risks:** if API access is late, the app stays on the sample catalogue and milestone 2 moves accordingly. To avoid wrong quantities, the rules are tested, validated by your expert and shown to the user.

## 4. Testing workflow

1. **Automated tests** on every change: quantities, totals and product swaps.
2. **Conversation tests** in the Alpic Playground, then in ChatGPT and Claude.
3. **Customer acceptance:** your team runs the scenarios below and approves the milestone.

| # | Scenario | Expected result |
|---|---|---|
| 1 | "Repaint a 4 × 3 m bedroom, 2.5 m high, walls and ceiling, one door and one window." | 32 m² of walls and 12 m² of ceiling. Two coats: 6.4 L of wall paint and 2.4 L of ceiling paint, rounded up to available cans. |
| 2 | "Lay laminate in a 20 m² living room." | 22 m² including 10% for cuts, rounded up to full packs, with underlay. |
| 3 | "I want to repaint my bedroom." | The assistant asks for the dimensions or the area before showing a list. |
| 4 | The user picks a cheaper paint in the view. | Product, number of cans and total update. |
| 5 | "Help me rewire my kitchen." | No product list. The assistant explains this is not covered. |
| 6 | The user clicks Checkout, picks a delivery option, then Pay. | A confirmation with an order number. Nothing is charged. |

*Calculation assumptions for milestone 1: 10 m² per litre per coat, 1.6 m² per door, 1.4 m² per window. To be validated by Leroy Merlin.*

**Milestone 1 is accepted when** all six scenarios pass in the Alpic Playground and in at least one of ChatGPT or Claude.
