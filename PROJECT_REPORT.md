# Meal Planner Project Report

## Project Overview

This project is a React Native meal planner built with Expo. It includes meal planning, recipe management, shopping lists, authentication screens, and onboarding flows.

## Main Features

- Authentication: login and register screens
- Onboarding: introductory screens for first-time users
- Meal planning: add and review meals for specific days
- Recipe management: create, edit, and view recipes
- Shopping list: add and manage shopping items
- Profile and settings screens for user preferences

## Technology Stack

- Expo SDK
- React Native
- React Navigation (stack, drawer, bottom tabs)
- Firebase for backend services
- Async Storage for local data storage
- Expo vector icons and native UI components

## Project Structure

- `App.js` — app root and entry point
- `index.js` — Expo registration file
- `navigation/` — app navigation structure and screen stacks
- `screens/` — UI screens grouped by feature area
- `services/` — API, Firebase, and nutrition-related helpers
- `constants/` — app-wide colors and configuration values
- `context/` — React context providers for app state

## How to Run Locally

1. Open the folder `meal-planner/meal-planner` in Visual Studio Code.
2. Install dependencies:

```bash
npm install
```

3. Start the Expo development server:

```bash
npm start
```

4. Preview options:

- Run on Android emulator: press `a`
- Run on iOS simulator: press `i` (macOS only)
- Run in browser: press `w`
- Scan the QR code with Expo Go

## How to Run on Expo Snack

1. Visit https://snack.expo.dev
2. Create a new Snack.
3. Copy project files or source contents into the Snack editor.
4. Use an SDK version compatible with Expo `~54.0.35`.

## Notes

- The repository root is `meal-planner/meal-planner`.
- ensure Git is configured and the correct folder is pushed.
- The project uses Expo CLI for development and preview.

---

Prepared on 2026-06-25.
