export const ch10 = {
  id: 'ch10',
  number: '10',
  title: '虛擬變數與迴歸分析',
  subtitle: '預測與解釋力：簡單／多元線性迴歸、共線性 VIF、殘差診斷與類別自變數虛擬編碼（待擴充）',
  status: 'pending',
  estimatedMinutes: 75,
  learningGoals: [
    '判讀 R²、調整後 Adj. R²、整體 F 值、非標準化係數 B 與標準化係數 β',
    '學會將 k 個類別的名目變數轉換為 k - 1 個虛擬變數（Dummy Variables）並正確指定參照組（Reference Group）'
  ],
  sections: [
    { id: '10-1', code: '10-1', title: '迴歸分析之概述', status: 'pending', preview: '待擴充：最小平方法（OLS）、Durbin-Watson 殘差獨立性、VIF (< 10 / < 5) 共線性診斷。' },
    { id: '10-2', code: '10-2', title: '虛擬變數之概述', status: 'pending', preview: '待擴充：為什麼 3 個年級只能放 2 個虛擬變數（避免虛擬變數陷阱 Dummy Variable Trap）？' },
    { id: '10-3', code: '10-3', title: '虛擬變數之迴歸分析', status: 'pending', preview: '待擴充：結合連續自變數與虛擬背景變數之多元／階層迴歸 SPSS 報表與 APA 寫作範本。' }
  ]
};
