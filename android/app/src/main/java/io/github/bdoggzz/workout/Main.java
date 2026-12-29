package io.github.bdoggzz.workout;

import android.app.Activity;
import android.content.*;
import android.graphics.*;
import android.net.Uri;
import android.os.*;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.view.*;
import android.webkit.*;
import android.widget.FrameLayout;
import java.util.Locale;

/** Shows the same pages as the website, stored inside the app, and lends them a voice, a screen that stays on and reminders. */
public class Main extends Activity {
  static volatile boolean showing;
  WebView w; FrameLayout f; TextToSpeech tts; boolean ready; String next;
  @SuppressWarnings("deprecation") @Override protected void onCreate(Bundle s) {
    super.onCreate(s); w = new WebView(this); WebSettings q = w.getSettings(); q.setJavaScriptEnabled(true); q.setDomStorageEnabled(true); q.setMediaPlaybackRequiresUserGesture(false); q.setTextZoom(Math.round(100 * Math.min(1.3f, getResources().getConfiguration().fontScale)));
    w.setBackgroundColor(Color.TRANSPARENT); w.addJavascriptInterface(new Bridge(), "Phone");
    w.setWebViewClient(new WebViewClient() { @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { Uri u = r.getUrl(); if ("file".equals(u.getScheme())) return !String.valueOf(u.getPath()).startsWith("/android_asset/"); if ("https".equals(u.getScheme())) try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { } return true; } });
    f = new FrameLayout(this); f.addView(w); f.setOnApplyWindowInsetsListener((v, in) -> { int b = in.getSystemWindowInsetBottom(); v.setPadding(in.getSystemWindowInsetLeft(), in.getSystemWindowInsetTop(), in.getSystemWindowInsetRight(), b); return in.consumeSystemWindowInsets(); });
    setContentView(f); int c = getColor(R.color.page); bars(c, c); w.loadUrl("file:///android_asset/index.html"); setVolumeControlStream(android.media.AudioManager.STREAM_MUSIC); Remind.plan(this);
  }
  @Override protected void onResume() { super.onResume(); showing = true; w.evaluateJavascript("window.onPhone&&onPhone()", null); }
  @SuppressWarnings("deprecation") @Override public void onBackPressed() { w.evaluateJavascript("window.onBack?onBack():false", v -> { if (!"true".equals(v)) moveTaskToBack(true); }); }
  @Override protected void onPause() { showing = false; super.onPause(); }
  @Override protected void onDestroy() { if (tts != null) tts.shutdown(); w.destroy(); super.onDestroy(); }
  static int css(String s) { if (s.startsWith("#")) return Color.parseColor(s); String[] p = s.replaceAll("[^0-9,. ]", "").trim().split("[, ]+"); return Color.rgb(Integer.parseInt(p[0]), Integer.parseInt(p[1]), Integer.parseInt(p[2])); }
  @SuppressWarnings("deprecation") void bars(int top, int low) {
    f.setBackground(new android.graphics.drawable.Drawable() { final Paint p = new Paint(); public void draw(Canvas k) { Rect b = getBounds(); p.setColor(top); k.drawRect(b.left, b.top, b.right, b.centerY(), p); p.setColor(low); k.drawRect(b.left, b.centerY(), b.right, b.bottom, p); } public void setAlpha(int a) { } public void setColorFilter(ColorFilter x) { } public int getOpacity() { return PixelFormat.OPAQUE; } });
    Window x = getWindow(); x.setStatusBarColor(top); x.setNavigationBarColor(low); int v = 0; if (Color.luminance(top) > .45f) v |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR; if (Color.luminance(low) > .45f) v |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR; x.getDecorView().setSystemUiVisibility(v);
  }
  /** asks once with the system prompt. After that, only opens settings when the user turned a reminder on */
  void allow(boolean open) { if (getSystemService(android.app.NotificationManager.class).areNotificationsEnabled()) return; if (Build.VERSION.SDK_INT >= 33 && !Remind.p(this).getBoolean("asked", false)) { Remind.p(this).edit().putBoolean("asked", true).apply(); requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 1); } else if (open) try { startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName())); } catch (Exception ignored) { } }
  class Bridge {
    @JavascriptInterface public void color(String top, String low) { runOnUiThread(() -> { try { bars(css(top), css(low)); } catch (Exception ignored) { } }); }
    @JavascriptInterface public void awake(boolean on) { runOnUiThread(() -> { if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); }); }
    @JavascriptInterface public void say(String t) { runOnUiThread(() -> { if (ready) { tts.speak(t, TextToSpeech.QUEUE_FLUSH, null, "a"); return; } next = t; if (tts == null) tts = new TextToSpeech(Main.this, r -> { if (r != TextToSpeech.SUCCESS) return; tts.setLanguage(Locale.US); ready = true; if (next != null) { tts.speak(next, TextToSpeech.QUEUE_FLUSH, null, "a"); next = null; } }); }); }
    @JavascriptInterface public void hush() { runOnUiThread(() -> { next = null; if (ready) tts.stop(); }); }
    @JavascriptInterface public void share(String t) { runOnUiThread(() -> { try { startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t), "Save it somewhere safe")); } catch (Exception ignored) { } }); }
    @JavascriptInterface public void timer(double at, String title, String text) { Remind.timer(Main.this, (long) at, title, text); if (at > 0) runOnUiThread(() -> allow(false)); }
    @JavascriptInterface public void remind(String json) { Remind.p(Main.this).edit().putString("remind", json).commit(); Remind.plan(Main.this);
      if (!json.isEmpty()) runOnUiThread(() -> allow(true)); }
  }
}
