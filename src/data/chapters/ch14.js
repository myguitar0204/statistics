export const ch14 = {
  id: 'ch14',
  number: '14',
  title: '無母數檢定',
  subtitle: '小樣本（n < 30）或嚴重非常態資料的救星：中位數與等級檢定全套攻略（待擴充）',
  status: 'pending',
  estimatedMinutes: 95,
  learningGoals: [
    '精準對應每一個母數檢定（t 檢定、配對 t、ANOVA、重複量數）的無母數替代方案',
    '學會無母數論文報表必報「中位數（Mdn）、四分位距（IQR）與平均等級（Mean Rank）」而非只報平均數'
  ],
  sections: [
    { id: '14-1', code: '14-1', title: '無母數檢定之概述', status: 'pending', preview: '待擴充：母數 vs. 無母數統計之使用時機對照與檢定力權衡。' },
    { id: '14-2', code: '14-2', title: '適合性檢定', status: 'pending', preview: '待擴充：卡方適合度檢定（Chi-square Goodness-of-Fit Test）檢驗樣本比例是否符合期望分配。' },
    { id: '14-3', code: '14-3', title: '二項式檢定', status: 'pending', preview: '待擴充：二元結果（成功／失敗、贊成／反對）與理論機率 p₀ 比較之二項式檢定。' },
    { id: '14-4', code: '14-4', title: '柯－史單一樣本檢定', status: 'pending', preview: '待擴充：Kolmogorov-Smirnov (K-S) 與 Shapiro-Wilk 常態性及特定分配適合度檢定。' },
    { id: '14-5', code: '14-5', title: '兩獨立樣本檢定', status: 'pending', preview: '待擴充：Mann-Whitney U 檢定（取代獨立樣本 t 檢定）之 Z 值與效果量 r = |Z|/√N。' },
    { id: '14-6', code: '14-6', title: '兩相依樣本檢定', status: 'pending', preview: '待擴充：Wilcoxon 符號等級檢定（取代成對樣本 t 檢定）評估小樣本實驗前後測差異。' },
    { id: '14-7', code: '14-7', title: '多個獨立樣本檢定', status: 'pending', preview: '待擴充：Kruskal-Wallis H 檢定（取代單因子獨立 ANOVA）與 Dunn-Bonferroni 成對事後比較。' },
    { id: '14-8', code: '14-8', title: '多個相依樣本檢定', status: 'pending', preview: '待擴充：Friedman 檢定（取代單因子重複量數 ANOVA）比較同一群人三時間點表現。' }
  ]
};
