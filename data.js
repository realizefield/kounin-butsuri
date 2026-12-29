/* =========================================================
   物理基礎 ― データ部分（つくりは高認生物 kounin-seibutu/nagare と同じ）
   単元は units/uNN.js に1ファイルずつ。node build.js で index.html ができます。
   書き方：
     [[語句]]         … 赤シートで隠れる重要語句（タップで説明）
     [[表示=見出し語]] … 表示と、説明の見出し語がちがうとき
     ((語句))         … 隠さないが、タップで説明が出る語句
     {漢字:よみ}       … ふりがな
     **太字**
   各カード：h 見出し / p 説明文 / sim さわれる図解の名前（SIMS） / point ここが大事 / exam テストに出る
   4択：c の最初が正解（表示時にシャッフル）。t:"n" は試験形式。
   音声：VOICEVOX:四国めたん（tools/gen-audio.js）。読みの直しは下の SAYFIX（画面と音声作りの両方で使う）
   ========================================================= */

const TERMS = {};
const UNITS = [];
const SIMS = {};
const GROUPS = [
  ["運動の表し方", u => u.no <= 5],
  ["力と運動", u => u.no >= 6 && u.no <= 10],
  ["エネルギーと熱", u => u.no >= 11 && u.no <= 14],
  ["波", u => u.no >= 15 && u.no <= 17],
  ["電気とエネルギー", u => u.no >= 18]
];
/* 読み上げの直し（順番に置きかえる）。単位は、長いものから先に */
const SAYFIX = [
  [/km\/h/g,"キロメートル毎時"],[/m\/s²/g,"メートル毎秒毎秒"],[/m\/s/g,"メートル毎秒"],
  [/きはじ/g,"き、は、じ"],[/3\.6/g,"3てん6"],
  [/(\d)\s?km/g,"$1キロメートル"],[/(\d)\s?m(?![a-zA-Z])/g,"$1メートル"],
  [/−(\d)/g,"マイナス$1"],[/−/g,"ひく"],[/＋/g,"たす"],[/÷/g,"わる"],[/×/g,"かける"],
  [/→/g,"、"],[/[＝=]/g,"は、"],[/[「」『』（）()]/g," "],[/[／・]/g,"、"],[/〜/g,"から"]
];
/* さわれる図解の小道具 */
const SV = {
  q: (el, s) => el.querySelector(s),
  qa: (el, s) => [...el.querySelectorAll(s)],
  msg: (el, t) => { const m = el.querySelector(".simmsg"); if (m) m.innerHTML = t; },
  ns: "http://www.w3.org/2000/svg",
  reduce: () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches
};
const LEGACY = [];
