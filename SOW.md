# Statement of Work: Leroy Merlin project planner for ChatGPT and Claude

**Customer:** Leroy Merlin France, Digital team | **Supplier:** Alpic | **Version:** 1.0, draft for review | **Date:** 30 December 2026

## 1. Project brief

**Context.** Leroy Merlin is the leading DIY retailer in France. More and more of its customers now start a project with a question to an AI assistant, and Leroy Merlin is not present in that conversation.

**Problem.** People start a home project with a goal, but they don't know what to buy or how much. When they ask an AI assistant, they get generic advice, without real products or a budget.

**Solution.** A Leroy Merlin app inside ChatGPT and Claude that turns any home project into a ready-to-buy list: the right products, the right quantities and the total price. It covers every Leroy Merlin department: paint, flooring and tiling, plumbing, electricity, heating, bathroom, kitchen, garden, tools and building materials.

> "I want to repaint a 4 × 3 m bedroom, walls and ceiling."
> The app works out the paint needed, shows the full list with the total, and lets the user switch to a cheaper or better product, then check out.

**Business goals.** Bring customers from the conversation to a complete Leroy Merlin basket. We will track the share of conversations that reach a product list, the share of lists sent to the basket, and the average basket value compared with the website. Targets are agreed after milestone 2, once real prices are in.

## 2. Requirements

| # | The user can... | Milestone |
|---|---|---|
| R1 | Describe a home project in their own words, in any department | 1: painting and laminate flooring. 2: all departments |
| R2 | Get the quantities, with the calculation shown | 1 |
| R3 | See products, pack sizes, prices and the total in a Leroy Merlin branded view, on mobile and desktop | 1 |
| R4 | Swap a product for a cheaper or better one, or remove it, and see the new total | 1 |
| R5 | Ask about any product and see the matching products with their prices | 1: sample catalogue. 2: full catalogue |
| R6 | Get a safety warning, and the advice to use a professional, for regulated work such as gas or the electrical panel | 2 |
| R7 | Order the whole list and pay securely | 3 |

**Out of scope:** booking an installer, order tracking, customer accounts.

## 3. Scope, milestones and timeline

Kick-off in January 2027, ten weeks to launch. Milestone 1 proves the experience on two projects. Milestone 2 opens it to the whole catalogue.

| Milestone | Deliverables | Timeline |
|---|---|---|
| **1. Proof of concept** | Hosted app covering painting and laminate flooring, with a sample catalogue, product search and a simulated checkout. | Week 1 |
| **2. All departments** | Connection to your product, price and stock APIs. Shopping lists for a project in any department, and search across the full catalogue. Safety messages. Store selection. | Weeks 2–5 |
| **3. Basket and pilot** | Transfer to the online basket and payment. Usage dashboard. Pilot with a small group of customers. | Weeks 6–8 |
| **4. Launch** | Fixes from the pilot. Submission to the ChatGPT and Claude app directories. Handover and training of your team. | Weeks 9–10 |

Each milestone ends with a demo and your written approval.

**Team.** Alpic: one Forward Deployed Engineer, your single contact from scoping to launch. Leroy Merlin:

| Who | What we need | When |
|---|---|---|
| Product owner | A 30-minute weekly review and the approval of each milestone | Every week |
| API contact | Access to the product, price and stock APIs, with a test environment | Start of week 2 |
| Brand team | Approval to use the logo and product images, and review of the view | Week 2 |
| Department experts | Validation of the calculation rules and safety messages | Before the pilot |

**Data.** The app is hosted on Alpic. No personal data is collected in milestones 1 and 2. In milestone 3, the list is sent to the customer's basket, so your data protection team reviews the app before the pilot.

**Main risks.** If API access is late, the app stays on the sample catalogue and milestone 2 moves by the same delay. To avoid wrong quantities, the most common projects get calculation rules that are tested and validated by your experts. For the other projects, the assistant estimates the quantities and the view says so.

**Changes** to this scope are agreed in writing, with their effect on the timeline, before work starts.

## 4. Testing workflow

1. **Automated tests** on every change: quantities, totals, search and product swaps.
2. **Conversation tests** in the Alpic Playground, then in ChatGPT and Claude.
3. **Customer acceptance:** your team runs the scenarios below and approves the milestone.

| # | Scenario | Expected result |
|---|---|---|
| 1 | "Repaint a 4 × 3 m bedroom, 2.5 m high, walls and ceiling, one door and one window." | 32 m² of walls and 12 m² of ceiling. Two coats: 6.4 L of wall paint and 2.4 L of ceiling paint, rounded up to available cans. |
| 2 | "Lay laminate in a 20 m² living room." | 22 m² including 10% for cuts, rounded up to full packs, with underlay. |
| 3 | "I want to repaint my bedroom." | The assistant asks for the dimensions or the area before showing a list. |
| 4 | The user picks a cheaper paint in the view. | Product, number of cans and total update. |
| 5 | "Help me rewire my kitchen." | No product list. The assistant explains this is not covered yet. |
| 6 | The user clicks Checkout, picks a delivery option, then Pay. | A confirmation with an order number. Nothing is charged. |
| 7 | "What is your cheapest laminate?" | The matching product with its pack size and price. |
