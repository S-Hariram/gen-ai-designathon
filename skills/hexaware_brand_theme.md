# Hexaware UI Brand Guidelines & Design System Skill

This skill defines the official **Hexaware Brand Guidelines (Q1 2024)** design tokens, typography rules, layout standards, and component specs for building and styling frontend user interfaces.

---

## 1. Design Philosophy

The Hexaware brand identity follows a **"less-is-more"** digital-first approach:
* **Clarity & Focus:** Clean layouts with generous whitespace and high legibility.
* **Modern Sophistication:** Vibrant Hexaware Blue paired with deep dark navy and crisp light neutrals.
* **Refined Typography:** Lightweight, elegant sans-serif typefaces (`Manrope` & `Heebo`).
* **Minimalist Components:** Crisp border strokes, subtle rounded corners, and soft background cards.

---

## 2. Color Palette & Design Tokens

### Primary Brand Colors
* **Hexaware Blue:** `#3C2CDA` *(RGB: 60, 45, 218)* — Core signature brand color for primary CTA buttons, active state indicators, and key highlights.
* **Dark Navy / Black:** `#040D43` *(RGB: 4, 13, 67)* — Deep background color for dark surfaces, hero sections, and high-contrast footers.
* **Dark Blue:** `#07125E` *(RGB: 7, 18, 94)* — Accent dark blue for subtle dark gradients and container panels.
* **Bright Blue:** `#1D86FF` *(RGB: 29, 134, 255)* — Secondary interactive blue for hover states and secondary highlights.
* **Electric Blue / Cyan:** `#14CBDE` *(RGB: 20, 203, 222)* — Vibrant cyan accent for active focus rings, key indicators, and multi-color icon highlights.

### Neutrals & Backgrounds
* **Light Neutral Background:** `#F4EFF2` *(RGB: 238, 239, 242)* — Default light background surface for web application pages.
* **Surface / Card White:** `#F8F8F9` *(RGB: 248, 248, 249)* — White card and panel background.
* **Pure White:** `#FFFFFF` *(RGB: 255, 255, 255)* — Panel containers and high-contrast text on dark surfaces.
* **Border Light:** `#CBD0E5` *(RGB: 203, 208, 229)* — Default subtle border color for cards, inputs, and dividers.
* **Border Dark / Text Secondary:** `#535983` *(RGB: 83, 89, 131)* — Secondary text, subtle subheadings, and dark container borders.

### Accents & Utility Colors
* **Honey / Amber:** `#EA9D00` *(RGB: 235, 157, 0)* — Warning badges and warm accents.
* **Canary Yellow:** `#F4CB4E` *(RGB: 244, 203, 78)* — Highlight chips and notification alerts.
* **Silver:** `#8088A7` *(RGB: 128, 136, 167)* — Neutral text labels and disabled states.
* **Error Red:** `#DA2D2C` *(RGB: 218, 45, 44)* — Destructive actions, error badges, and alert banners.

---

## 3. Typography Rules

### Font Families
1. **Primary Font: `Manrope`**
   * Use for all headlines (`<h1>` to `<h6>`), section titles, navigation links, buttons, and high-priority UI labels.
2. **Secondary Font: `Heebo`**
   * Use for paragraph body text, form input text, modal content, and data table content.
3. **Fallback Fonts:** `Helvetica Neue Light` (Mac), `Arial Regular` (PC), `sans-serif`.

### Font Weights & Rules
* **Enforced Weights:** Use `Light` (300 weight) for most headlines and body copy. Use `Medium` (500) or `Semi-Bold` (600) sparingly for emphasis and subheadings.
* ⚠️ **Strict Prohibited Rule:** Do **NOT** use `Bold` (700) or `Extra-Bold` (800) font weights for content or headlines.

---

## 4. UI Component Design Standards

### Buttons
* **Primary Button:** Solid Hexaware Blue (`#3C2CDA`) background, Pure White (`#FFFFFF`) text, `Manrope` medium font weight, `6px` rounded corners (`rounded-md`), subtle hover brightness.
* **Secondary Button:** Light background (`#FFFFFF`), stroke border (`#CBD0E5`), dark text (`#040D43`), hover background (`#F4EFF2`).
* **Ghost / Text Button:** Transparent background, Hexaware Blue (`#3C2CDA`) text, subtle background hover highlight.

### Cards & Containers
* Background: `#FFFFFF` or `#F8F8F9`.
* Border: `1px solid #CBD0E5`.
* Border Radius: `8px` (`rounded-lg`).
* Shadow: Minimalist low-blur shadow (`shadow-sm`) or flat bordered containers.

### Form Inputs & Controls
* Border: `1px solid #CBD0E5`.
* Background: `#FFFFFF`.
* Text: `Heebo` 14px/16px.
* Focus Ring: `2px solid #14CBDE` (Electric Blue cyan) with smooth transition.
