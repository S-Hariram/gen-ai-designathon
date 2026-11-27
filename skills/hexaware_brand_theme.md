# Hexaware UI Brand Guidelines & Design System Skill

This skill defines the official **Hexaware Brand Guidelines (Q1 2024)** design tokens, typography rules, layout standards, TanStack Query caching architecture, and console diagnostic logging for building frontend user interfaces.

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
* **Primary Button:** Solid Hexaware Blue (`#3C2CDA`) background, Pure White (`#FFFFFF`) text, `Manrope` medium font weight, `6px` rounded corners (`rounded-button`), subtle hover brightness.
* **Secondary Button:** Light background (`#FFFFFF`), stroke border (`#CBD0E5`), dark text (`#040D43`), hover background (`#F4EFF2`).
* **Ghost / Text Button:** Transparent background, Hexaware Blue (`#3C2CDA`) text, subtle background hover highlight.

### Cards & Containers
* Background: `#FFFFFF` or `#F8F8F9` (Light) / `bg-slate-900` (Dark).
* Border: `1px solid #CBD0E5` (Light) / `border-hexaware-border/30` (Dark).
* Border Radius: `8px` (`rounded-card`).

---

## 5. TanStack Query Caching Standard (Zero-Latency Tab Switching)

To ensure presentation demos are lightning fast without jarring spinners on every click:

```javascript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Default configuration:
// - staleTime: 5 minutes (data served instantly from memory cache)
// - refetchOnWindowFocus: false (avoids random network stalls while switching presentation windows)

export function useDataQuery() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['myResource'],
    queryFn: () => apiClient.get('/resource/').then(r => r.data.data),
  });

  const mutation = useMutation({
    mutationFn: (newEntry) => apiClient.post('/resource/', newEntry),
    onSuccess: () => {
      // Invalidate and automatically refetch in background
      queryClient.invalidateQueries({ queryKey: ['myResource'] });
    },
  });

  return { data, loading: isLoading, create: mutation.mutateAsync };
}
```

---

## 6. Frontend Diagnostic Console Logging (`logger.js`)

Never allow silent UI failures or mystery network errors during hackathon development. Every API call and critical state transition must be logged using the standardized console logger:

```javascript
import { logger } from '../utils/logger';

// 1. API Calls (Logged automatically by Axios interceptor)
logger.api('GET', '/api/v1/items', { status: 200 });

// 2. State & Component Actions
logger.state('FILTER_CHANGED', { activeCategory: 'AI' });

// 3. User & Diagnostic Info
logger.info('AUTH', 'User session verified');

// 4. Catches & Errors
logger.error('STREAM_FAILED', error, { prompt: userPrompt });
```

This formats logs in the browser DevTools with distinct Hexaware colors (`#14CBDE` for APIs, `#EA9D00` for State, `#DA2D2C` for Errors) for instant debugging.
