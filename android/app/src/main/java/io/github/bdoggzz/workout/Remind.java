package io.github.bdoggzz.workout;

import android.app.*;
import android.content.*;
import org.json.JSONObject;
import java.time.*;

/** One gentle reminder at the time and on the days the user chose. Everything stays on the phone. */
public class Remind extends BroadcastReceiver {
  static final String GO = "io.github.bdoggzz.workout.REMIND";
  static SharedPreferences p(Context c) { return c.getSharedPreferences("app", 0); }
  static PendingIntent pi(Context c) { return PendingIntent.getBroadcast(c, 1, new Intent(c, Remind.class).setAction(GO), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE); }
  static void plan(Context c) {
    AlarmManager m = c.getSystemService(AlarmManager.class); m.cancel(pi(c)); String s = p(c).getString("remind", ""); if (s.isEmpty()) return;
    try { JSONObject o = new JSONObject(s); LocalTime t = LocalTime.parse(o.getString("at")); String d = o.getString("days"); LocalDate x = LocalDate.now();
      for (int i = 0; i < 8; i++, x = x.plusDays(1)) { long at = x.atTime(t).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli(); if (d.charAt(x.getDayOfWeek().getValue() % 7) == '1' && at > System.currentTimeMillis() + 1000) { m.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi(c)); return; } } } catch (Exception ignored) { }
  }
  /** a one time bell for a timer that ends while the screen is off. A time of 0 cancels it */
  static void timer(Context c, long at, String title, String text) {
    AlarmManager m = c.getSystemService(AlarmManager.class); PendingIntent x = PendingIntent.getBroadcast(c, 3, new Intent(c, Remind.class).setAction(GO + ".TIMER").putExtra("a", title).putExtra("b", text), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE); m.cancel(x); c.getSystemService(NotificationManager.class).cancel(3);
    if (at <= System.currentTimeMillis()) return; if (android.os.Build.VERSION.SDK_INT < 31 || m.canScheduleExactAlarms()) m.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, x); else m.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, x);
  }
  @Override public void onReceive(Context c, Intent i) {
    if ((GO + ".TIMER").equals(i.getAction())) { if (Main.showing) return; NotificationManager m = c.getSystemService(NotificationManager.class); m.createNotificationChannel(new NotificationChannel("timer", "Timers", NotificationManager.IMPORTANCE_HIGH));
      if (m.areNotificationsEnabled()) m.notify(3, new Notification.Builder(c, "timer").setSmallIcon(R.drawable.ic_note).setContentTitle(i.getStringExtra("a")).setContentText(i.getStringExtra("b")).setAutoCancel(true).setCategory(Notification.CATEGORY_ALARM).setContentIntent(PendingIntent.getActivity(c, 2, new Intent(c, Main.class), PendingIntent.FLAG_IMMUTABLE)).build()); return; }
    if (GO.equals(i.getAction())) try { JSONObject o = new JSONObject(p(c).getString("remind", "{}")); NotificationManager m = c.getSystemService(NotificationManager.class);
      if (o.has("title") && m.areNotificationsEnabled()) { m.createNotificationChannel(new NotificationChannel("remind", "Reminders", NotificationManager.IMPORTANCE_DEFAULT));
        m.notify(1, new Notification.Builder(c, "remind").setSmallIcon(R.drawable.ic_note).setContentTitle(o.getString("title")).setContentText(o.getString("text")).setStyle(new Notification.BigTextStyle().bigText(o.getString("text"))).setAutoCancel(true).setContentIntent(PendingIntent.getActivity(c, 2, new Intent(c, Main.class), PendingIntent.FLAG_IMMUTABLE)).build()); } } catch (Exception ignored) { }
    plan(c);
  }
}
