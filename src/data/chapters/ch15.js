export const ch15 = {
  id: 'ch15',
  number: '15',
  title: '集群分析',
  subtitle: '物以類聚分客群：階層式集群（Ward 法樹狀圖）＋ K-Means 兩階段分群法（待擴充）',
  status: 'pending',
  estimatedMinutes: 60,
  learningGoals: [
    '區分「因素分析（把題目分群 R-mode）」與「集群分析（把受訪者分群 Q-mode）」的核心差異',
    '熟練「兩階段集群策略」：先以華德法（Ward\'s method）凝集係數決定最佳群數 k，再跑 K-Means 命名各群特徵'
  ],
  sections: [
    { id: '15-1', code: '15-1', title: '集群分析之概述', status: 'pending', preview: '待擴充：歐幾里得距離、標準化 Z 分數前處理、階層式與非階層式分群原理。' },
    { id: '15-2', code: '15-2', title: '集群分析之釋例及報表分析', status: 'pending', preview: '待擴充：樹狀圖（Dendrogram）判讀、K-Means 分群結果結合 ANOVA 驗證與集群命名論文表格。' }
  ]
};
