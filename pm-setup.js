/* pm-setup.js – connects the shared peppigminze bar (pm-kit.js) to LUMEN:
   link back to the hub, sound, how-to-play panel, settings, and pause + sound while playing.
   (Kommentare sonst deutsch – hier englisch, weil LUMEN selbst englisch ist.) */
(function () {
  'use strict';
  if (!window.PMKit || !window.L) return;
  var U = L.ui;
  var LAST_MASTER = 'lumen.pmkit.lastMaster';

  window.pmKit = PMKit.mount({
    id: 'lumen',
    name: 'LUMEN',
    lang: 'en',
    theme: {
      bg: '#06050d',
      surface: '#141030',
      text: '#ffffff',
      muted: '#8d88b8',
      accent: '#ffd76a',
      onAccent: '#1a1206',
      line: 'rgba(169, 123, 255, 0.25)',
      lineStrong: 'rgba(255, 215, 106, 0.55)',
      font: 'Bahnschrift, "DIN Alternate", "Avenir Next Condensed", "Segoe UI", system-ui, sans-serif',
      radius: 0,
    },
    mode: function () {
      if (U.screen === 'title') return 'home';
      if (!U.screen) return 'play';
      if (U.screen === 'pause' || U.screen === 'over') return 'menu';
      // Forge, settings, scores and card picks fill the screen with their own menus
      return 'off';
    },
    // Below score, shards and chain counter – where the old touch pause button sat
    play: { offset: { top: 112 } },
    sound: {
      get: function () {
        return L.set().master > 0;
      },
      set: function (on) {
        var s = L.set();
        if (on) {
          var last = parseInt(localStorage.getItem(LAST_MASTER), 10);
          s.master = last > 0 ? last : 8;
        } else {
          try {
            localStorage.setItem(LAST_MASTER, String(s.master));
          } catch (e) {}
          s.master = 0;
        }
        L.audio.init();
        L.audio.applyVolume();
        L.save.write();
      },
    },
    pause: function () {
      U.pause();
    },
    settings: function () {
      U.push('settings');
    },
    info: {
      title: 'How to play LUMEN',
      intro: 'You are the projectile. Dash through enemies to cut them – every kill refunds the dash, so chain them.',
      sections: [
        {
          h: 'Keyboard, mouse & gamepad',
          keys: [
            ['WASD / arrows / left stick', 'Move'],
            ['Space · left click · A / RT', 'Dash (move direction · toward the cursor)'],
            ['E · right click · X / LT', 'Nova'],
            ['Esc / Start', 'Pause'],
          ],
        },
        {
          h: 'Touch',
          keys: [
            ['Left side', 'Drag to move'],
            ['Right side', 'Tap to dash forward, swipe for an aimed dash'],
            ['NOVA', 'Button on the right'],
          ],
        },
        {
          h: 'Tips',
          list: [
            'While dashing you are invulnerable and slice bullets into Nova energy.',
            'Out of charges you are just a spark – keep the chain going.',
            'Daily run: the same seed for everyone today.',
            'Spend shards in the Forge on permanent upgrades and new cores.',
          ],
        },
      ],
      more: {
        label: 'Best runs',
        run: function () {
          U.push('scores');
        },
      },
    },
  });
})();
