# EventHub — Event Catalog

**EventHub** is a standalone **Angular 21** client-side web application designed to help students explore student association events, view event details, filter activities by category, and manage their favorite events.

## 🚀 Technologies & Versions

- **Angular:** 21.x
- **Node.js:** 20.x or 22.x
- **TypeScript:** 5.x
- **Package Manager:** npm
- **Architecture:** Standalone Components
- **State Management:** Angular Signals
- **Styling:** CSS

## 📦 Installation & Run Instructions

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/eventhub-angular21-lastname-firstname.git
```

### 2. Navigate to the project directory

```bash
cd eventhub-angular21-lastname-firstname
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
ng serve
```

### 5. Open the application

Navigate to the following URL in your browser:

```text
http://localhost:4200
```

## 🏗️ Component Structure

The application is organized into the following standalone Angular components:

| Component | Description |
|---|---|
| **Header (`header`)** | Displays the application title (EventHub) and navigation menu, with active route highlighting using `routerLink` and `routerLinkActive`. |
| **EventList (`event-list`)** | Manages the events dataset, selected category, and favorites using Angular Signals. Handles category filtering and renders events using `@for` and `@empty`. |
| **EventCard (`event-card`)** | Displays an individual event's image, title, category, date, and price. Uses `input()`, `output()`, and built-in Angular pipes such as `date`, `currency`, and `uppercase`. |
| **EventDetails (`event-details`)** | Retrieves the event ID from the route parameters and displays the selected event's complete details. Shows a friendly message when the event does not exist. |
| **About (`about`)** | Provides information about the student association and the EventHub application. Loaded lazily using `loadComponent()`. |
| **NotFound (`not-found`)** | Displays a custom 404 page when users navigate to an unknown URL, using the wildcard (`**`) route. |

## ✨ Features Implemented

- **Standalone Architecture:** Built using Angular 21 standalone components.
- **Events Catalog:** Client-side dataset containing 6 or more events, multiple categories, and free events.
- **Reactive State Management:** Uses Angular Signals, including `signal()`, `computed()`, `set()`, and `update()`.
- **Category Filtering:** Filter events by category:
  - All
  - Workshop
  - Talk
  - Sport
  - Competition
- **Favorites Management:** Add or remove events from favorites with a live favorites counter and visual state indicators.
- **Event Details:** Dedicated pages displaying detailed information about individual events.
- **Routing:**
  - Default redirect: `/` → `/events`
  - Events catalog: `/events`
  - Event details: `/events/:id`
  - About page: `/about`
  - 404 handling: wildcard (`**`) route.
- **Lazy Loading:** The About component is loaded on demand using `loadComponent()`.
- **Responsive Design:** Optimized layouts for desktop and mobile devices.

## 📱 Application Overview

EventHub provides a simple and user-friendly interface that allows students to:

1. Browse available student association events.
2. Filter events according to their categories.
3. View detailed information about each event.
4. Add events to their favorites list.
5. Track their favorite activities through a live counter.

