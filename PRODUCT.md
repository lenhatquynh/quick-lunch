# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router) with React 19, MUI v9 + Tailwind v4 for UI, TanStack Query for data, Prisma + PostgreSQL for persistence.

## Users

An office or team in Vietnam. One person creates the day's lunch menu; everyone else opens the shared link, picks their dishes, and adds personal notes (cơm ít, nhiều cơm). Whoever coordinates the order reviews the summary, locks it, and settles payment with the restaurant and the group.

## Product Purpose

Quick Lunch turns a group's daily lunch order into one structured shared board. It exists so a team can collect everyone's picks, notes, and quantities without a chat thread or a spreadsheet, and so the person placing the order can see exactly what to order and who has paid. Success means the order is collected and settled with no re-asking and no lost notes.

## Positioning

No accounts: anyone with the menu link joins by name and the same link is the shared order board. That link-based participation is the product's core mechanism, and it is what a spreadsheet, a chat poll, or a login-gated form could not truthfully claim.

## Operating Context

- Used around lunchtime, largely on phones, by people picking dishes for themselves.
- Menus are created per day, reopened from history, and eventually locked once the order is finalized.
- Dishes carry optional per-item notes and an optional maximum quantity; archived dishes keep the selections already made against them.
- Payment is tracked per selection (paid / unpaid with a timestamp) so the coordinator can settle with the group.
- No login: a person's name is remembered locally in the browser.

## Capabilities and Constraints

Confirmed functionality: create and edit a menu with its dishes; select dishes with quantity and note; remove a selection or all of one person's selections; lock/unlock a menu; copy the menu link; browse active menus and paginated history; mark selections as paid (all / cancel all / per selection); archive dishes without losing selections.

Terminology in use: menu, món (dish/item), lựa chọn (selection), người (person), chốt đơn (lock the order), đã trả tiền (paid).

Constraints: PostgreSQL via Prisma; the app is a single Next.js deployment with API route handlers under `app/api`.

## Evidence on Hand

None in the repository: no testimonials, customers, pricing, press, or marketing copy. Future work must not fabricate them.

## Product Principles

1. Join in one step: a name and a link, never an account.
2. Every pick is complete: dish, quantity, and the note that makes it orderable.
3. The board is the source of truth: one shared view of who ordered what.
4. Lock, then settle: the order closes deliberately and payment state stays auditable.
5. Nothing is lost: history, archived dishes, and past selections remain readable.

## Accessibility & Inclusion

Must be comfortable on mobile screens, since most selections are made on a phone at lunchtime. Vietnamese is the primary language; the interface currently mixes Vietnamese and English.
