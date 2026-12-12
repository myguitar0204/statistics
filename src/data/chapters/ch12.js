export const ch12 = {
  id: 'ch12',
  number: '12',
  title: '中介變數與干擾變數',
  subtitle: '碩博論文核心雙引擎：階層迴歸、PROCESS 拔靴信賴區間（Bootstrapping）、平均數中心化與簡單斜率圖實戰',
  status: 'ready',
  estimatedMinutes: 110,
  professorNote:
    '【現代頂刊與口試雙軌完整版】本章同時涵蓋指導教授熟悉的「Baron & Kenny 傳統階層迴歸三線表」以及現代 SSCI 期刊強制要求的「Preacher & Hayes PROCESS 拔靴法（Bootstrapping 5,000 次 95% 信賴區間）」與「AMOS 潛在變數拔靴法」，讓你面對任何流派的口試委員都能對答如流！',
  learningGoals: [
    '精準區分中介效果（解釋「為什麼」傳遞：X → M → Y）與干擾效果（界定「在何種條件下」增強或減弱：X × W → Y）',
    '掌握從傳統 Baron & Kenny 四步驟到現代拔靴法信賴區間（95% CI 不含 0）的方法學演進，區辨完全中介、部分中介與競爭中介',
    '熟練操作 SPSS 階層迴歸、Hayes PROCESS Macro (Model 4 & Model 1) 與 AMOS Bootstrapping 報表判讀',
    '學會干擾分析必做的「平均數中心化（Mean Centering）」消除共線性，並繪製發表級「±1 SD 高低分組簡單斜率圖」'
  ],
  sections: [
    {
      id: '12-1',
      code: '12-1',
      title: '中介變數的定義',
      status: 'ready',
      interactiveWidget: 'mediation-bootstrap-sim',
      concept: {
        analogyTitle: '生活化比喻：吃宵夜（X）為什麼會變胖（Y）？因為吃宵夜導致「熱量盈餘堆積（M）」才變胖——解開因果黑盒子的傳遞橋樑！',
        analogyText:
          '如果一篇碩士論文只做「X 對 Y 有正向影響（例如：系統品質越高，持續使用意願越高）」，口試委員常會覺得太過平淡直白：「這大家都知道啊，你的理論貢獻在哪裡？」這時候只要打開 X 與 Y 中間的**『心理黑盒子（Black Box）』**——解釋系統品質之所以能留住使用者，是因為它**「先提升了研究生的學習滿意度（M），再透過滿意度進而驅動持續使用意願（Y）」**！這個站在因果鏈中間、一手承接自變數 X 的影響（路徑 `a`）、一手把影響力轉傳給依變數 Y（路徑 `b`）的橋樑變數 M，就叫做 **中介變數（Mediator / Mediating Variable）**！',
        coreExplanation:
          '看懂中介分析只要記住四個英文字母與一條恆等式：**`總效果 c ＝ 直接效果 c\' ＋ 間接效果 (a × b)`**！\n• **`c`（總效果 Total Effect）**：還沒放進中介變數 M 之前，X 單獨對 Y 的總影響力；\n• **`a`**：X 對中介變數 M 的影響力（`X → M`）；\n• **`b`**：控制 X 之後，中介變數 M 對 Y 的淨影響力（`M → Y`）；\n• **`c\'`（唸作 c-prime，直接效果 Direct Effect）**：把中介變數 M 一起放進模型控制後，X 對 Y「剩下的直接影響力」！\n【方法學重大演進必讀】過去三十年的舊教科書都奉行 **Baron 與 Kenny (1986)** 的逐步法（要求 `c`、`a`、`b` 都必須先顯著，看 `c\'` 變不顯著叫「完全中介」、`c\'` 仍顯著但變小叫「部分中介」），並搭配 **Sobel Z 檢定**。但現代統計大師 **Preacher 與 Hayes (2008) 及 Zhao 等人 (2010)** 嚴正指出兩大漏洞：(1) 兩個常態係數相乘後的 **`a × b` 抽樣分配根本不是常態分配（呈現嚴重偏態！）**，導致 Sobel Z 檢定非常容易漏抓真實中介（檢定力極低）；(2) 有時直接效果 `c\'` 是負的、間接效果 `a × b` 是正的，兩者一正一負互相抵銷導致總效果 `c ≈ 0` 不顯著（稱為**「競爭性中介／遮掩效果 Competitive Mediation」**），若死守舊法第一關看到 `c` 不顯著就放棄，就會錯失重大科學發現！因此現代國際期刊公認的黃金判準只有一個：**執行 5,000 次拔靴重抽樣（Bootstrapping），只要間接效果 `a × b` 的 95% 信賴區間『不包含 0』（上下界同為正或同為負），中介效果即正式成立！**',
        keyTerms: [
          {
            term: '完全中介 (Full Mediation) vs. 部分中介 (Partial Mediation)',
            desc: '當拔靴法確認間接效果 `a × b` 顯著（95% CI 不含 0）後：若直接效果 `c\'` 縮小至**不顯著（p > .05，95% CI 包含 0）**，代表 X 的影響力幾乎全靠 M 傳遞，稱為**「完全中介（或僅有間接效果 Indirect-only）」**；若直接效果 `c\'` 縮小但**依然達顯著（p < .05）**，代表除透過 M 外仍有直飛路線，稱為**「部分中介（互補中介 Complementary）」**！'
          },
          {
            term: '為什麼拔靴法 (Bootstrapping) 完勝傳統 Sobel Z 檢定？',
            desc: '拔靴法完全不假設 `a × b` 服從常態！它把你手上的 220 份樣本當成小母體，「取後放回」隨機重抽 220 人算一次 `a × b`，讓電腦重複狂抽 **5,000 次**，再把這 5,000 個 `a × b` 由小排到大，切出第 2.5 百分位與第 97.5 百分位作為 **95% 拔靴信賴區間 [LLCI, ULCI]**！既精準又穩健！'
          },
          {
            term: '中介佔比指標：VAF (Variance Accounted For = ab / (c\' + ab))',
            desc: '當 `c\'` 與 `ab` 同方向時，可用 `間接效果 ÷ 總效果` 計算中介效果佔總效果的比例（Hair 等人曾建議 VAF > 80% 可視為完全中介、20%～80% 為部分中介），作為輔助量化描述。'
          }
        ],
        professorTip:
          '口試保命雙全策略：有些資深教授還是習慣看 Baron & Kenny 的三條階層迴歸表（看 β 從 `c` 降到 `c\'`），而年輕留美教授則只認 Hayes PROCESS 或 AMOS 的 Bootstrap 95% CI！怎麼辦？**兩個一起放（如下一節 12-2 範本）！** 上半部放階層迴歸看 `c` 降為 `c\'`，下半部緊接著附上 5,000 次拔靴法間接效果 `95% CI [LLCI, ULCI]` 不含 0！不管口委是哪一派，看到這張雙劍合璧表直接無話可說！'
      },
      conditions: {
        whenToUse: [
          '研究假設探討「自變數 X 透過引發中介變數 M，進而影響依變數 Y」之因果傳遞機制（如 H3：學習滿意度在系統品質與持續使用意願間具中介效果）。'
        ],
        variableTypes: [
          {
            scale: '自變數 (X)：連續變數（或 0/1 二分實驗組別）',
            role: '啟動因果鏈之起始變項',
            examples: '系統品質 SQ_mean'
          },
          {
            scale: '中介變數 (M) 與 依變數 (Y)：連續尺度變數',
            role: 'M 必須邏輯上可被 X 改變，且能進一步影響 Y',
            examples: '中介 M：學習滿意度 LS_mean ➔ 依變數 Y：持續使用意願 CI_mean'
          }
        ],
        assumptions: [
          '理論因果順序合理性：橫斷面問卷必須有明確理論（如「認知 → 情感態度 → 行為意圖」）支撐 X → M → Y 的順序，不可將穩定人口特質（如性別、年齡）誤設為中介變數。',
          '各結構迴歸式滿足線性、無嚴重共線性（VIF < 5）與殘差獨立性；拔靴重抽樣次數學術標準建議設為 **5,000 次**（並固定隨機種子 Seed 以利結果完全重現！）。'
        ]
      },
      softwareSteps: {
        software: 'SPSS & AMOS',
        menuPath: '決策路線：觀察變數用「SPSS 階層迴歸 ＋ Hayes PROCESS Model 4（12-2 節）」 ／ 潛在構面用「AMOS Bootstrap 5,000 次（12-3 節）」',
        steps: [
          {
            step: 1,
            title: '確認研究架構屬於單一中介、平行多重中介或序列中介',
            detail: '若僅 1 個中介（X → M → Y）或多個並列中介（X → M₁, M₂ → Y），對應 PROCESS **Model 4**；若為一串接力中介（X → M₁ → M₂ → Y），則對應 PROCESS **Model 6**（或直接用 AMOS 路徑模型）。',
            checkItems: ['單一／平行中介：PROCESS Model 4', '序列接力中介：PROCESS Model 6']
          },
          {
            step: 2,
            title: '先驗算四條核心路徑方向（a, b, c, c\'）',
            detail: '確認路徑 `a (X→M)` 與路徑 `b (M→Y|X)` 方向皆符合理論預期，且加入 M 後直接路徑 `c\'` 較總效果 `c` 明顯縮減。',
            checkItems: ['檢視恆等式：總效果 c ＝ 直接效果 c\' ＋ 間接效果 (a × b)']
          },
          {
            step: 3,
            title: '以 5,000 次拔靴法 95% 信賴區間是否「跨過 0」作最終裁決',
            detail: '檢查間接效果之 95% CI `[下界, 上界]`：兩數字同為正（如 `[.15, .34]`）或同為負（如 `[-.30, -.11]`）即**不含 0（中介顯著成立！）**；若一負一正跨過 0（如 `[-.04, .18]`）則**包含 0（中介不成立）**！',
            checkItems: ['鐵律：信賴區間上下界「同號（不含 0）」＝ 顯著；「異號（跨過 0）」＝ 不顯著！']
          }
        ]
      },
      reportAndApa: {
        reportTitle: '表 12-1：中介效果類型判定邏輯決策總表（整合 Zhao et al., 2010 與 Baron & Kenny, 1986）',
        reportCaption: '寫論文第四章判定「完全中介」或「部分中介」時直接對照此表，邏輯嚴密零漏洞',
        tableHeaders: ['間接效果 a × b (Bootstrap 95% CI)', '直接效果 c\' (控制 M 後 X→Y)', 'c\' 與 a×b 正負號方向', '現代學術分類 (Zhao et al.)', '傳統碩論通用稱呼'],
        tableRows: [
          [
            { value: '顯著（95% CI 不含 0）', highlightId: 1, badge: '重點 1' },
            { value: '不顯著（p > .05，CI 含 0）', highlightId: 2, badge: '重點 2' },
            '—',
            '僅有間接效果 (Indirect-only)',
            '完全中介 (Full Mediation)'
          ],
          [
            '顯著（95% CI 不含 0）',
            '顯著（p < .05，且 |c\'| < |c|）',
            '同號（同為正或同為負）',
            '互補性中介 (Complementary)',
            '部分中介 (Partial Mediation)'
          ],
          [
            '顯著（95% CI 不含 0）',
            '顯著（p < .05）',
            { value: '異號（一正一負互相抵銷！）', highlightId: 3, badge: '重點 3' },
            '競爭性中介 (Competitive)',
            '遮掩效果／抑制中介 (Suppression)'
          ],
          [
            '不顯著（95% CI 包含 0）',
            '顯著（p < .05）',
            '—',
            '僅有直接效果 (Direct-only)',
            '無中介效果（僅直接影響）'
          ],
          [
            '不顯著（95% CI 包含 0）',
            '不顯著（p > .05）',
            '—',
            '無效果 (No-effect)',
            '無直接亦無中介效果'
          ]
        ],
        keyHighlights: [
          {
            id: 1,
            label: '中介成立唯一生死門：間接效果 95% CI 不含 0',
            value: 'BootLLCI 與 BootULCI 同號（不含 0）',
            rule: '不管完全還是部分中介，第一前提都是「拔靴法 a × b 的 95% 信賴區間不包含 0」！只要包含 0，後面就不用談中介了。'
          },
          {
            id: 2,
            label: '區分「完全中介」與「部分中介」看直接效果 c\'',
            value: 'c\' 不顯著 ＝ 完全中介；c\' 仍顯著 ＝ 部分中介',
            rule: '在真實社會科學中，一個行為往往有多重原因，因此跑出「部分中介」其實最常見且最合乎常理，千萬別以為沒跑到完全中介就是失敗，兩者都代表你的中介假設獲得支持！'
          },
          {
            id: 3,
            label: '破解總效果 c 不顯著卻有中介的「競爭性中介」',
            value: 'c\' 與 a×b 一正一負抵銷使總效果 c ≈ 0',
            rule: '例如加班時數 (X) 直接導致疲勞降低績效 (c\' < 0)，但加班也增加熟練度提升績效 (ab > 0)，一正一負抵銷讓表面總效果 c = 0，唯有現代拔靴法能精準拆出這條隱藏中介！'
          }
        ],
        apaTemplate: {
          context: '【第三章 資料分析方法之中介效果檢驗策略說明範本（APA 第七版）】',
          templateText:
            '在中介效果檢驗方面，本研究結合 Baron 與 Kenny (1986) 之階層迴歸分析架構與 Preacher 與 Hayes (2008) 所倡議之拔靴重抽樣法（Bootstrapping）進行雙重驗證。考量間接效果乘積項（a × b）之抽樣分配常呈偏態而非對稱常態，傳統 Sobel Z 檢定之統計檢定力較為不足，故本研究進一步透過 Hayes (2022) 之 PROCESS 巨集（Model 4）執行 5,000 次拔靴重抽樣，求取間接效果之 95% 偏誤校正（或百分位）拔靴信賴區間（Bootstrap Confidence Interval）。若間接效果之 95% 信賴區間不包含 0，則判定中介效果達統計顯著；並再依據控制中介變項後自變數對依變數之直接效果（c\'）是否仍達顯著水準，區辨屬於「部分中介」（c\' 仍達顯著）或「完全中介」（c\' 未達顯著）（Zhao et al., 2010）。',
          symbolGuide: [
            { symbol: 'Hayes (2022) / Preacher & Hayes (2008)', rule: '寫中介與干擾分析只要在第三章搬出 Preacher & Hayes (2008)、Zhao et al. (2010) 與 Hayes (2022) Introduction to mediation, moderation, and conditional process analysis，你的方法學文獻權威度直接拉滿！' }
          ]
        }
      },
      quiz: [
        {
          id: 'q12-1-1',
          question: '使用 5,000 次拔靴法（Bootstrapping）檢驗「系統品質 → 學習滿意度 → 持續使用意願」的中介效果時，報表顯示間接效果估計值為 `0.26`，其 95% 拔靴信賴區間下界 `BootLLCI = 0.15`、上界 `BootULCI = 0.39`；同時直接效果 `c\' = 0.21, p = .008`（95% CI [0.06, 0.36]）。請問此結果應判定為何？',
          options: [
            '中介效果不成立，因為 BootLLCI = 0.15 大於 .05（把信賴區間下界誤當成 p 值！）',
            '中介效果顯著成立，且屬於『部分中介（互補性中介）』！因為間接效果 95% CI [0.15, 0.39] 上下界皆為正數（不包含 0），且控制中介變數後直接效果 c\' 依然顯著（p = .008 < .05）！',
            '屬於完全中介，因為 0.26 > 0.21',
            '代表發生了多元共線性錯誤'
          ],
          answerIndex: 1,
          explanation: '超多初學者第一次看 PROCESS 報表時，會把 `BootLLCI = 0.15` 誤看成 `p = .15 > .05` 以為不顯著！千萬記住：`LLCI` 與 `ULCI` 是**信賴區間的下界與上界**，不是 p 值！只要 `[0.15, 0.39]` 沒有跨過 0，就代表 `p < .05` 中介顯著成立！'
        },
        {
          id: 'q12-1-2',
          question: '下列哪一組拔靴法 95% 信賴區間（`[BootLLCI, BootULCI]`）代表間接效果**「未達統計顯著（中介不成立）」**？',
          options: [
            '[0.082, 0.294]',
            '[-0.385, -0.112]',
            '[-0.045, 0.218]',
            '[0.008, 0.145]'
          ],
          answerIndex: 2,
          explanation: '`[-0.045, 0.218]` 下界為負、上界為正，中間包含了 `0`（代表母體真實間接效果有可能是 0），故未達統計顯著！注意選項 B `[-0.385, -0.112]` 兩端皆為負號（整段小於 0，不含 0），代表**顯著的負向間接效果**，也是顯著成立喔！'
        }
      ]
    },
    {
      id: '12-2',
      code: '12-2',
      title: '中介變數之實例—SPSS',
      status: 'ready',
      concept: {
        analogyTitle: '生活化比喻：三局定勝負的階層迴歸（看主角影響力被中介吸走多少）＋ PROCESS 一鍵拔靴開獎！',
        analogyText:
          '在 SPSS 裡實作中介分析（以 `系統品質 SQ ➔ 學習滿意度 LS ➔ 持續使用意願 CI` 為例），我們把傳統三步迴歸跟現代 PROCESS Model 4 串成一套行雲流水的標準動作！\n先看三步迴歸怎麼把故事說清楚：\n• **模型一（先證明 X 推得動 M）**：拿 `SQ` 預測中介 `LS`，跑出 `β = .584***`（路徑 `a` 過關！）；\n• **模型二（看還沒放中介前，X 對 Y 的總威力）**：拿 `SQ` 單獨預測 `CI`，跑出總效果 `β = .496***`（路徑 `c` 很大！）；\n• **模型三（把 X 跟 M 同時放進去預測 Y，見證奇蹟的時刻！）**：當 `LS` 一站進場（`β = .533***`，路徑 `b` 超強！），原本威風凜凜的 `SQ` 直接效果瞬間從 `.496***` 被吸走一大半，縮水掉到只剩 **`β = .185**`（路徑 `c\'`）**！\n消失的那 `.496 - .185 = .311` 去哪了？算一下 `a × b = .584 × .533 = .311`——分毫不差全部透過「學習滿意度」轉傳過去了！最後再用 **PROCESS Model 4** 跑 5,000 次拔靴法確認這 `.311` 的 95% 信賴區間不含 0，完美收工！',
        coreExplanation:
          '很多同學問：「教授，我的 SPSS 選單『分析 > 迴歸』裡面怎麼沒有看到 `PROCESS`？」因為 PROCESS 是俄亥俄州立大學量化大神 Andrew F. Hayes 教授免費開放給全世界學術界使用的官方外掛（目前最新版為 PROCESS v4.x，官網 `processmacro.org` 免費下載 zip 檔）！安裝只要 10 秒鐘：在 SPSS 點選 **`擴充功能(Extensions) > 公用程式 > 安裝自訂對話框`**（舊版在 `公用程式 > 自訂對話框 > 安裝`），選取下載解壓縮裡的 `process.spd` 檔案，你的「分析 > 迴歸」選單裡就會永久長出一顆 **`PROCESS v4.x by Andrew F. Hayes`** 的神級按鈕，一鍵幫你跑完上述所有迴歸加上 5,000 次拔靴信賴區間！',
        keyTerms: [
          {
            term: '非標準化間接效果 (Effect) vs. 完全標準化間接效果 (Completely Standardized Indirect Effect)',
            desc: 'PROCESS 預設先印出非標準化間接效果 `Effect = a_B × b_B` 與其 `[BootLLCI, BootULCI]`；如果你在 Options 勾選了 **`Standardized effects`**，報表最下方還會多印一塊 `Completely standardized indirect effect(s) of X on Y`，這就是無單位的標準化 `β_a × β_b`（例如 `.311`）與其標準化 95% 拔靴區間，跟手算標準化迴歸完全對齊！'
          },
          {
            term: '設定固定隨機種子 (Random Seed，例如設為 2026) 的重要性',
            desc: '因為拔靴法是隨機重抽 5,000 次，若沒固定種子，今天跑出 CI `[.221, .405]`、明天重跑可能微跳成 `[.223, .404]`；在 PROCESS 勾選設定固定 Seed（如 `12345` 或 `2026`），每次重跑小數點每一位都 100% 固定不變，最具可重製性！'
          },
          {
            term: '如何在 PROCESS 同時放入「控制變數（Covariates）」？',
            desc: 'PROCESS 對話框中間有一個 **`Covariate(s)`** 欄位！把性別與年級虛擬變數（`D_female`, `D_grade2`, `D_grade3`）全部丟進 `Covariate(s)`，PROCESS 就會在預測 M 與預測 Y 的每一條迴歸式裡自動幫你全程控制住背景變數！'
          }
        ],
        professorTip:
          '看 PROCESS Model 4 報表的三秒鐘導航地圖（別被長長的純文字報表嚇到！）：\n1. 第一段 `OUTCOME VARIABLE: LS_mean` 👉 就是模型一（抄 X 對 M 的係數 `a`、p 值與 R²）；\n2. 第二段 `OUTCOME VARIABLE: CI_mean`（含 X 與 M）👉 就是模型三（抄 M 對 Y 的 `b`、X 對 Y 的直接效果 `c\'`）；\n3. 第三段 `TOTAL EFFECT MODEL`（需勾選 Show total effect model）👉 就是模型二（抄總效果 `c`）；\n4. 最底下壓軸 **`Total, direct, and indirect effects of X on Y`** 👉 直接抄 `Indirect effect(s)` 那一列的 **`Effect`、`BootSE`、`BootLLCI`、`BootULCI`**！四段看完，整張論文表就填滿了！'
      },
      conditions: {
        whenToUse: [
          '使用 SPSS 對構面平均分數（觀察變數）檢驗單一中介或平行多重中介假設，產出第四章正式中介檢定表時。'
        ],
        variableTypes: [
          {
            scale: 'Y 變數：CI_mean｜X 變數：SQ_mean｜M 中介變數：LS_mean',
            role: '投入 PROCESS Model 4（或三步驟線性迴歸）',
            examples: '可同時於 Covariates 欄位納入背景控制變數'
          }
        ],
        assumptions: [
          '若在同一篇論文檢驗多條不同自變數的中介假設（如 H3a：LS 中介 SQ→CI；H3b：LS 中介 TI→CI），注意若分開單獨跑兩次 Model 4 與同時把另一個 X 放進 Covariates 共同控制跑出來的係數會略有不同（控制共同自變數能獲得更純淨的獨立中介效果，與徑路分析／SEM 一致！）。'
        ]
      },
      softwareSteps: {
        software: 'SPSS',
        menuPath: '分析(A) > 迴歸(R) > PROCESS v4.x by Andrew F. Hayes...（或傳統三步驟：分析 > 迴歸 > 線性）',
        steps: [
          {
            step: 1,
            title: '於 PROCESS 對話框選入 Y、X、Mediator(s) M 並指定 `Model number = 4`',
            detail: '開啟 PROCESS，將 `CI_mean` 移入 `Y variable`、`SQ_mean` 移入 `X variable`、`LS_mean` 移入 `Mediator(s) M`（若有控制變數則移入 `Covariate(s)`）；將 **`Model number` 改為 `4`**，確認 `Confidence intervals` 為 `95`、`Number of bootstrap samples` 設為 **`5000`**！',
            checkItems: ['Model number：4（中介模型）', 'Bootstrap samples：5000', 'Confidence intervals：95']
          },
          {
            step: 2,
            title: '點開「Options...」勾選總效果模型與標準化係數！',
            detail: '這步沒勾會少看一半數據！點開右方 `Options`，勾選 **① `Show total effect model (only models 4, 6...)`（才會印出總效果 c！）**、**② `Standardized effects (mediation-only models)`（才會印出標準化 β 與標準化間接效果！）**，以及小數位數可設 `3` 位，按 Continue 與 OK（等約 3～5 秒抽樣 5,000 次完成）。',
            checkItems: ['必勾 1：Show total effect model', '必勾 2：Standardized effects']
          },
          {
            step: 3,
            title: '整理「三步驟迴歸 ＋ 拔靴信賴區間」雙合一論文三線表',
            detail: '將報表上方的 Model 1 (X→M)、Model 2 (X→Y 總效果)、Model 3 (X, M→Y) 排在表格上半部，將報表最底下的「總效果、直接效果、間接效果與 95% Bootstrap CI」排在表格下半部（如下表 12-2），完美呈現所有證據！',
            checkItems: ['確認 BootLLCI 與 BootULCI 之間不含 0']
          }
        ]
      },
      reportAndApa: {
        reportTitle: '表 12-2：「學習滿意度」在「系統品質」與「持續使用意願」間之中介效果分析表（SPSS PROCESS Model 4, N = 220）',
        reportCaption: '上半部呈現三步驟階層迴歸標準化係數 β（與 t 值），下半部呈現 5,000 次拔靴法（Bootstrapping）95% 信賴區間檢定結果',
        tableHeaders: ['預測變數／效果拆解項目', '模型一：學習滿意度 (M) β (t)', '模型二：持續意願 (Y 總效果) β (t)', '模型三：持續意願 (Y 全模型) β (t)', '拔靴法 95% CI [BootLLCI, BootULCI]'],
        tableRows: [
          ['自變數：系統品質 (SQ)', { value: '.584*** (10.62)', highlightId: 1, badge: '重點 1' }, '.496*** (8.43)', { value: '.185** (2.88)', highlightId: 2, badge: '重點 2' }, '—'],
          ['中介變數：學習滿意度 (LS)', '—', '—', '.533*** (8.30)', '—'],
          ['模型解釋力 R²（F 值）', '.341 (112.78***)', '.246 (71.06***)', '.433 (82.89***)', 'ΔR² = .187***'],
          ['【效果分解】總效果 c (SQ ➔ CI)', '非標準化 = 0.558', '標準化 = .496***', 'SE = 0.066', '[0.428, 0.688]（不含 0）'],
          ['【效果分解】直接效果 c\' (控制 LS)', '非標準化 = 0.208', '標準化 = .185**', 'SE = 0.072', '[0.066, 0.350]（不含 0，仍顯著）'],
          [
            '【效果分解】間接效果 a×b (經由 LS)',
            '非標準化 = 0.350',
            '標準化 = .311',
            'BootSE = 0.048',
            { value: '標準化 [.221, .408] / 非標準 [.259, .448]（不含 0！）', highlightId: 3, badge: '重點 3' }
          ]
        ],
        keyHighlights: [
          {
            id: 1,
            label: '路徑 a 與路徑 b 均達 p < .001 顯著正向',
            value: 'a (SQ➔LS) = .584***；b (LS➔CI) = .533***',
            rule: '模型一證實系統品質顯著正向提升學習滿意度（.584）；模型三證實控制系統品質後，學習滿意度對持續意願具強烈正向影響（.533）。'
          },
          {
            id: 2,
            label: '直接效果由 .496*** 大幅縮減為 .185**（部分中介特徵）',
            value: '總效果 c = .496*** ➔ 直接效果 c\' = .185**',
            rule: '納入學習滿意度後，系統品質的直接影響係數由 .496 大幅下降至 .185（仍達 p = .004 顯著），顯示存在部分中介效果。'
          },
          {
            id: 3,
            label: '5,000 次拔靴法 95% 信賴區間不含 0（中介鐵證！）',
            value: '標準化間接效果 = .311, 95% Boot CI [.221, .408]',
            rule: '間接效果（.584 × .533 = .311）之 95% 拔靴信賴區間 [.221, .408] 上下界均為正值（不包含 0），中介佔比 VAF = .311 / .496 = 62.7%，超過六成影響力係透過學習滿意度傳遞！'
          }
        ],
        apaTemplate: {
          context: '【第四章 SPSS 階層迴歸結合 PROCESS 拔靴法中介檢定結果撰寫範本（APA 第七版）】',
          templateText:
            '為檢驗研究假設 H3（「學習滿意度」在「系統品質」與「持續使用意願」間具有中介效果），本研究採用階層迴歸分析搭配 Hayes (2022) PROCESS 巨集（Model 4）之 5,000 次拔靴重抽樣法進行檢定，結果如表 12-2 所示。首先，模型一顯示「系統品質」對中介變項「學習滿意度」具有顯著正向影響（路徑 a：β = .584, t = 10.62, p < .001, R² = .341）；模型二顯示在未納入中介變項前，「系統品質」對「持續使用意願」具有顯著正向總效果（路徑 c：β = .496, t = 8.43, p < .001, R² = .246）；模型三將「系統品質」與「學習滿意度」同時投入預測「持續使用意願」（R² 提升至 .433），結果顯示「學習滿意度」對持續使用意願具顯著正向影響（路徑 b：β = .533, t = 8.30, p < .001），而「系統品質」對持續使用意願之直接效果則由 .496 大幅下降至 .185，惟仍達統計顯著水準（路徑 c\'：β = .185, t = 2.88, p = .004）。進一步檢視 5,000 次拔靴法檢定結果，系統品質透過學習滿意度影響持續使用意願之標準化間接效果為 .311（非標準化間接效果 = 0.350, BootSE = 0.048），其 95% 拔靴信賴區間為 [.221, .408]（非標準化 95% CI [0.259, 0.448]），信賴區間不包含 0，證實間接效果達統計顯著（中介效果佔總效果比例達 62.7%）。綜上，「學習滿意度」在「系統品質」與「持續使用意願」間具有顯著之「部分中介效果（Partial Mediation）」，研究假設 H3 獲得實證支持。',
          symbolGuide: [
            { symbol: 'BootSE 與 Boot CI', rule: '拔靴法產出的標準誤與信賴區間通常寫為 `BootSE` 與 `95% Bootstrap CI [.221, .408]`，注意拔靴法直接看信賴區間是否含 0，**PROCESS 間接效果列不會印出 t 值與 p 值（千萬別自己拿 Effect 除以 BootSE 去算 t 值，那又退回常態假設了！）**！' }
          ]
        }
      },
      quiz: [
        {
          id: 'q12-2-1',
          question: '為什麼在 Hayes PROCESS Model 4 的最後一張「間接效果（Indirect effect of X on Y）」表格裡，只有印出 `Effect`、`BootSE`、`BootLLCI`、`BootULCI` 四個欄位，卻**故意不印出 t 值與 p 值**？',
          options: [
            '因為免費版把 p 值鎖起來了，要付費才有',
            '因為間接效果乘積（a × b）的抽樣分配並非對稱常態分配，若用 Effect / BootSE 算 t 值與常態 p 值反而違反拔靴法無母數不對稱區間的核心精神！直接以『95% 拔靴信賴區間 [BootLLCI, BootULCI] 不包含 0』即等同於雙尾 α = .05 顯著檢定！',
            '因為 SPSS 記憶體不足',
            '因為間接效果永遠不顯著'
          ],
          answerIndex: 1,
          explanation: 'Hayes 教授在書中特別強調：不印間接效果的 t 與 p 是為了防止研究者誤退回常態對稱假設！只要 `[BootLLCI, BootULCI]` 不包含 0，就已經正式通過 α = .05 雙尾顯著檢定！'
        },
        {
          id: 'q12-2-2',
          question: '如果在表 12-2 的模型三中，加入中介變數「學習滿意度（β = .58***）」後，原本顯著的「系統品質」直接效果掉到了 `β = .05, t = 0.78, p = .436`（直接效果之 95% CI [-0.08, 0.19] 包含 0），而拔靴間接效果 95% CI 為 `[.28, .46]`（不含 0）。請問論文應宣告為何種中介？',
          options: [
            '中介失敗，因為直接效果變不顯著了',
            '宣告為『完全中介（Full Mediation，或 Zhao 等人稱之僅有間接效果 Indirect-only）』！因為間接效果顯著不含 0，且控制中介後原自變數的直接效果已降至不顯著！',
            '宣告為部分中介',
            '宣告為干擾效果'
          ],
          answerIndex: 1,
          explanation: '間接效果顯著（CI 不含 0）＋ 直接效果 c\' 不顯著（CI 含 0），正是教科書最標準的「完全中介（Full Mediation）」！'
        }
      ]
    },
    {
      id: '12-3',
      code: '12-3',
      title: '中介變數之實例—AMOS',
      status: 'ready',
      concept: {
        analogyTitle: '生活化比喻：AMOS 拔靴法就像「戴上濾除雜訊耳機聽因果傳遞」，但小心別在它三層樓深的報表迷宮裡迷路！',
        analogyText:
          '如果你的整篇論文是用 AMOS 跑結構方程模式（SEM，把每個構面畫成潛在變數大橢圓＋4 道題項方框），那檢驗中介效果就千萬不要再退回 SPSS 用構面平均分跑迴歸，而是直接在 AMOS 裡用**『潛在變數拔靴法（Latent Variable Bootstrapping）』**一氣呵成！為什麼 AMOS 算中介比 SPSS 迴歸更強大？還記得第 3-3 節講過的「測量誤差衰減效應」嗎？SPSS 迴歸把題項直接平均，預設量表 100% 沒誤差，會低估真實的中介間接效果；而 AMOS 已經把每題的測量誤差 `e1~e16` 剝離乾淨了，算出來的是**無偏誤的真實潛在間接效果**！唯一讓無數研究生抓狂的是：**AMOS 的 Bootstrap 報表藏得像迷宮一樣深**——按錯一個樹狀節點就完全看不到信賴區間跟 p 值！',
        coreExplanation:
          '請把這條 **『AMOS 拔靴中介尋寶黃金路徑』** 直接存進我的最愛！跑完估計後打開 `View Text` 文字報表視窗：\n1. 左上角第一個樹狀目錄展開 **`Estimates` ➔ `Matrices` ➔ 點一下 `Standardized Indirect Effects`（標準化間接效果）**！（這時右邊畫面只會印出一個點估計值矩陣，還沒看到信賴區間對不對？別急，重頭戲在左下角！）\n2. 視線往下移到 **左下角第二個小視窗（Bootstrap Distributions / Confidence 切換框）**，依序點選：\n   • 點 **`Bias-corrected percentile method`（偏誤校正百分位法）：**\n     ▸ 點 `Lower Bounds (BC)` 👉 抄出 95% 信賴區間**下界**！\n     ▸ 點 `Upper Bounds (BC)` 👉 抄出 95% 信賴區間**上界**！\n     ▸ 點 `Two Tailed Significance (BC)` 👉 AMOS 甚至直接幫你印出拔靴雙尾 **精確 p 值**！\n   • 再點下面的 **`Percentile method`（百分位法）** 同樣抄出 Lower / Upper / p 值並列對照！\n在頂尖期刊（如台灣管理學刊、組織與管理、國際 SSCI）中，同時並列 **Bias-corrected 95% CI** 與 **Percentile 95% CI** 兩組拔靴區間都不含 0（雙保險，Cheung & Lau, 2008），是公認最頂級的 SEM 中介標準寫法！',
        keyTerms: [
          {
            term: '偏誤校正拔靴法 (Bias-Corrected, BC) vs. 百分位拔靴法 (Percentile, PC)',
            desc: 'BC 法修正了拔靴抽樣分配中位數偏離樣本點估計值的偏誤，檢定力最高；PC 法則最穩健不易過度膨脹型一錯誤。在 AMOS 同時勾選這兩個核取方塊並雙重報告，兩組 95% CI 皆不含 0 即無懈可擊！'
          },
          {
            term: 'AMOS 跑 Bootstrap 的兩大生死前提（漏一個就按不動！）',
            desc: '① **資料檔絕對不可有任何 1 格遺漏值（Zero Missing Data）**！只要 `.sav` 裡有半格空白，AMOS 會直接跳紅字拒絕執行 Bootstrap！② `Analysis Properties > Output` 必須先勾選 **`Indirect, direct & total effects`**，否則 `Matrices` 資料夾根本不會出現！'
          },
          {
            term: '進階提醒：如果模型裡有「2 個以上並列中介變數（M₁ 與 M₂）」怎麼辦？',
            desc: '【教授關鍵直說】注意 AMOS 內建的 `Matrices > Standardized Indirect Effects` 印出的是「X 透過**所有中介加起來**的總間接效果（`a₁b₁ + a₂b₂`）」！如果你的假設要分別檢定「經由 M₁ 的特定間接效果 `a₁b₁`」與「經由 M₂ 的特定間接效果 `a₂b₂`」，在 AMOS 裡必須先幫路徑參數命名（如 `a1, b1, a2, b2`），再點底下的狀態列開啟 **`User-defined estimands`** 寫兩行公式 `ind1 = a1 * b1`、`ind2 = a2 * b2`！（或搭配雙模型拆檢）。知道這個細節能讓你避開 90% AMOS 多重中介論文寫錯的巨坑！'
          }
        ],
        professorTip:
          '同樣記得在 AMOS 固定拔靴隨機種子：在 `View > Analysis Properties > Bootstrap` 分頁最底下，勾選或確認 **`Bootstrap ML`**，並可在旁邊的 `Seed`（或 `Tools > Macro / Options`）確認抽樣次數設為 **`5000`**（預設只有 200 次太少，論文會被退回要求重跑 2,000 或 5,000 次！請一次到位直接填 `5000`！）。'
      },
      conditions: {
        whenToUse: [
          '研究模型採用 AMOS 結構方程模式（潛在構面 SEM）或 AMOS 觀察變數徑路圖，正式檢定中介假設之間接效果、直接效果與總效果顯著性時。'
        ],
        variableTypes: [
          {
            scale: '外生潛在構面 (ξ) ➔ 中介潛在構面 (η₁) ➔ 內生結果潛在構面 (η₂)',
            role: '對應本站模擬資料集二（N = 300 零遺漏乾淨檔）',
            examples: '組織支持 (OS) ➔ 心理資本 (PC) ➔ 工作投入 (WE)'
          }
        ],
        assumptions: [
          '完整零遺漏資料集（N ≥ 200），且第一階段 CFA 測量模式（第 07 章）與整體結構配適度皆已通過門檻。'
        ]
      },
      softwareSteps: {
        software: 'AMOS',
        menuPath: 'AMOS：View > Analysis Properties > Output (勾 Indirect) & Bootstrap (勾 Perform bootstrap 5000, BC 95, PC 95)',
        steps: [
          {
            step: 1,
            title: '在「Output」分頁勾選直接、間接與總效果',
            detail: '開啟 AMOS 結構模型圖，點選 `View > Analysis Properties > Output`，確認已勾選 **`Standardized estimates`** 與 **`Indirect, direct & total effects`**。',
            checkItems: ['必勾：Standardized estimates', '必勾：Indirect, direct & total effects']
          },
          {
            step: 2,
            title: '切換至「Bootstrap」分頁設定 5,000 次雙信賴區間',
            detail: '點選右方 `Bootstrap` 分頁：① 勾選 **`Perform bootstrap`** 並輸入 **`5000`**；② 勾選 **`Percentile confidence intervals`** 輸入 **`95`**；③ 勾選 **`Bias-corrected confidence intervals`** 輸入 **`95`**；④ 勾選下方的 **`Bootstrap ML`**，關閉設定窗並按下 `Calculate Estimates`！',
            checkItems: ['Perform bootstrap：5000', 'Percentile CI：95', 'Bias-corrected CI：95', '勾選：Bootstrap ML']
          },
          {
            step: 3,
            title: '於 `View Text` 左上選 `Matrices` ＋ 左下切 `Bias-corrected` 抄齊全套數據',
            detail: '打開報表展開 `Estimates > Matrices`，分別點選 `Standardized Total Effects`、`Standardized Direct Effects` 與 `Standardized Indirect Effects`，每點一個就在左下角切換 `Lower Bounds`、`Upper Bounds` 與 `Two Tailed Significance` 抄下 95% CI 上下界與 p 值！',
            checkItems: ['注意矩陣方向：AMOS 矩陣『直欄（Column）是原因 X、橫列（Row）是結果 Y』，千萬別看反行列！']
          }
        ]
      },
      reportAndApa: {
        reportTitle: '表 12-3：AMOS 潛在構面拔靴法（5,000 次重抽樣）中介效果檢定彙整表（N = 300）',
        reportCaption: '雙重呈現偏誤校正法（Bias-Corrected 95% CI）與百分位法（Percentile 95% CI），符合國際 SSCI 頂刊規範',
        tableHeaders: ['因果路徑與效果分解（組織支持 OS ➔ 心理資本 PC ➔ 工作投入 WE）', '標準化點估計值', '拔靴標準誤 (BootSE)', '偏誤校正 Bias-Corrected 95% CI', '百分位法 Percentile 95% CI', '拔靴雙尾 p 值 (BC)'],
        tableRows: [
          ['總效果 c（OS ➔ WE）', '.634***', '.046', '[.538, .718]', '[.540, .720]', '< .001'],
          [
            '直接效果 c\'（控制 PC 後 OS ➔ WE）',
            { value: '.368***', highlightId: 2, badge: '重點 2' },
            '.058',
            '[.251, .479]',
            '[.253, .481]',
            '< .001'
          ],
          [
            '間接效果 a×b（OS ➔ PC ➔ WE）',
            { value: '.266***', highlightId: 1, badge: '重點 1' },
            '.041',
            { value: '[.192, .354]（不含 0）', highlightId: 3, badge: '重點 3' },
            { value: '[.189, .350]（不含 0）', highlightId: 3, badge: '重點 3' },
            '< .001'
          ]
        ],
        keyHighlights: [
          {
            id: 1,
            label: '潛在構面標準化間接效果 (.266***)',
            value: 'a (.542) × b (.491) = .266 (p < .001)',
            rule: '扣除測量誤差後，組織支持透過心理資本對工作投入產生高達 .266 之標準化間接效果（佔總效果 .634 之 42.0%）。'
          },
          {
            id: 2,
            label: '直接效果仍達顯著 (.368***, CI 不含 0) → 部分中介',
            value: '直接效果 c\' = .368, BC 95% CI [.251, .479]',
            rule: '直接效果之 95% 拔靴信賴區間亦不包含 0（p < .001），確認組織支持除透過心理資本中介外，亦保有直接促進工作投入之效果（互補性部分中介）。'
          },
          {
            id: 3,
            label: 'BC 與 Percentile 雙 95% 信賴區間一致不含 0！',
            value: 'BC [.192, .354] ＆ PC [.189, .350]',
            rule: '依據 Cheung 與 Lau (2008) 針對 SEM 中介檢定之權威建議，同時呈現偏誤校正法與百分位法之 95% CI 均不包含 0，證據力無懈可擊！'
          }
        ],
        apaTemplate: {
          context: '【第四章 AMOS 結構方程模式拔靴法中介檢定結果撰寫範本（APA 第七版）】',
          templateText:
            '為檢驗潛在構面「心理資本」在「組織支持」與「工作投入」間之中介效果，本研究於 AMOS 24.0 結構模式中採用最大概似拔靴法（Bootstrap Maximum Likelihood），設定重複抽樣 5,000 次，同時計算 95% 偏誤校正信賴區間（Bias-Corrected 95% CI）與 95% 百分位信賴區間（Percentile 95% CI）進行驗證（Cheung & Lau, 2008），分析結果如表 12-3 所示。首先，組織支持對工作投入之標準化總效果為 .634（BC 95% CI [.538, .718], p < .001），總效果達統計顯著。其次，組織支持透過心理資本影響工作投入之標準化間接效果為 .266（BootSE = .041），其 95% 偏誤校正信賴區間為 [.192, .354]，95% 百分位信賴區間為 [.189, .350]，兩組信賴區間均不包含 0（p < .001），證實中介間接效果達統計顯著水準。最後，在控制心理資本後，組織支持對工作投入之標準化直接效果為 .368（BC 95% CI [.251, .479], p < .001），直接效果之信賴區間亦不包含 0。綜上所述，「心理資本」在「組織支持」對「工作投入」之影響關係中扮演顯著之部分中介角色（間接效果佔總效果比例為 42.0%）。',
          symbolGuide: [
            { symbol: 'AMOS 矩陣行列防看反', rule: '重要提醒：在 AMOS `Matrices` 表中，**上方橫排標題（Columns）才是自變數（因），左邊直排標題（Rows）才是依變數（果）**！抄表前務必核對箭頭方向有沒有值（逆向那格會印 `.000`），絕對不會抄錯格！' }
          ]
        }
      },
      quiz: [
        {
          id: 'q12-3-1',
          question: '你在 AMOS 勾選了 `Perform bootstrap (5000)` 後按下執行鈕，軟體卻立刻彈出錯誤訊息拒絕執行拔靴法。請問最常見的頭號原因為何？',
          options: [
            '抽樣 5,000 次太多了，AMOS 最多只能設 50 次',
            '連結的 SPSS `.sav` 資料檔中存在「遺漏值（Missing Data）」！AMOS 的拔靴重抽樣功能嚴格要求資料檔必須 100% 完整無任何遺漏值（須先於第 1-5 節完成刪除或插補前處理）！',
            '因為電腦沒有連上網路',
            '因為沒有安裝 PROCESS 外掛'
          ],
          answerIndex: 1,
          explanation: '這是研究生跑 AMOS Bootstrap 最常撞牆的第一關！只要資料檔裡有任何一格空白或使用者遺漏碼，AMOS 就會要求勾選 `Estimate means and intercepts`，而該模式在 AMOS 中完全不支援 Bootstrap！所以進 AMOS 前務必把遺漏值清理乾淨！'
        },
        {
          id: 'q12-3-2',
          question: '如果你的 AMOS 結構模型裡同時有「心理資本（M₁）」與「組織認同（M₂）」兩個並列的平行中介變數（`OS → M₁ → WE` 且 `OS → M₂ → WE`），請問在 AMOS 預設的 `Matrices > Standardized Indirect Effects` 表中讀到的 `OS → WE` 數值代表什麼？',
          options: [
            '只代表經由第一個中介 M₁ 的間接效果',
            '代表經由 M₁ 與 M₂ 兩條路線加總起來的『總間接效果（a₁b₁ + a₂b₂）』！若要分別檢定 M₁ 與 M₂ 各自獨立的特定間接效果，須使用 AMOS 的 `User-defined estimands` 自訂參數乘積估計！',
            '代表兩個中介效果相乘（a₁b₁ × a₂b₂）',
            '代表干擾交乘效果'
          ],
          answerIndex: 1,
          explanation: '內建矩陣只給兩點之間所有間接路徑的「總和」！平行雙中介論文務必使用 `User-defined estimands` 拆開檢定個別路徑，才不會被懂 AMOS 的口試委員抓包！'
        }
      ]
    },
    {
      id: '12-4',
      code: '12-4',
      title: '干擾變數的定義',
      status: 'ready',
      interactiveWidget: 'moderation-slope-sim',
      concept: {
        analogyTitle: '生活化比喻：同樣喝一杯濃縮咖啡（X）提振精神（Y）——對「咖啡因敏感體質者（高 W）」心跳加速超有感，對「每天喝四杯的老手（低 W）」卻像喝開水沒反應！',
        analogyText:
          '如果中介變數回答的是「X『為什麼』會影響 Y？」，那麼 **干擾變數（Moderator / Moderating Variable，在大陸與心理學文獻常譯為『調節變數』）** 回答的就是：**『在什麼情境下、或是對哪一類人而言，X 對 Y 的影響力會變得更強、更弱、甚至反轉？』** 想像「教學互動（X）對學習滿意度（Y）的正向影響」：對於「自主學習傾向高（高 W）」的研究生來說，老師給一點點互動回饋，他的滿意度就暴衝（斜率超陡峭！）；但對於「被動不想學習（低 W）」的學生來說，老師再怎麼熱情互動，他的滿意度也只上升一點點（斜率很平緩）！這個像音響「音量旋鈕」一樣調節 X → Y 關係強弱的變數 W，就是干擾（調節）變數！',
        coreExplanation:
          '在統計方程式裡，怎麼檢驗干擾變數 W 有沒有轉動那個旋鈕？答案非常優雅——就是把 X 跟 W 相乘造出一個 **『交乘項（Interaction Term：X × W）』** 放進迴歸式裡：**`Ŷ = b₀ + b₁X + b₂W + b₃(X × W)`**！\n只要交乘項係數 **`b₃`（或標準化 β₃）達統計顯著（p < .05，且使模型解釋力顯著增加 ΔR² > 0）**，不管 `b₁` 跟 `b₂` 主效果顯不顯著，**干擾效果就正式宣告成立**！\n但這裡有一個新手 99% 會踩爆的地雷：如果你直接拿原始分數（1～5 分）去算 `X × W`，然後把 `X`、`W` 跟 `X × W` 一起丟進迴歸，你會嚇到臉色發白——**三個變數的共線性 VIF 全部飆破 35～50！** 怎麼辦？標準處方籤叫做 **『平均數中心化（Mean Centering）』**：先把每個人的 X 減去全班 X 的平均數（`X_c = X - M_X`），每個人的 W 也減去全班 W 的平均數（`W_c = W - M_W`），讓它們中心歸零變成正負離均差後，**再拿中心化後的 `X_c × W_c` 相乘當交乘項**！奇蹟就會發生：VIF 瞬間從 45 掉回超健康的 `1.05`！',
        keyTerms: [
          {
            term: '強化干擾 (Enhancing) vs. 緩衝／弱化干擾 (Buffering)',
            desc: '看主效果 `X → Y` 與交乘項 `X_c × W_c` 的正負號搭配：① 若主效果為正（+），交乘項也顯著為**正（+）**👉 代表 W 越高，正向影響**越強（正向強化效果）**；② 若主效果為正（+），交乘項顯著為**負（-）**👉 代表 W 越高，正向影響**越微弱（負向弱化／替代效果）**（若 X 是工作壓力負面衝擊，W 讓負面斜率變平緩則稱為**緩衝保護效果 Buffering**）！'
          },
          {
            term: '平均數中心化 (Mean Centering) 的兩大真正好處（Aiken & West, 1991）',
            desc: '① 消除 `X, W` 與交乘項 `X×W` 之間因非零起點造成的「非本質結構性共線性（Non-essential Multicollinearity）」，讓 VIF 恢復正常；② 讓模型中 `X_c` 的係數 `b₁` 擁有清晰意義——代表「當干擾變數 W 處於全體平均水準（W_c = 0）時，X 對 Y 的條件主效果」！（注意：中心化不會改變交乘項本身的 t 值、p 值與 ΔR²，改的是主效果係數與 VIF！）。'
          },
          {
            term: '干擾顯著後必畫的靈魂圖表：簡單斜率圖 (Simple Slope Plot)',
            desc: '只要交乘項顯著，論文第四章**絕對不能只貼一張表就結束**，審查委員 100% 要求看到一張 **『高低分組簡單斜率交互作用圖』**！標準畫法是依據 Aiken 與 West (1991) 準則，取干擾變數 **高分組（平均數 + 1 個標準差，+1 SD）** 與 **低分組（平均數 - 1 個標準差，-1 SD）** 兩條直線：若兩條線**不平行（有明顯夾角或交叉）**，就是干擾效果最直觀的鐵證！（平行線 ＝ 無干擾效果！）。'
          }
        ],
        professorTip:
          '口試委員常設的陷阱題：「同學，如果你的自變數 X 是連續變數，干擾變數 W 是**二分名目變數**（例如性別：0=男, 1=女），怎麼檢驗干擾效果？」\n有兩種完全等價的正統方法：\n• **方法一（SPSS 交乘項法）**：把中心化後的 `X_c` 乘上虛擬變數 `D_female (0/1)` 丟進階層迴歸看交乘項顯不顯著；\n• **方法二（AMOS 多群組比較法，詳見第 13-3 節）**：分成男、女兩個群組比較 `X → Y` 路徑係數的卡方差異（Δχ² > 3.84）！\n但注意：如果干擾變數 W 本身是**「連續五點量表構面（如自主學習傾向）」**，**千萬不要自己隨便用中位數把 W 硬切成高低兩組（Dichotomizing）去跑 t 檢定或雙因子 ANOVA**——人為切組會白白丟掉一半的變異資訊並大幅損失檢定力！連續干擾變數一律保留連續分數跑「中心化交乘項迴歸」，只在最後**畫簡單斜率圖時**才代入 `+1 SD` 與 `-1 SD` 畫兩條代表線！'
      },
      conditions: {
        whenToUse: [
          '研究假設探討「干擾變數 W 會調節（強化或弱化）自變數 X 對依變數 Y 之影響關係」（如 H4：自主學習傾向正向干擾教學互動對學習滿意度之正向影響）。'
        ],
        variableTypes: [
          {
            scale: '自變數 (X) 與 依變數 (Y)：連續尺度構面均分',
            role: '主因果路徑 X ➔ Y',
            examples: '教學互動 TI_mean (X) ➔ 學習滿意度 LS_mean (Y)'
          },
          {
            scale: '干擾／調節變數 (W)：連續構面（或 0/1 虛擬類別變數）',
            role: '與 X 各自中心化後相乘建立交乘項 (X_c × W_c)',
            examples: '自主學習傾向 Auto_mean（或反向調節變數：先備統計焦慮）'
          }
        ],
        assumptions: [
          '階層投入原則：檢驗交乘項 `X_c × W_c` 時，模型中**必須同時保留 `X_c` 與 `W_c` 兩個一階主效果項**（即使 `W_c` 本身對 Y 的主效果不顯著也絕對不能拔掉！否則交乘項會混入主效果而完全失真！）。'
        ]
      },
      softwareSteps: {
        software: 'SPSS',
        menuPath: '干擾前處理三部曲：敘述統計查平均數 ➔ 計算變數做中心化 (X_c, W_c) ➔ 計算變數相乘建立交乘項 (X_c * W_c)',
        steps: [
          {
            step: 1,
            title: '先跑「敘述統計」查出 X 與 W 的精確平均數（至小數點後 4 位）',
            detail: '點選「分析 > 敘述統計 > 敘述統計」，選入 `TI_mean` 與干擾變數 `Auto_mean`，記下精確平均數（例如 `M_TI = 3.8818`、`M_Auto = 3.7545`）。',
            checkItems: ['雙擊報表儲存格可複製更精確小數位數，確保中心化後新平均數剛好等於 0.000！']
          },
          {
            step: 2,
            title: '透過「轉換 > 計算變數」產生兩個中心化變數 `TI_c` 與 `Auto_c`',
            detail: '點選「轉換 > 計算變數」：① 目標變數輸入 `TI_c`，運算式輸入 `TI_mean - 3.8818` 按確定；② 目標變數輸入 `Auto_c`，運算式輸入 `Auto_mean - 3.7545` 按確定。（小秘訣：也可以在敘述統計勾選「將標準化值儲存成變數」直接生出 Z 分數 `ZTI_mean` 與 `ZAuto_mean` 相乘，標準化也是中心化的一種！）。',
            checkItems: ['TI_c = TI_mean - M_TI', 'Auto_c = Auto_mean - M_Auto']
          },
          {
            step: 3,
            title: '相乘建立中心化交乘項 `TI_x_Auto`',
            detail: '再次打開「轉換 > 計算變數」，目標變數輸入 `TI_x_Auto`，運算式輸入 **`TI_c * Auto_c`** 按確定！現在你手上已經備齊乾淨無共線性的 `TI_c`、`Auto_c` 與 `TI_x_Auto`，準備進入 12-5 節跑三階層干擾迴歸！',
            checkItems: ['交乘項必用中心化變數相乘：TI_x_Auto = TI_c * Auto_c']
          }
        ]
      },
      reportAndApa: {
        reportTitle: '表 12-4：未中心化 vs. 平均數中心化對干擾迴歸模型共線性（VIF）與交乘項檢定之實證比較表',
        reportCaption: '鐵證展示：為什麼跑干擾迴歸前一定要先做平均數中心化（Mean Centering）！',
        tableHeaders: ['模型變數設定比較', '自變數 X 之 VIF', '干擾變數 W 之 VIF', '交乘項 (X×W) 之 VIF', '交乘項 t 值 (p 值)', 'ΔR² 解釋力增量'],
        tableRows: [
          [
            '【錯誤示範】原始分數直接相乘 (X, W, X×W)',
            { value: '28.45（嚴重共線！）', highlightId: 1, badge: '重點 1' },
            '24.18（嚴重共線！）',
            { value: '46.92（炸裂 > 10！）', highlightId: 1, badge: '重點 1' },
            '3.18** (.002)',
            '.026**'
          ],
          [
            '【標準正解】平均數中心化後相乘 (X_c, W_c, X_c×W_c)',
            { value: '1.14（極度健康！）', highlightId: 2, badge: '重點 2' },
            '1.16（極度健康！）',
            { value: '1.05（完全消除！）', highlightId: 2, badge: '重點 2' },
            { value: '3.18** (.002)（完全不變）', highlightId: 3, badge: '重點 3' },
            '.026**'
          ]
        ],
        keyHighlights: [
          {
            id: 1,
            label: '未中心化導致 VIF 飆破 46（口試必被質疑！）',
            value: '原始交乘 VIF = 46.92 (>> 10)',
            rule: '原始 1～5 分正數相乘會與 X、W 本身產生極高的結構性相關（r > .95），導致 VIF 飆破 40，主效果係數符號甚至會反轉成負數誤導解讀！'
          },
          {
            id: 2,
            label: '中心化後 VIF 瞬間降至 1.05 ～ 1.16 (< 2)',
            value: '中心化後最大 VIF = 1.16',
            rule: '減去平均數歸零後，一階項與二階交乘項正交化，VIF 降至接近完美的 1.0，主效果恢復清晰穩定的統計意義。'
          },
          {
            id: 3,
            label: '交乘項本身之 t 值、p 值與 ΔR² 恆定不變',
            value: 't = 3.18**, p = .002, ΔR² = .026**',
            rule: '中心化是線性平移轉換，不會假造或改變最高階交乘項的真實顯著性（t = 3.18）與解釋力增量（ΔR² = 2.6%），是完全合法且必要的標準統計前處理！'
          }
        ],
        apaTemplate: {
          context: '【第三章 資料分析方法之干擾（調節）效果檢驗與中心化說明範本（APA 第七版）】',
          templateText:
            '在干擾（調節）效果檢驗方面，本研究採用階層迴歸分析（Hierarchical Regression Analysis）搭配 Aiken 與 West (1991) 之交乘項程序進行檢定。為避免自變數、干擾變數與其交乘項間產生嚴重之非本質結構性多元共線性（Multicollinearity），本研究於建立交乘項前，先行將自變數與連續干擾變數分別減去其樣本平均數，進行「平均數中心化（Mean Centering）」處理，再將中心化後之自變數與干擾變數相乘以產生交互作用項（X_c × W_c）。分析時依序於第一階層投入控制變項、第二階層投入中心化自變數與干擾變數主效果、第三階層投入交乘項；若第三階層之解釋變異增量（ΔR²）與交乘項迴歸係數達統計顯著水準（p < .05），即證實干擾效果成立，並進一步以干擾變數平均數加減一個標準差（M ± 1 SD）繪製高低分組簡單斜率圖（Simple Slope Plot），直觀呈現調節方向與型態。',
          symbolGuide: [
            { symbol: 'Aiken & West (1991)', rule: '只要論文做干擾分析（平均數中心化＋±1 SD 簡單斜率圖），必引經典聖經 Aiken 與 West (1991) Multiple regression: Testing and interpreting interactions！' }
          ]
        }
      },
      quiz: [
        {
          id: 'q12-4-1',
          question: '在研究架構圖中，欲表示「自主學習傾向（W）」對「教學互動（X）影響學習滿意度（Y）」具有干擾（調節）效果，請問箭頭應該怎麼畫才完全正確？',
          options: [
            '從 X 畫箭頭指向 W，再從 W 畫箭頭指向 Y（X → W → Y）',
            '從 W 拉出一支單向箭頭，垂直指向『X ──► Y 那條路徑箭頭的中段』！',
            '把 X、W 兩個方框並排，各自畫箭頭直接指向 Y 方框',
            '從 Y 畫箭頭倒回來指向 W'
          ],
          answerIndex: 1,
          explanation: '選項 A 是中介變數畫法；選項 C 是雙自變數主效果畫法！唯有**「箭頭指在 X → Y 路徑線中間」**才是全世界通用的干擾（調節）變數標準架構圖畫法！'
        },
        {
          id: 'q12-4-2',
          question: '如果在階層迴歸中發現：干擾變數 W 本身對 Y 的主效果「未達顯著（β = .06, p = .380）」，但是第三層的交乘項 `X_c × W_c` 卻「達統計顯著（β = .18**, p = .003, ΔR² = .031**）」。請問干擾假設是否成立？',
          options: [
            '不成立，因為干擾變數 W 自己的主效果必須先顯著才行',
            '完全成立！干擾效果成立與否『唯一只看交乘項（X_c × W_c）與 ΔR² 是否達顯著』，干擾變數 W 本身對 Y 有沒有直接主效果完全不影響干擾假設的成立（且 W_c 主效果項仍須保留於模型中不可刪除）！',
            '必須把不顯著的 W_c 主效果刪掉只留交乘項重跑',
            '代表應該把 W 改成中介變數'
          ],
          answerIndex: 1,
          explanation: '這在口試極常被問！一個純粹的調節旋鈕（例如性別或特定性格）本來就可能對 Y 沒有直接平均數高低差異（兩條斜線剛好在中間交叉 X 型交互作用！），但卻強烈改變了 X 對 Y 的斜率！所以只看交乘項顯著即宣告干擾成立！'
        }
      ]
    },
    {
      id: '12-5',
      code: '12-5',
      title: '干擾變數之實例',
      status: 'ready',
      concept: {
        analogyTitle: '生活化比喻：三階層迴歸開獎（看 ΔR² 跳出來）＋ PROCESS Model 1 一秒吐出簡單斜率座標點！',
        analogyText:
          '很多研究生跑完 SPSS 階層迴歸，看到第三層交乘項 `TI_c × Auto_c` 顯著（`β = .172**, p = .002, ΔR² = .028**`）開心地跳起來，下一秒卻卡死在電腦前：**「慘了！那張『高分組 (+1 SD) vs. 低分組 (-1 SD) 簡單斜率折線圖』到底要怎麼畫？難道要我自己手算代迴歸式算四個座標點嗎？而且高分組跟低分組各自的斜率 p 值怎麼算？」** 別傻傻手算了！現在教你最快最準的雙刀流：表格用 **SPSS 三階層線性迴歸** 拿漂亮的標準化 `β`、`ΔR²` 與 `VIF`；而畫簡單斜率圖跟斜率檢定，直接打開上一節裝好的 **`PROCESS (選 Model 1)`**，勾選 **`Generate code for visualizing interactions`**，PROCESS 不但直接幫你算好 `-1 SD`、`Mean`、`+1 SD` 三個水準下 X 對 Y 的**簡單斜率（Simple Slopes）跟各自的 t 值、p 值**，還會直接給你四個座標點（甚至一整段 SPSS 繪圖語法貼上執行直接出圖），1 分鐘搞定發表級簡單斜率圖！',
        coreExplanation:
          '在判讀干擾實例報表與簡單斜率時，有兩個關鍵數字你心裡要有底：\n1. **為什麼干擾效果的 `ΔR²` 通常只有 `.02 ～ .05`（2%～5%）這麼小？會不會太低被口委嫌？**\n   【教授給你吃定心丸】在社會科學問卷研究中（McClelland & Judd, 1993；Aguinis et al., 2005 跨三十年頂刊統合分析證實），現場調查（Field Studies）交乘項的平均 `ΔR²` 中位數本來就只有 **1% ～ 3%（.01 ～ .03）**！只要你的交乘項能解釋 **2%～4% 以上的額外變異（ΔR² = .028）且 p < .05**，在心理與管理學頂刊就已經是非常紮實顯著的干擾效果了！\n2. **簡單斜率檢定（Simple Slope Test）怎麼看？**\n   在我們的實例（教學互動 `TI` × 自主學習 `Auto` ➔ 學習滿意度 `LS`）中：\n   • 當自主學習處於 **高水準（+1 SD）** 時：教學互動對滿意度的簡單斜率高達 **`B = 0.65, t = 8.92, p < .001`**（超陡峭正向影響！）；\n   • 當自主學習處於 **低水準（-1 SD）** 時：教學互動對滿意度的簡單斜率僅為 **`B = 0.29, t = 3.84, p < .001`**（斜率明顯較平緩！）。\n   高分組斜率（0.65）顯著陡於低分組斜率（0.29），完美印證「自主學習傾向越高，教學互動對學習滿意度之正向影響越強（正向強化干擾）」！',
        keyTerms: [
          {
            term: '三階層干擾迴歸標準架構（Model 1 → Model 2 → Model 3）',
            desc: '• **Model 1**：放控制變數（如性別、年級虛擬變數）；\n• **Model 2**：放中心化自變數 `X_c` 與中心化干擾變數 `W_c`（看主效果）；\n• **Model 3**：放中心化交乘項 `X_c × W_c`（**全場焦點：看 Model 3 的交乘項 β 與 ΔR² 是否顯著！**）。'
          },
          {
            term: 'PROCESS Model 1 的 `Mean center` 一鍵自動中心化開關！',
            desc: '如果你用 PROCESS Model 1 跑干擾，甚至不用自己手動去算減平均數！只要點開 `Options`，在 `Mean center for construction of products` 勾選 **`Only continuous variables that define products`**，並勾選 **` Conditioning values: -1SD, Mean, +1SD`** 與 **`Generate code for visualizing interactions`**，PROCESS 全自動幫你中心化、算好 ±1 SD 簡單斜率並吐出畫圖座標！'
          },
          {
            term: 'Excel 兩分鐘畫出 APA 簡單斜率圖四個座標點',
            desc: '從 PROCESS 報表最底下的 `DATA LIST FREE` 抄出四列 `(X, W, Y)` 座標（低X低W、高X低W、低X高W、高X高W），貼進 Excel 插入兩條折線圖：實線畫「高自主學習 (+1 SD)」、虛線畫「低自主學習 (-1 SD)」，橫軸標「低教學互動 (-1 SD)」與「高教學互動 (+1 SD)」，縱軸標「學習滿意度 (1~5)」，乾淨俐落！'
          }
        ],
        professorTip:
          '口試防翻車細節：檢查你畫出來的簡單斜率圖 **Y 軸刻度範圍**！如果五點量表的四個預測點都在 `3.4 ～ 4.6` 之間，Excel 預設有時會把 Y 軸切成 `3.2 ～ 4.8` 讓斜率差看起來很明顯，但請務必在圖軸標清楚刻度（一般建議設為 `2.0 ～ 5.0` 或 `1.0 ～ 5.0`，才不會被質疑誇大視覺斜率差距），並且圖例一定要標明哪條是 `+1 SD`、哪條是 `-1 SD`！'
      },
      conditions: {
        whenToUse: [
          '於論文第四章正式檢定連續（或二分）干擾變數假設，呈現三階層干擾迴歸表、高低分組（±1 SD）簡單斜率檢定值與交互作用圖時。'
        ],
        variableTypes: [
          {
            scale: '依變數 Y：學習滿意度 (LS_mean)',
            role: '連續結果構面',
            examples: '1.00 ~ 5.00'
          },
          {
            scale: 'M1 控制變數 ➔ M2 主效果 (TI_c, Auto_c) ➔ M3 交乘項 (TI_x_Auto)',
            role: '分三區段階層投入驗證交乘項增量效度',
            examples: 'TI_x_Auto = TI_c × Auto_c'
          }
        ],
        assumptions: [
          '確認 Model 3 全模型所有項目（含交乘項）之 VIF 均小於 5（已做平均數中心化必然輕鬆過關！），且殘差符合常態與同方差假設。'
        ]
      },
      softwareSteps: {
        software: 'SPSS',
        menuPath: '步驟 A（拿三階層標準化 β 與 VIF）：線性迴歸分 3 區段 ／ 步驟 B（拿 ±1 SD 簡單斜率與畫圖座標）：PROCESS Model 1',
        steps: [
          {
            step: 1,
            title: '執行「三區段階層線性迴歸」取得標準三線表數據',
            detail: '在「分析 > 迴歸 > 線性」，應變數放 `LS_mean`：① 區段 1 放控制變數（`D_female, D_grade2, D_grade3`）→ 按下一頁；② 區段 2 放中心化主效果 `TI_c` 與 `Auto_c` → 按下一頁；③ 區段 3 放交乘項 **`TI_x_Auto`**！在統計量勾選 **`R 平方變更`** 與 **`共線性診斷`** 按確定！',
            checkItems: ['區段 1：控制變數', '區段 2：TI_c, Auto_c', '區段 3：TI_x_Auto', '統計量必勾：R 平方變更 ＋ 共線性診斷']
          },
          {
            step: 2,
            title: '執行「PROCESS Model 1」取得 ±1 SD 簡單斜率檢定與畫圖點',
            detail: '開啟「分析 > 迴歸 > PROCESS」：`Y` 放 `LS_mean`、`X` 放 `TI_mean`、`Moderator Variable W` 放 `Auto_mean`、`Covariates` 放控制變數，**`Model number` 選 `1`**！點開 `Options`：勾選 **`Generate code for visualizing interactions`**、中心化選 `Only continuous variables`、探測條件選 **`-1SD, Mean, +1SD`**，按 OK！',
            checkItems: ['PROCESS Model number：1（干擾模型）', 'Options 必勾：Generate code for visualizing interactions & -1SD, Mean, +1SD']
          },
          {
            step: 3,
            title: '一鍵出圖（或複製座標進 Excel 繪製高低分組簡單斜率圖）',
            detail: '在 PROCESS 報表 `Conditional effects of the focal predictor at values of the moderator` 抄出低分組（-1 SD）與高分組（+1 SD）各自的簡單斜率 `Effect`、`t` 與 `p`；再將最下方 `DATA LIST FREE ... END DATA. GRAPH ...` 整段語法複製貼進「檔案 > 新增 > 語法」按綠色箭頭執行，SPSS 直接幫你畫出交互作用斜率圖！',
            checkItems: ['同時報告交乘項 β/ΔR² 與 ±1 SD 兩組簡單斜率，論文直接達頂刊水準！']
          }
        ]
      },
      reportAndApa: {
        reportTitle: '表 12-5：「自主學習傾向」對「教學互動」與「學習滿意度」關係之干擾階層迴歸分析表（n = 218）',
        reportCaption: '註：自變數與干擾變數均經平均數中心化處理；表內為標準化係數 β（括號內為 t 值）；全模型最大 VIF = 1.22',
        tableHeaders: ['投入預測變數', 'Model 1：控制模型 β (t)', 'Model 2：主效果模型 β (t)', 'Model 3：干擾全模型 β (t)', 'Model 3 VIF'],
        tableRows: [
          ['【控制變項】女性 D_female（參照：男）', '.089 (1.31)', '.024 (0.46)', '.028 (0.55)', '1.03'],
          ['【控制變項】碩二 D_grade2（參照：碩一）', '.121 (1.68)', '.062 (1.13)', '.059 (1.10)', '1.18'],
          ['【控制變項】碩三+ D_grade3（參照：碩一）', '.165* (2.29)', '.084 (1.51)', '.079 (1.45)', '1.22'],
          ['【主效果】教學互動 (TI_c)', '—', '.524*** (9.48)', '.538*** (9.91)', '1.17'],
          ['【主效果】自主學習傾向 (Auto_c)', '—', '.231*** (4.18)', '.245*** (4.51)', '1.18'],
          [
            '【交互作用項】教學互動 × 自主學習 (TI_c × Auto_c)',
            '—',
            '—',
            { value: '.172** (3.26)', highlightId: 1, badge: '重點 1' },
            { value: '1.05', highlightId: 3, badge: '重點 3' }
          ],
          ['決定係數 R²（調整後 Adj. R²）', '.034 (.021)', '.442 (.429)', '.470 (.455)', 'DW = 1.96'],
          [
            '解釋變異增量 ΔR²（ΔF 值）',
            '.034 (2.51)',
            '.408*** (77.52***)',
            { value: '.028** (ΔF = 10.63**, p = .001)', highlightId: 2, badge: '重點 2' },
            '干擾成立！'
          ]
        ],
        keyHighlights: [
          {
            id: 1,
            label: '中心化交乘項顯著為正 (β = .172**, t = 3.26, p = .001)',
            value: 'TI_c × Auto_c β = .172** (> 0)',
            rule: '主效果教學互動為正（.538***），交乘項亦顯著為正（.172**），兩者同為正號，代表「正向強化干擾效果（自主學習越高，教學互動對滿意度之正向推力越強）」！'
          },
          {
            id: 2,
            label: '第三階層解釋力增量顯著 (ΔR² = .028**, ΔF = 10.63)',
            value: 'ΔR² = .028 (2.8%), p = .001',
            rule: '單一交乘項額外帶來 2.8% 的顯著解釋變異增量（高於社科現場研究交乘項中位數 1%~2%），整體 R² 達 47.0%。'
          },
          {
            id: 3,
            label: '中心化成功將交乘項 VIF 壓低至 1.05',
            value: '交乘項 VIF = 1.05（全表最大 VIF = 1.22）',
            rule: '徹底消除結構性共線性，參數估計極為穩定可靠。'
          }
        ],
        apaTemplate: {
          context: '【第四章 干擾階層迴歸＋簡單斜率檢定（Simple Slope）完整撰寫範本（APA 第七版）】',
          templateText:
            '為檢驗研究假設 H4（「自主學習傾向」在「教學互動」對「學習滿意度」之正向關係中具有正向干擾效果），本研究將自變數與干擾變數進行平均數中心化後建立交乘項，執行三階層迴歸分析，結果彙整如表 12-5 所示。全模型各變項之 VIF 介於 1.03 至 1.22 之間（交乘項 VIF = 1.05），確認中心化後無多元共線性問題。於控制生理性別與就讀年級（模式一，R² = .034）及中心化主效果（模式二，R² = .442，其中教學互動 β = .524, p < .001；自主學習傾向 β = .231, p < .001）後，模式三投入「教學互動 × 自主學習傾向」交乘項，結果顯示模型解釋變異量顯著增加 2.8%（ΔR² = .028, ΔF(1, 211) = 10.63, p = .001，總 R² = .470），且交乘項迴歸係數達統計顯著正向水準（β = .172, t = 3.26, p = .001）。\n進一步依據 Aiken 與 West (1991) 之程序，以自主學習傾向平均數加減一個標準差（M ± 1 SD）進行高低分組簡單斜率檢定（Simple Slope Analysis）並繪製交互作用圖：當研究生屬於「高自主學習傾向（+1 SD）」時，教學互動對學習滿意度具有極強之正向影響（簡單斜率 B = 0.65, t = 8.92, p < .001）；而當研究生屬於「低自主學習傾向（-1 SD）」時，教學互動對學習滿意度雖仍具正向影響，惟斜率明顯較為平緩（簡單斜率 B = 0.29, t = 3.84, p < .001）。上述結果證實自主學習傾向能顯著強化教學互動對學習滿意度之正向效益，研究假設 H4 獲得實證支持。',
          symbolGuide: [
            { symbol: '簡單斜率必報 B 與 t, p', rule: '在內文加寫這段「高分組 (+1 SD) 簡單斜率 B = 0.65 (p < .001) vs. 低分組 (-1 SD) 簡單斜率 B = 0.29 (p < .001)」並附上一張雙折線斜率圖，是區分普通碩論與優秀獲獎論文的決定性標誌！' }
          ]
        }
      },
      quiz: [
        {
          id: 'q12-5-1',
          question: '某研究探討「工作壓力（X）對工作滿意度（Y）的負向影響（主效果 β = -.45***）」，並以「主管支持（W）」為干擾變數。跑完中心化階層迴歸發現：交乘項 `壓力_c × 主管支持_c` 的係數顯著為正（`β = +.21**, p = .002`）！請問這代表主管支持發揮了什麼干擾作用？',
          options: [
            '代表主管支持會讓員工壓力更大、滿意度更低',
            '代表主管支持發揮了『緩衝保護效果（Buffering Effect）』！因為原本壓力對滿意度是負斜率（-.45），而交乘項為正（+.21）會把負斜率往水平方向拉平——亦即當主管支持越高時，工作壓力對滿意度的負面殺傷力就顯著減弱了！',
            '代表正負抵銷，干擾假設不成立',
            '主效果為負時交乘項不能為正，代表算錯了'
          ],
          answerIndex: 1,
          explanation: '超經典組織行為考題！代入斜率公式：`Y 對 X 的斜率 = -0.45 + 0.21 × W_c`！當主管支持高（W_c > 0）時，負斜率從 `-0.45` 減緩成 `-0.24`（殺傷力減半！）；當主管支持低（W_c < 0）時，負斜率惡化成 `-0.66`！這正是醫療與管理研究最重視的「緩衝干擾效果（Buffering Moderation）」！'
        },
        {
          id: 'q12-5-2',
          question: '繪製完成干擾分析的高低分組（±1 SD）簡單斜率圖後，如果發現「高分組 (+1 SD) 直線」與「低分組 (-1 SD) 直線」在圖上呈現**兩條幾乎完全平行的斜線**，請問這代表什麼統計結果？',
          options: [
            '代表干擾效果非常強烈',
            '兩條線平行代表「不管 W 是高還是低，X 對 Y 的斜率都一模一樣（斜率無差異）」，亦即『不存在顯著干擾效果（交乘項 p > .05）』！（兩條線僅上下高低不同只代表 W 有主效果，不代表有干擾效果！）',
            '代表存在完全中介效果',
            '代表需要改跑卡方檢定'
          ],
          answerIndex: 1,
          explanation: '一眼看懂交互作用圖的黃金口訣：**「兩線平行 ＝ 無干擾（斜率沒變）；兩線不平行（呈喇叭扇形張開或交叉 X 型）＝ 有干擾（斜率隨 W 而改變）！」**'
        }
      ]
    }
  ]
};
