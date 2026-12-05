export const ch12 = {
  id: 'ch12',
  number: '12',
  title: '中介變數與干擾變數',
  subtitle: '碩論架構靈魂雙引擎：階層迴歸、PROCESS 拔靴法（Bootstrapping）與簡單斜率圖（待擴充）',
  status: 'pending',
  estimatedMinutes: 90,
  professorNote:
    '【方法學演進提醒】傳統 Baron & Kenny (1986) 逐步法與 Sobel Z 檢定因檢定力偏低，現代期刊與口試已普遍要求搭配「拔靴法（Bootstrapping 5,000 次抽樣之 95% 偏誤校正信賴區間不含 0）」。後續擴充 12-2 與 12-3 時將同時涵蓋階層迴歸、SPSS PROCESS 與 AMOS 拔靴法！',
  learningGoals: [
    '區分完全中介（Full Mediation）與部分中介（Partial Mediation）的判定與現代爭議',
    '熟練平均數中心化（Mean Centering）、交乘項建立與干擾效果簡單斜率圖（Simple Slope）繪製'
  ],
  sections: [
    { id: '12-1', code: '12-1', title: '中介變數的定義', status: 'pending', preview: '待擴充：a 路徑、b 路徑、c 總效果與 c\' 直接效果之關係與理論意涵。' },
    { id: '12-2', code: '12-2', title: '中介變數之實例—SPSS', status: 'pending', preview: '待擴充：SPSS 三步驟階層迴歸與 Hayes PROCESS Macro (Model 4) 拔靴信賴區間判讀。' },
    { id: '12-3', code: '12-3', title: '中介變數之實例—AMOS', status: 'pending', preview: '待擴充：AMOS 勾選 Perform bootstrap (5000 samples) 讀取 Bias-corrected 95% CI 報表。' },
    { id: '12-4', code: '12-4', title: '干擾變數的定義', status: 'pending', preview: '待擴充：連續與類別干擾變數、強化效果 vs. 緩衝效果及中心化防共線性原理。' },
    { id: '12-5', code: '12-5', title: '干擾變數之實例', status: 'pending', preview: '待擴充：SPSS 中心化交乘項階層迴歸、ΔR² 顯著性與 ±1 SD 高低分組簡單斜率圖實作。' }
  ]
};
