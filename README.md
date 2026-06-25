# Meal Planner Snack Project

This is a React Native meal planner built with Expo and compatible with Expo Snack. It is designed as a snack-style project so you can preview it in the browser, on your phone, or in Visual Studio Code.

## What this project is

- `App.js` is the main entry point for the app.
- The project uses Expo and React Native.
- It is snack-compatible, so it can be opened on the Expo Snack website or run locally with Expo CLI.

## How to run locally in Visual Studio Code

1. Open the folder `meal-planner/meal-planner` in Visual Studio Code.
2. Install dependencies:

```bash
npm install
```

3. Start the Expo development server:

```bash
npm start
```

4. Use one of these options:

- Press `a` to open on Android emulator.
- Press `i` to open on iOS simulator (macOS only).
- Press `w` to open in the web browser.
- Scan the QR code with the Expo Go app on your phone.

## How to run on Expo Snack website

1. Go to https://snack.expo.dev
2. Create a new Snack.
3. Copy the contents of `App.js`, `package.json`, and other files from this project into the Snack editor.
4. If Snack asks for an SDK version, select one compatible with Expo `~54.0.35` or a later supported version.
5. Preview the app in the web browser or use the QR code to open it on your phone.

## Notes about GitHub visibility

If you do not see files on GitHub:

- Make sure you have initialized the Git repository in the correct folder, which is `meal-planner/meal-planner`.
- Ensure you have committed and pushed the files to the remote repository.
- On GitHub.com, files appear only after a successful push to the repository branch.

If your project files are nested inside a local folder and the repository root is one level higher, GitHub may show an empty repository until you push from the correct directory.

## Recommended git commands

Run these from `meal-planner/meal-planner`:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/AmirHussain922/Meal-Planner.git
git branch -M main
git push -u origin main
```

If GitHub already has commits in the repository, use:

```bash
git pull origin main --allow-unrelated-histories
```

Then push again.

---

Enjoy exploring the Meal Planner Snack project!