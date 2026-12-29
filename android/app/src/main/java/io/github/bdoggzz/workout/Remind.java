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
  @Override public void onReceive(Context c, Intent i) {
    if (GO.equals(i.getAction())) try { JSONObject o = new JSONObject(p(c).getString("remind", "{}")); NotificationManager m = c.getSystemService(NotificationManager.class);
      if (o.has("title") && m.areNotificationsEnabled()) { m.createNotificationChannel(new NotificationChannel("remind", "Reminders", NotificationManager.IMPORTANCE_DEFAULT));
        m.notify(1, new Notification.Builder(c, "remind").setSmallIcon(R.drawable.ic_note).setContentTitle(o.getString("title")).setContentText(o.getString("text")).setStyle(new Notification.BigTextStyle().bigText(o.getString("text"))).setAutoCancel(true).setContentIntent(PendingIntent.getActivity(c, 2, new Intent(c, Main.class), PendingIntent.FLAG_IMMUTABLE)).build()); } } catch (Exception ignored) { }
    plan(c);
  }
}
