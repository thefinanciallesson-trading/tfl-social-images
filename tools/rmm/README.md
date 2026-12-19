# Rainbow Momentum samples (Dec 15, 2026)
rmm_data.py: synthetic candles + EMAs 5/8/13/24/110/250, VWAP proxy, RSI 9/EMA5, MACD 8/21/5.
Long-form: python3 lf_data.py; python3 lf_script.py; build lf_built.html (replace __DATA__/__SCRIPT__); python3 shoot.py lf_built.html out.mp4 (2560x1440).
Chart Check: cc_data.py -> cc.html -> shoot_v.py, audio from tfl/cc_tt/TFL_CC_05.mp4.
Notebook: nb_make.py (uses trading_nb/make.py layers + nb_audio).

Lesson pipeline (Dec 15): engine.js = shared long-form engine (paper, header, captions, chart w/ panels, legend, notes, stickies, closing scene). Per lesson: lN_data.py, lN_script.py, lN.html (scenes), lN_nb.py (notebook), cc_lN.html (Chart Check; audio from TFL_CC_05).
Closing scene matched Dec 15 to the channel ending (takeaway headline, subscribe bar with logo, LIKE/SUBSCRIBE/bell clicks, IG line). Build pages with build.py (embeds logo.png).

Batch 1 (Lessons 2-5, Dec 15): b1_data.py -> b1.json (+rev/chop from l1.json = b1all.json); scripts_b1.py -> lN_script.json; mk_lesson.py N lN_scenes.js b1all.json -> lN_built.html; shoot.py renders. Chart Checks: cc_tpl.html + mk_cc.py + cc_b1.py [render]. Notebooks: nb_gen.py [render].

Batch 2 (Lessons 6-9, Dec 19): b2_data.py -> b2.json (+rev/chop = b2all.json); scripts_b2.py; mk_lesson.py N lN_scenes.js b2all.json; cc_b2.py [render]. Notebooks dropped by the user on Dec 19.
