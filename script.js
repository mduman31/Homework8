# Homework 8: Form with Validation & API Fetch 🌺🌊

### Student & Developer Information
* **Name:** MaryAnn Duman
* **Email:** [maryannduman26@gmail.com](mailto:maryannduman26@gmail.com)
* **GitHub:** [@mduman31](https://github.com)
* **Location:** New Castle, Delaware (19720)
* **Course:** Introduction to Information Technology — Forms, Validation & Fetching Data
* **Due Date:** December 6, 2026

---

## 🌐 Live Demo & Repository Links
* **Live Form Demo:** `https://github.io`
* **GitHub Repository:** `https://github.com/Homework8`

---

## 👩‍💻 About Me
* **Who I Am:** My name is **MaryAnn Duman** (`maryannduman26@gmail.com`), and I am studying Introduction to Information Technology.
* **Ohana & Family:** I am a proud mom of 6 kids (4 girls ages 14, 11, 8, and 5; 2 boys ages 6 and 2) and a fiancée & stepmom to 4 boys.
* **Hobbies:** When I take a break from coding, I love playing **Fortnite on my PS5**.
* **Career Goal:** My dream job is **Network Systems Administration & Engineering**.

---

## 🗺️ Repository & Application Map Out

```text
Homework8/
├── index.html      # Semantic HTML5 form with 4 accessible fields and live DOM output region
├── style.css       # Lilo & Stitch tropical theme, error/success states, and WCAG focus styles
├── script.js       # Submit interception, empty/format validation, auto-clear, and fetch() API
└── README.md       # Developer profile, project map out, and technical documentation (this file)
```

### User Interaction & Data Flow Map
1. **Page Header (`<header>`)**
   * Displays **MaryAnn Duman** branding, New Castle, DE `19720`, and the assignment title against a Lilo & Stitch ocean-teal backdrop.
2. **Accessible Form (`#ohana-form`)**
   * **Field 1 (`#full-name`):** Text input with `<label for="full-name">` (`e.g., MaryAnn Duman`) and empty-field validation.
   * **Field 2 (`#email-address`):** Email input with `<label for="email-address">` (`e.g., maryannduman26@gmail.com`), empty-field validation, and `@` + domain format checking.
   * **Field 3 (`#zip-code`):** 5-digit numeric text input with `<label for="zip-code">` (`e.g., 19720`) and regex format validation (`/^\d{5}$/`).
   * **Field 4 (`#message-box`):** Multi-line `<textarea>` with `<label for="message-box">` and empty-field validation.
3. **Real-Time Validation Engine (`script.js`)**
   * **Submit Interception:** Calls `event.preventDefault()` so invalid inputs never reload the page or trigger browser `alert()` popups.
   * **Inline DOM Errors:** Injects clear error messages into `<p class="error-msg" role="alert">` containers linked via `aria-describedby`.
   * **Auto-Clear on Input:** Listens for `input` events on every field to remove `.invalid` borders and error text the moment the user starts typing a correction.
4. **Bonus Public API Fetch (`fetchWeatherForZip()`)**
   * **Step 1 (Location Lookup):** Calls `https://zippopotam.us{zip}` using `fetch()` to convert the user's 5-digit ZIP code into city, state, latitude, and longitude.
   * **Step 2 (Live Weather Lookup):** Calls `https://open-meteo.com` to retrieve real-time Fahrenheit temperature and wind speed.
   * **Error Handling:** Checks `if (!response.ok)` on both requests and wraps the async workflow in `try / catch` to display friendly error feedback in `#form-result` if a ZIP code is invalid or offline.
5. **Footer (`<footer>`)**
   * Credits **MaryAnn Duman**, **`maryannduman26@gmail.com`**, New Castle, Delaware `19720`, and the *Ohana* quote.

---

## ♿ Accessibility Checklist (WCAG 2.1 AA)
* Every `<input>` and `<textarea>` has an explicit, matching `<label for="...">`.
* Invalid fields dynamically toggle `aria-invalid="true"` and announce errors via `role="alert"`.
* Live API weather results render inside an `aria-live="polite"` panel for screen reader users.
* High-contrast text and `:focus-visible` gold outlines ensure smooth keyboard-only navigation.
