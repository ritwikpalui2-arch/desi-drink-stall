# Desi Drink Stall

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Responsive drink stall ordering page with 6 drink items
- Each item: image, name, price, quantity controls (+ / - buttons)
- Live total price display that updates as quantities change
- "Order on WhatsApp" button that opens WhatsApp with a pre-filled message listing selected drinks and total
- Mobile-friendly grid layout (auto-adjusts columns based on screen size)
- Config variables at top for easy customization: prices, WhatsApp number, colors
- Images folder structure for easy drink image replacement
- Clean modern UI: rounded corners, subtle card shadows, modern fonts

### Modify
- N/A

### Remove
- N/A

## Implementation Plan
1. Generate 6 drink images (Kala Khatta Zing, Tangy Orange Splash, Kacha Aam Cooler, Desi Masala Soda, Nimbu Paani Cooler, Blue Lagoon Blast)
2. Build React frontend with:
   - Top-level config constants (prices, WhatsApp number, accent colors)
   - DrinkCard component with image, name, price, +/- quantity buttons
   - Responsive CSS grid (1 col mobile, 2 col tablet, 3 col desktop)
   - Live order summary bar showing total price
   - WhatsApp order button that builds and opens a wa.me link with order details
   - data-ocid markers on all interactive elements
