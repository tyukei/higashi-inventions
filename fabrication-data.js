window.FABRICATION_DATE = '2026-11-30';

window.FABRICATION_AUDITS = {
  1: {
    checked: 'AD623ANZとMCP6022-I/Pはいずれも指定DIP8。丸ピンソケットは2個、単4ホルダーは1個。秋月の税込単価をソケット20→30円、ホルダー70→80円に更新。MCP6022-I/Pは旧部品表220円に対し250円。',
    pending: '全回路図・電極入力の保護と絶縁の検証資料がなく、抵抗・コンデンサ一式は数量と値を確定できない。ADS1115はチップ名だけでは基板の端子配置・外寸を保証できない。',
    bench: '人体へつながず、ダミー信号で電源・ノイズ・筐体を確認する。はんだごて、テスター、ノギス、試験片を用意。',
    sources: [['Analog Devices AD623', 'https://www.analog.com/en/products/ad623.html'], ['Microchip MCP6022', 'https://www.microchip.com/en-us/product/MCP6022'], ['Seeed XIAO ESP32C3', 'https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/']],
  },
  2: {
    checked: '1システムはHUB×1・PACK×3。v04のREADME・印刷マニフェスト・v3基板の配線表を照合し、26個の印刷数とねじ・ナットを購入表に追記。MJ-073HはPACKに2個、RK09D117000Cは1個ずつ。DE9は独自アナログ配線で、HUBメス3・PACKオス3、全結線ストレート3本。',
    pending: '基板部品の代用品はフットプリント・耐圧・誘電体を一致させる。PACKの金属シェルは回路GNDから絶縁。4-40支柱・ねじの有効長、クレードルのシム厚、電源の実負荷余裕を現物で確定。',
    bench: '試験片→ケース・操作部の仮組み→テスターで全ピンとシェルの導通／短絡確認→USB 5Vで単体試験→全接続。SMD用はんだごて、拡大鏡、4-40用工具が必要。',
    sources: [['v04設計ZIP・v3配線表', 'downloads/02-tonari-prototype.zip'], ['NorComp DE9寸法', 'https://content.norcomp.net/rohspdfs/Connectors/17Y/171/171-YYY-10YLYY1.pdf'], ['TALK/MUTE部品図', 'https://akizukidenshi.com/goodsaffix/SS12D01G4-G_2.pdf']],
  },
  3: {
    checked: '130969は12V版STS3215-C018、131227はWaveshare 25514。ホーンの行にあったサーボ商品リンクを除去。ロジック／指用5Vとサーボ電源は別の仕様として扱う。',
    pending: '停電時の保持、負荷、電源経路、電流・熱、サーボの25Tホーンとの適合、配線と保護を設計確定するまで一括購入は保留。3Sは公称11.1Vと満充電12.6Vの両方で評価する。機器の許容定格は型番別に確認。',
    bench: '人が装着する前に治具上で無負荷から評価する。テスター、電流制限電源、トルク／荷重確認用治具を用意。',
    sources: [['Waveshare Bus Servo Adapter (A)', 'https://www.waveshare.com/wiki/Bus_Servo_Adapter_(A)'], ['STS3215-C018の販売・仕様', 'https://akizukidenshi.com/catalog/g/g130969/']],
  },
  4: {
    checked: 'SG90は通常角度型、Picoはヘッダーなしの116132。FS90量産候補は値段を照合したが、固定・ホーン・中立の互換判定は維持保留。Pico用micro-Bデータケーブル・ヘッダーを追記。',
    pending: 'サーボ電源の配線図、停止スイッチと保護部品、壁材ごとのアンカー選定が未確定。Picoの3.3V端子をサーボ電源に使わない。',
    bench: '壁に付ける前に作業台で試験片、SG90中立、停止、軽量棒の動きと固定を確認。テスター、ノギス、固定材に合う工具。',
  },
  5: {
    checked: 'RING01-v02は通常版XIAO nRF52840 SenseとSEN0344 V2.0。D4/SDA・D5/SCL・3V3・GND、INT/RSTなしのポーリング版をZIPのREADMEと照合。102010469は秋月3,120円、スイッチサイエンス3,069円・欠品。USB-CデータケーブルとBLE UART対応端末を追記。',
    pending: '110mAhセルの指定型番・充電許容値、JST-PHの出荷時極性、センサーとセルの入手先・寸法を現品で確認。Sense Plusや汎用MAX3010x基板へ無条件に置換できない。',
    bench: '筐体のサイズと光学位置を先に試し、セルを装着する前にデータケーブルでビルド／書込。Arduino CLI、Seeed nRF52 1.1.13、同梱BUILD.txtのライブラリ。充電はリングを外して確認。',
    sources: [['RING01-v02設計・コード', 'downloads/05-ring-prototype.zip'], ['Seeed XIAO nRF52840', 'https://wiki.seeedstudio.com/XIAO_BLE/'], ['DFRobot SEN0344', 'https://wiki.dfrobot.com/sen0344/']],
  },
  6: {
    checked: '4軸のSG90は4個、Pico Hは1個。指定SN74HCT125NとDIP14ソケットはそれぞれ1。USB micro-Bデータケーブルを追記。FS90は実装・ホーン適合が未確定。',
    pending: 'ATS024T-W050UのDCプラグ寸法・極性と相手側、四軸同時起動時の電圧降下、配線・保護・バッファのピン配置を確認。USB併用時の逆給電防止も回路図で照合する。',
    bench: '中立位置→脚なし通電→脚を浮かせた状態→低速歩行。マルチメーター、ノギス、サーボホーン用工具。',
    sources: [['TI SN74HCT125', 'https://www.ti.com/product/SN74HCT125']],
  },
  7: {
    checked: 'v04は撮影ポッド6部品と窓24×24×1mm、蓋M2.5×8が4本、窓／基板M2×6が8本、タイ4本。秋月118079は通販欠品・12月下旬入荷予定の表示。旧基板Gerberの見積資料はv04筐体組立の必須購入から保留扱い。',
    pending: 'カメラロット、OV3660動作、LiPoのJST-PH極性、別売の充電器、窓材とシールを現物照合。v03キャリアを装着する場合はv04組立・実機との適合確認が先。',
    bench: 'ノギス、USB-Cデータケーブル、FAT32 microSDと読取器。装着前に録画、発熱、セル保持、机上での漏れを確認する。',
    sources: [['v04設計ZIP', 'downloads/07-watercam-prototype.zip'], ['Seeed XIAO ESP32-S3 Sense', 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/'], ['Adafruit電池 #3898', 'https://www.adafruit.com/product/3898'], ['Adafruit充電器 #1904', 'https://www.adafruit.com/product/1904']],
  },
  8: {
    checked: 'Picoはmicro-Bで書き込み、117123は電源用USB-C DIPキット。108940はマイク組立キット1セット。USB-C給電を使う場合の給電ケーブルを別項目にした。',
    pending: '配布資料に全回路図・確定の小物部品表がない。マイク電源、出力とADC範囲、SG90電源分岐、スイッチ・線材、固定荷重を確定。FS90は互換未確認。',
    bench: 'ヘッダー・マイクをはんだ付けし、取り付け前にベンチで入力感度、サーボ中立・起動電流、USBを併用する場合の電源経路を確認。',
  },
  9: {
    checked: 'MG996R×2、MG90S×1、B10kΩ直線型×3、ATmega328P Nano×1。NanoはMini-Bデータケーブルを購入表に追記。Pico案はADC・配線・ファームウェア変更を伴うため旧BOMと独立。',
    pending: 'ASTEC DPS52の現行供給、電源端子・保護、サーボの突入、軸・軸受・ホーン固定の寸法を確定。商用電源側の端子が露出する電源は安全な完成電源の調達を検討。',
    bench: 'ノギス、テスター、リンクの治具、USBデータ接続。筆を外して方向→可動域→筆圧の順で確認。',
    sources: [['Arduino Nano仕様', 'https://docs.arduino.cc/hardware/nano/']],
  },
  10: {
    checked: 'P1の7種STLと45-278（直径25mm、Edmund掲載4,900円）・47-023（38×25×3mm、同23,700円）を照合。各1個。秋月117044は指定102010428の同一品。OLEDスライダーはWaveshareの指定基板用で、0.96インチという呼称だけでは代用不可。',
    pending: '旧キャリアのDRC警告14件とP1穴位置は別項目。警告・OLED端子順・アドレス・ガラス保護を実物で確認してから基板を製造。光学品を秋月の汎用レンズへ置換しない。',
    bench: '視界へ載せる前に机上で焦点・保持を確認。ノギス、保護手袋、仮固定材、テスター。',
    sources: [['P1設計ZIP', 'downloads/10-scouter-prototype.zip'], ['Edmund 45-278', 'https://www.edmundoptics.jp/p/250mm-dia-x-400mm-fl-uncoated-plano-convex-lens/5762/'], ['Edmund 47-023', 'https://www.edmundoptics.jp/p/25-x-38mm-50r50t-vis-plate-beamsplitter/7079/'], ['Waveshare OLED', 'https://www.waveshare.com/wiki/0.96inch_OLED_Module']],
  },
  11: {
    checked: '弦は3本組1セット。AT-120UGはL2/R2の4個セット（取寄せ・税込1,210円の掲載）。角パイプFB202B1は15×15×厚1.5mm、販売長1m。',
    pending: '添付STLだけでは角パイプの長さ、接着重なり、弦長・張力を確定できない。秋月の対象SKUは未確認。',
    bench: '角パイプ試験片→切断・バリ取り→接着硬化→ペグ・弦→低張力で調弦。ノギス、金鋸・ヤスリ、直線治具、チューナー。',
    sources: [['AT-120UG販売単位', 'https://www.soundhouse.co.jp/products/detail/item/322507/'], ['FB202B1の販売寸法', 'https://shimojima.jp/shop/g/g2500205469025/'], ['三線弦セット', 'https://www.machidaya.jp/shop/sanshin-jp/sanshin-gen3honset/']],
  },
  12: {
    checked: 'R0の機構案とCFM-CM174用の採寸・常温ジグを区別。DRV8825は3軸分、R軸はDM556Tの別系統。3軸ドライバと別電圧のR軸を同一品として合算しない。',
    pending: '同機種の実寸、搬送持ち上げ荷重・停電保持、モータ電流・電源保護、熱・食品接触の適合、インターロックが未検証。完成構成の調達と加熱自動化は保留。',
    bench: '熱源を使わずノギス・同梱採寸票・常温ジグで確認。可動域、停止、保持、脱落を独立評価。電子レンジ本体の安全機構に手を加えない。',
    sources: [['採寸・設計レビューZIP', 'downloads/12-pasta-prototype.zip'], ['Pololu DRV8825 #2133', 'https://www.pololu.com/product/2133']],
  },
  13: {
    checked: 'v02の5種STL各1個、主蓋とポッド蓋にM2×8を4本ずつ。TMP117への3.3V・I²CはREADMEと照合。USB-Cデータケーブルを購入表に追記。',
    pending: 'LiPoのコネクタ極性、セルの充電上限、温度パッドの厚みと接触、汗への絶縁を確認。TMP117と別センサーは基板の端子・寸法も要照合。',
    bench: 'USBで書き込み、温度・加速度・BLE UARTを机上で確認してから、セル、仕切り、基板、ポッド、蓋の順に保持。Arduino CLI・Seeed nRF52 1.1.13・テスター。',
    sources: [['ANKLE v02設計・コード', 'downloads/13-ankle-prototype.zip'], ['Adafruit TMP117 #4821', 'https://www.adafruit.com/product/4821'], ['Adafruit LiPo #1570', 'https://www.adafruit.com/product/1570'], ['Seeed XIAO nRF52840', 'https://wiki.seeedstudio.com/XIAO_BLE/']],
  },
  14: {
    checked: 'DFR0300-HはK=10。メーカー指定12.88mS/cm標準液とGravityケーブルはキット同梱なので重複発注しない。10kΩ×2と100nF×2を販売袋数へ換算。4.7kΩ×1はプルアップが内蔵されていないときだけ購入。',
    pending: 'EC基板の出力とESP32C3のADCレンジ、分圧・温度補償、DS18B20プローブの端子色、筐体穴とヘッダーを現品で確認。K=1セットは同等品ではない。',
    bench: 'USB電源とテスターで通電→標準液と純水で校正→試料比較。濡れるプローブと基板・接続部を分けて配置。',
    sources: [['DFRobot K=10校正手順・同梱物', 'https://wiki.dfrobot.com/dfr0300-h/docs/20395'], ['Seeed XIAO ESP32C3', 'https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/']],
  },
  15: {
    checked: 'ESP32-DevKitC-32E×1、AE-PCA9685×1セット。PCA9685の省略はPWM・電源配線・ソフト変更案。ESP32用micro-Bデータケーブルを追記。',
    pending: '小型サーボ3個の型番・ホーン位置とピーク電流が未確定。I²Cロジック電圧とサーボ電源の端子を区別し、GND・電源余裕を回路図で確認。',
    bench: '1アクチュエータでピック高さと弦からの離れを確認し、その後3個を固定。はんだごて、テスター、ノギス、仮締め治具。',
    sources: [['Espressif ESP32-DevKitC', 'https://docs.espressif.com/projects/esp-idf/en/stable/esp32/hw-reference/esp32/get-started-devkitc.html'], ['秋月 AE-PCA9685', 'https://akizukidenshi.com/catalog/g/g110350/']],
  },
  16: {
    checked: 'ホース0.9m、6mm T継手×1、平滑軸φ3×60mmの必要寸法を分けた。指定ユニバーサル基板112978、PTC、1N5822は別々に照合。',
    pending: 'ポンプの出口実径、揚程、起動電流、軸受と重りの固定が未確定。5V同名品だけでは適合不明。耐水配線とコネクタの位置も確定。',
    bench: '電源を水受けの外に置き、無通電で漏れを確認してから流量・繰り返し動作を測る。ノギス、ホースカッター、テスター。',
    sources: [['秋月112978 基板', 'https://akizukidenshi.com/catalog/g/g112978/'], ['秋月102229 1N5822', 'https://akizukidenshi.com/catalog/g/g102229/']],
  },
  17: {
    checked: 'R0.2の画面固定は外周クランプ4個。15種・計18個の印刷と木枠の締結数をZIPから購入表へ追記。Pi 4はmicro-HDMI、モニターはmini-HDMI入力。既存ケーブルやアダプタは両端を照合。',
    pending: 'モニター端子の曲げ半径、VESAねじの深さ、操作基板の回路とソフトが未確定。画面電源とPi 4の5V/3A USB-C電源を別々に確認。',
    bench: '35mm端子逃げと外周クランプの適合を仮組みで確認し、配線後に連続温度と保持を試験。木枠用ドリル、ノギス、microSD書き込み環境。',
    sources: [['R0.2機械設計ZIP', 'downloads/17-mirror-prototype.zip'], ['JAPANNEXT JN-MD-Ei133F', 'https://jp.japannext.com/products/jn-md-ei133f'], ['Raspberry Pi 4電源仕様', 'https://www.raspberrypi.com/products/raspberry-pi-4-model-b/specifications/']],
  },
  18: {
    checked: '対象はブレッドボードを載せるトレー1個。Z80基板、電源、配線はこの造形の購入対象外。',
    pending: '使用するブレッドボード型番、粘着材を含む高さ、トレーの遊び、フィラメント量はスライスと現物合わせで決める。',
    bench: 'ノギスで長さ・幅・厚みを計り、試験片→トレー→バリ取り→抜き差しを確認。',
    sources: [['配布STL', 'assets/stl/18/01.stl']],
  },
  19: {
    checked: '対象はK027のM5StickV。メーカー直販はEOL、スイッチサイエンスも販売終了。メーカー同梱のUSB-Cケーブルは既存品を利用。φ3×80mm軸、M2×8×4本とφ6×2mm磁石4枚は別の固定材。',
    pending: 'ヒンジ穴の仕上がり、磁石の向き・固定、フォームによる基板・端子支持、USBプラグの逃げを現物で照合。',
    bench: 'ヒンジ試験片→軸とねじ→磁石・緩衝材→機器を取り付けて開閉。ノギス、バリ取り工具、ねじ回し。',
    sources: [['M5Stack StickV K027・同梱品', 'https://docs.m5stack.com/en/core/StickV'], ['メーカー直販のEOL表示', 'https://shop.m5stack.com/products/stickv'], ['国内販売の終了表示', 'https://www.switch-science.com/products/6651']],
  },
  20: {
    checked: 'Rev D用部品表と組立READMEを照合。秋月112031は580円で通販在庫僅少、SSD1315ロット・ピン配列を照合。114653は10個220円の掲載が残るが販売終了。同一メーカーのAO3400Aは別店舗のカットテープを確認。透明窓寸法とUPDI用USB-Cデータケーブルを購入表に追記。',
    pending: '受動圧電ディスクは形状・容量を満たす型番を未確定。SS14・SMD抵抗・コンデンサは値だけでなく実装寸法と誘電体を確認。Pololu #1147に別ホルダーをそのまま置換しない。1台で動作確認は可能だが相互通信試験には別の適合機が必要。',
    bench: '試験片→基板と基板外の受光器等→電源とOLEDの信号名→SerialUPDI・指定クロックで書込→最終組立。3.3VロジックのUPDI、テスター、細先はんだごて、拡大鏡。',
    sources: [['Rev D設計ZIP・元のBOMとファームウェア', 'downloads/20-pager-zen-revd.zip'], ['Vishay TSOP38238', 'https://www.vishay.com/docs/82491/tsop382.pdf'], ['Pololu #1147', 'https://www.pololu.com/product/1147'], ['SerialUPDI MAIAR-021', 'https://www.switch-science.com/products/9833']],
  },
};

// Existing row positions are retained for the saved preparation checkboxes.
window.FABRICATION_BOM = {
  1: {
    replace: {
      10: { hold: '人体への接続は未検証。机上の回路試験の購入対象外' },
    },
  },
  2: {
    codes: { 3: '107542', 5: '107542', 15: '107542', 26: '107542', 37: '107542', 52: '107542', 55: '107542', 57: '107542', 137: '112723' },
    replace: {
      139: { name: 'USB 5V電源・USB-Cケーブル・配線・PETG・緩衝材', note: '安定化5V。USB-Cケーブルの外径、電源の実負荷余裕、シム・緩衝材の厚さを現物に合わせる。' },
    },
    add: [
      ['M3×12 タッピングねじ', 18, '4筐体のふたに各4本、HUBケーブルサドルに2本。'],
      ['M2.5×6 タッピングねじ', 16, '4枚のPCBに各4本。底を貫かない長さ。'],
      ['M3×8 ボルト・ナット', '16組', 'DE9パネル4枚に各4組。'],
      ['M3×8 クレードル固定ねじ', 24, 'PACKごとにボリューム4本、スイッチ4本。パネル用と分ける。'],
      ['M1.6×6 保持ふた用ねじ', 6, 'ボリューム用にPACKごと2本。'],
      ['M1.6×5 保持ふた用ねじ', 6, 'TALK/MUTE用にPACKごと2本。'],
      ['4-40 UNC支柱と固定ねじ', '12組', 'DE9 6個の両側。雌支柱とねじ長さを現物照合。'],
    ],
  },
  3: { replace: { 5: { url: '', offers: [], note: 'サーボ本体とは別途。25T歯数、ホーン外寸、M3中心ねじの長さを現物照合。' } } },
  4: { add: [['USB micro-Bデータケーブル', 1, 'Picoの書き込み用。充電専用ケーブルを除く。'], ['Pico用2.54mmヘッダー', '2列', '基板に差し込む構成の場合。116132はヘッダー未実装。']] },
  5: {
    codes: { 0: '117342', 3: '112723' },
    replace: {
      1: { hold: 'DFRobot SEN0344 V2.0の秋月同一品は公式検索で確認できず。指定版を別店舗で確認' },
      2: { hold: '指定セルの寸法・保護・JST-PH極性・充電定格を確認' },
    },
    add: [['USB-Cデータケーブル', 1, 'XIAOの書き込み用。BLE UART端末は既存の機器を使用可能。']],
  },
  6: {
    codes: { 2: '106238' },
    replace: { 3: { name: 'SN74HCT125N DIP14', qty: 1, hold: '秋月では指定SN74HCT125Nの同一品を公式検索で確認できず。HC125へ置換しない' } },
    add: [['DIP14 ICソケット', 1, 'ロジックバッファ用。'], ['USB micro-Bデータケーブル', 1, 'Pico Hの書き込み用。']],
  },
  7: {
    add: [['USB-Cデータケーブル', 1, '基板の書き込み・机上確認用。'], ['microSDカード読取器', 1, 'FAT32のフォーマットと動画確認。所持品で可。']],
  },
  8: { add: [['USB-C給電ケーブル', 1, '117123を給電入口にする場合。Pico書き込み用のmicro-Bとは別。']] },
  9: { add: [['USB Mini-Bデータケーブル', 1, 'Arduino Nanoの書き込み用。']] },
  10: { codes: { 2: '117044' }, add: [['USB-Cデータケーブル', 1, 'XIAO RP2040の書き込み用。']] },
  11: {
    replace: {
      0: { qty: '1セット', note: '左2・右2の4個入り。必要な3個の向きとブッシュ径8.3mmを棹の穴に照合。' },
      1: { name: 'Alinco FB202B1 アルミ角パイプ', qty: '1本（販売長1m）', note: '15×15×厚1.5mm。実際の切断長と接着しろは棹を測定して決める。' },
      2: { qty: '1セット（3本組）', note: 'ナイロン2号、三線用。' },
    },
  },
  13: {
    codes: { 0: '117342' },
    replace: { 1: { hold: 'Adafruit #4821同一モジュールを秋月の公式検索で確認できず。別店舗で確認' } },
    add: [['USB-Cデータケーブル', 1, 'XIAOの書き込み用。']],
  },
  14: {
    codes: { 4: '108550', 5: '108546', 6: '104064', 7: '110590' },
    replace: {
      1: { hold: 'DFR0300-H K=10の秋月同一品を公式検索で確認できず。別店舗で要確認' },
      2: { hold: '秋月の裸DS18B20+は指定の防水プローブ／Groveケーブルの代替に含めない' },
      5: { hold: '実際のプローブ側にプルアップがなければ購入' },
      13: { name: '純水・採水容器（K=10校正液はキット同梱）', note: 'K=10キットに付く12.88mS/cm液を確認。追加の標準液が必要なら別途選定。' },
    },
  },
  15: { add: [['USB micro-Bデータケーブル', 1, 'ESP32-DevKitC-32Eの書き込み用。']] },
  16: {
    codes: { 3: '112978' },
    replace: {
      3: { name: '両面スルーホール基板 112978（保護回路案）', qty: 1, hold: '保護回路を製作する場合にのみ必要' },
    },
    add: [
      ['PTC RLD16P110B（保護回路案）', '選択時1個', '保持電流1.1A。起動電流と温度を確認。', '100507'],
      ['1N5822（保護回路案）', '選択時1個', '40V・3A。極性、回路上の目的と電圧降下を確認。', '102229'],
    ],
  },
  17: {
    replace: {
      3: { name: 'Pi用USB-C 5V/3A電源・画面指定電源・microSD・映像ケーブル', note: 'micro-HDMI（Pi 4）からmini-HDMI（モニター）へ。両端の曲げ半径とモニターの供給電力を現物照合。' },
      4: { name: '木材・L金具・フォーム・PETG', note: 'ねじとワッシャーは別行。モニターを木枠で支持し、印刷前枠へ荷重を掛けない。' },
    },
    add: [
      ['前枠用 約φ3×20mm木ねじ・ワッシャー', '24組', '木枠材に合う下穴を空ける。'],
      ['クランプ用 約φ3×12mm木ねじ', 4, 'モニター外周クランプ用。'],
      ['M2.5 Pi用ねじ・ナット', '4組', 'Pi 4トレー用。'],
      ['M3 操作基板用ねじ・ナット', '2組', '操作基板を組み込む場合。'],
    ],
  },
  19: {
    replace: {
      0: { hold: 'メーカーEOL・国内販売終了。既存品の流用を前提とする', url: 'https://shop.m5stack.com/products/stickv' },
      5: { qty: '不足時1本', note: 'K027にUSB-Cケーブル1本同梱。既存品を使用可。' },
    },
  },
  20: {
    workbench: {
      next: '圧電素子の型番と秋月以外の調達を確認する',
      hold: '受動圧電ディスクは型番未確定。秋月114653は販売終了。同一メーカーのAO3400AはDigiKeyの商品ページで販売単位、在庫と送料を確認してください。',
    },
    codes: { 3: '113240', 8: '111795', 9: '111798', 12: '107542', 13: '117576', 14: '107541' },
    replace: {
      0: { url: 'https://www.digikey.jp/ja/products/detail/microchip-technology/ATTINY1614-SSNR/7354424', hold: 'ATtiny1614-SSNRの秋月同一品を公式検索で確認できず。SOIC-14 150milを別店舗で確認' },
      1: { url: 'https://www.digikey.jp/ja/products/detail/microchip-technology/MCP1700T-3302E-TT/652676', hold: 'MCP1700T-3302E/TTの秋月同一品を公式検索で確認できず。固定3.3V・SOT-23を別店舗で確認' },
      2: { url: 'https://www.sengoku.co.jp/mod/sgk_cart/detail.php?code=EEHD-4FAW', hold: '指定TSOP38238は千石で商品掲載を確認。同じ38kHzだけでは端子・形状の互換性を保証できない' },
      4: { hold: '指定TSAL6200を別店舗で確認。光強度・指向性・取り付けの違うLEDを自動置換しない' },
      5: { url: 'https://www.digikey.jp/ja/products/detail/alpha-omega-semiconductor-inc/AO3400A/1855772', hold: '秋月114653は販売終了。Alpha & Omegaの同一品はDigiKeyのカットテープを確認。異なるメーカーの同名品は保留' },
      6: { url: 'https://www.digikey.jp/ja/products/detail/omron-electronics-inc-emc-div/B3F-1000/33150', hold: '指定B3F-1000を別店舗で確認。高さ4.3mmとフットプリントを維持' },
      17: { hold: '受動圧電ディスクの型番・寸法・容量が未確定' },
    },
    add: [['USB-Cデータケーブル', 1, 'MAIAR-021の接続・UPDI書き込み用。']],
  },
};
