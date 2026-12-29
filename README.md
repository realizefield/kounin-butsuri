# 高認GAMBA物理
- 元：GAMBA（gamba_seito）の物理20ページ。必要なパターンを取り出して src/build.py で組み立てる。
- 作り方：python3 -I src/build.py <gamba_seitoのフォルダー> .（作業用に /tmp/an を先に作る）
- 単元と選んだパターン：src/plan.js（* は「もう一歩」）。新しく作ったパターン J1〜J12：src/new.js、図は src/newfig.js
- 声：VOICEVOX:四国めたん。J1〜J12 以外は元のページの音声をコピー
- J1〜J12 の動く解説：字幕と図は src/les-kounin.js、声と時刻表は vxp/kounin/。直すときは gamba_seito/vxp/tools/build.js を使う（VOICEVOX エンジンを localhost:50021 で起動し、engine.js・les-kounin.js・tools/・kounin/ を1つのフォルダーに置いて `node tools/build.js kounin`）。できた kounin/ を vxp/ にもどしてから src/build.py を実行する

- 印刷用（江原予備校テキスト・確認テスト・答え）：pdf/uNN-text.pdf・uNN-test.pdf・uNN-ans.pdf。文章と問題は src/print/lessons.js、図は fig.js。直したら `node src/print/check.js units` で答えを確かめ、`NODE_PATH=$(npm root -g) node src/print/gen.js <まとめPDFの出力先> pdf` で作り直す
