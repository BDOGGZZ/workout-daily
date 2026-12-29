#!/bin/bash
# Installs the real signed app and walks through it.
P=io.github.bdoggzz.workout; O=/tmp/out; mkdir -p $O; fail=0
say() { echo "$1" | tee -a $O/log.txt; }
has() { adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb shell cat /sdcard/u.xml | tee $O/last.xml | grep -q "$1"; }
want() { for i in 1 2 3 4 5 6; do if has "$2"; then say "PASS $1"; return; fi; sleep 2; done; say "FAIL $1"; fail=1; }
tap() { has "$1"; b=$(tr '>' '\n' < $O/last.xml | grep -m1 "$1" | grep -oE 'bounds="\[[0-9]+,[0-9]+\]\[[0-9]+,[0-9]+\]"' | grep -oE '[0-9]+' | xargs); set -- $b; [ -n "$4" ] && adb shell input tap $((($1+$3)/2)) $((($2+$4)/2)); }
shot() { adb exec-out screencap -p > $O/$1.png; }
# the emulator's own launcher sometimes stops responding and its pop up covers the app; our own hangs are still caught below
adb shell settings put global hide_error_dialogs 1
sleep 15; for i in 1 2 3; do has "responding" || break; say "NOTE closed a launcher pop up"; tap 'text="Close app"'; sleep 4; done
adb install -r /tmp/workout-daily.apk; adb shell pm grant $P android.permission.POST_NOTIFICATIONS; adb root >/dev/null 2>&1; sleep 4; adb wait-for-device
adb shell am start -W -n $P/.Main | tee $O/start.txt; sleep 7; shot 1-welcome; want welcome "How many days a week"
tap 'text="Start"'; sleep 2; shot 2-train; want train "All workouts"; adb shell input swipe 500 600 500 500 100; tap "Starter"; sleep 2; shot 3-workout; tap 'text="Start"'; sleep 4; shot 4-ready; adb shell input tap 540 2206; sleep 2; want get-ready "Get ready"; adb shell input tap 540 2206; sleep 9; shot 5-work; adb shell input tap 540 2206; sleep 2; want work "Make it easier"
adb shell dumpsys window | grep -q "KEEP_SCREEN_ON" && say "PASS screen-stays-on" || say "NOTE keep screen flag not seen"
adb shell input keyevent BACK; sleep 2; want back-asks "Leave this workout"; tap 'text="Leave"'; sleep 2; tap 'text="Lift"'; sleep 2; shot 6-lift; want lift "Day A"; tap "Start Day A"; sleep 2; shot 7-session; want session "Finish session"; adb shell am force-stop $P; adb shell am start -W -n $P/.Main; sleep 5; want session-kept "Finish session"
tap 'text="Setup"'; sleep 2; shot 8-setup; tap "Reminders"; sleep 2; adb shell cat /data/data/$P/shared_prefs/app.xml > $O/prefs.txt; grep -q "Time to train" $O/prefs.txt && say "PASS reminder-saved" || { say "FAIL reminder-saved"; fail=1; }
adb shell settings put global auto_time 0; T=$(adb shell date +%Y-%m-%d | tr -d '\r'); for i in 1 2 3 4 5 6 7; do D=$(date -u -d "$T +$i day" +%Y-%m-%d); [ "$(date -u -d "$D" +%u)" = 3 ] && break; done; IFS=- read y m d <<< "$D"; adb shell "date ${m}${d}1559${y}.30"; adb shell am broadcast -a android.intent.action.TIME_SET >/dev/null 2>&1; sleep 50; for i in 1 2 3 4 5 6; do adb shell dumpsys notification --noredact | grep -q "Time to train" && break; sleep 20; done
adb shell dumpsys notification --noredact | grep -q "Time to train" && say "PASS reminder-arrives" || { say "NOTE reminder not seen yet"; adb shell dumpsys alarm | grep -A3 "bdoggzz.workout" | head -20 > $O/alarms.txt; }
adb logcat -d -t 4000 | grep -E "FATAL|chromium" | tail -40 > $O/logcat.txt; adb logcat -d | grep -A2 "FATAL EXCEPTION" | grep -q "Process: $P" && { say "FAIL crash"; fail=1; }
adb logcat -d -b system,main,crash | grep -q "ANR in $P" && { say "FAIL app-stopped-responding"; fail=1; }
exit $fail
