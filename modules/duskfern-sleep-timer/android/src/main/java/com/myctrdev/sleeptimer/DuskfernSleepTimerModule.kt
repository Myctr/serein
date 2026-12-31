package com.myctrdev.sleeptimer

import android.content.Context
import android.media.AudioManager
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.view.KeyEvent
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/**
 * Android pauses React Native JS timers when the app is backgrounded, so a JS
 * sleep timer cannot stop audio on its own. This module schedules a native
 * Handler callback and sends a media pause key to the active media session,
 * which stops expo-audio playback even while the app is in the background.
 */
class DuskfernSleepTimerModule : Module() {
  private val handler = Handler(Looper.getMainLooper())
  private var pending: Runnable? = null

  override fun definition() = ModuleDefinition {
    Name("DuskfernSleepTimer")

    Function("start") { durationMs: Double ->
      cancelInternal()
      val delay = durationMs.toLong().coerceAtLeast(0L)
      val runnable = Runnable {
        pending = null
        pausePlayback()
      }
      pending = runnable
      handler.postDelayed(runnable, delay)
    }

    Function("cancel") {
      cancelInternal()
    }
  }

  private fun cancelInternal() {
    pending?.let { handler.removeCallbacks(it) }
    pending = null
  }

  private fun pausePlayback() {
    val audioManager = appContext.reactContext
      ?.getSystemService(Context.AUDIO_SERVICE) as? AudioManager ?: return
    val now = SystemClock.uptimeMillis()
    val down = KeyEvent(now, now, KeyEvent.ACTION_DOWN, KeyEvent.KEYCODE_MEDIA_PAUSE, 0)
    val up = KeyEvent(now, now, KeyEvent.ACTION_UP, KeyEvent.KEYCODE_MEDIA_PAUSE, 0)
    audioManager.dispatchMediaKeyEvent(down)
    audioManager.dispatchMediaKeyEvent(up)
  }
}
