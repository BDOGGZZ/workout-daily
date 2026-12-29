# Workout Daily

Free guided workouts you can do anywhere, plus a simple strength log. No sign up needed.

**Open it:** https://bdoggzz.github.io/workout-daily/

**Android download:** [workout-daily.apk](https://github.com/BDOGGZZ/workout-daily/releases/latest/download/workout-daily.apk)

## What is inside

* Guided workouts for full body, legs, upper body, core, cardio and stretching, with an animated coach, voice, warm ups and three levels
* 53 workouts and 70 moves, including dumbbells, Tabata, every minute and as many rounds as you can
* Make me one: a workout from your time, your goal and what you have around
* Six challenges that start from what you can do today, a custom interval timer, fitness tests, and a log for runs, sports and gym class
* A lifting log with five plans, last time's numbers, suggested weights, a plate calculator with warm up sets, lift swaps, a rest timer and best lifts
* Pick what you are training for and get a daily suggestion
* A weekly goal shown as a barbell: every workout loads a pair of plates
* Your own workouts, a calendar, backups, and it works without internet

## How it is made

`docs/` is the whole app in plain HTML, CSS and JavaScript. `js/moves.js` describes each exercise by joint positions, `js/figure.js` draws and animates the coach, `js/plans.js` holds the workouts and lifting plans, `js/more.js` the extra moves, challenges and tests, `js/extra.js` their screens, `js/player.js` runs a workout and `js/store.js` saves on the device. `android/` wraps the same files in an app with no internet permission. The signing key is in this repository's Actions secrets. Font: Archivo, SIL Open Font License.
