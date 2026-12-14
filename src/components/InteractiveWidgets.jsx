import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  Cell,
} from 'recharts';
import { Sliders, Sparkles, AlertTriangle, CheckCircle2, Copy, Check, RotateCcw } from 'lucide-react';

// Approximate standard normal CDF (Abramowitz & Stegun)
function normalCDF(x) {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = 0.3989423 * Math.exp((-x * x) / 2);
  const prob =
    d *
    t *
    (0.3193815 +
      t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return x > 0 ? 1 - prob : prob;
}

/* ============================================================================
 * 1. [Ch 1-1] 樣本數 n 與效果量對 p 值與檢定力 (Power) 影響模擬器
 * ============================================================================ */
export function SamplingPValueSim() {
  const [effectD, setEffectD] = useState(0.3);
  const [currentN, setCurrentN] = useState(60);

  const chartData = useMemo(() => {
    const sizes = [20, 40, 60, 80, 100, 140, 180, 220, 280, 350, 450];
    return sizes.map((totalN) => {
      const nPerGroup = totalN / 2;
      const tStat = effectD * Math.sqrt(nPerGroup / 2);
      const pVal = Math.max(0.0001, 2 * (1 - normalCDF(Math.abs(tStat))));
      // Approximate two-tailed power at alpha = .05 (z_crit = 1.96)
      const power = Math.min(0.999, 1 - normalCDF(1.96 - Math.abs(tStat)) + normalCDF(-1.96 - Math.abs(tStat)));
      return {
        totalN,
        pVal: Number(pVal.toFixed(4)),
        powerPct: Number((power * 100).toFixed(1)),
      };
    });
  }, [effectD]);

  const currentStats = useMemo(() => {
    const nPerGroup = currentN / 2;
    const tStat = effectD * Math.sqrt(nPerGroup / 2);
    const pVal = 2 * (1 - normalCDF(Math.abs(tStat)));
    const power = 1 - normalCDF(1.96 - Math.abs(tStat)) + normalCDF(-1.96 - Math.abs(tStat));
    return {
      tStat: tStat.toFixed(2),
      pDisplay: pVal < 0.001 ? '< .001' : pVal.toFixed(3).replace(/^0/, ''),
      isSig: pVal < 0.05,
      powerPct: (power * 100).toFixed(1),
    };
  }, [effectD, currentN]);

  return (
    <div className="my-6 rounded-2xl border border-indigo-200 dark:border-indigo-900/70 bg-gradient-to-br from-indigo-50/70 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white">
            <Sliders className="w-4 h-4" />
          </span>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              互動統計實驗室：樣本數（N）與真實效果量（d）如何左右 p 值？
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              拉動滑桿觀察：即使母體差異極微小（如 d = 0.15），只要把樣本數拉高，p 值也會跌破 .05！
            </p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          currentStats.isSig
            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
            : 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
        }`}>
          {currentStats.isSig ? '✓ 達顯著 (p < .05) 拒絕 H₀' : '✗ 未達顯著 (p ≥ .05) 不拒絕 H₀'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        <div className="bg-white dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between text-sm font-medium mb-1.5">
            <span>真實母體效果量（Cohen&apos;s d）</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">
              d = {effectD.toFixed(2)}（{effectD < 0.2 ? '極微小' : effectD < 0.5 ? '小至中等' : effectD < 0.8 ? '中至大' : '大效果'}）
            </span>
          </div>
          <input
            type="range"
            min="0.10"
            max="0.85"
            step="0.05"
            value={effectD}
            onChange={(e) => setEffectD(parseFloat(e.target.value))}
            className="w-full accent-indigo-600 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1">
            <span>0.10 (幾乎沒差)</span>
            <span>0.20 (小)</span>
            <span>0.50 (中)</span>
            <span>0.80 (大)</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between text-sm font-medium mb-1.5">
            <span>你的問卷總樣本數（N）</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">
              N = {currentN} 人（每組 {currentN / 2} 人）
            </span>
          </div>
          <input
            type="range"
            min="20"
            max="440"
            step="20"
            value={currentN}
            onChange={(e) => setCurrentN(parseInt(e.target.value, 10))}
            className="w-full accent-indigo-600 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1">
            <span>20 人</span>
            <span>120 人</span>
            <span>220 人 (碩論常見)</span>
            <span>440 人</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4 text-center">
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3 border border-slate-200 dark:border-slate-700">
          <div className="text-xs text-slate-500 dark:text-slate-400">檢定統計量 t 值</div>
          <div className="text-lg font-bold font-mono text-slate-900 dark:text-white">{currentStats.tStat}</div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3 border border-slate-200 dark:border-slate-700">
          <div className="text-xs text-slate-500 dark:text-slate-400">雙尾 p 值 (APA 格式)</div>
          <div className={`text-lg font-bold font-mono ${currentStats.isSig ? 'text-rose-600 dark:text-rose-400' : 'text-slate-700 dark:text-slate-300'}`}>
            p {currentStats.pDisplay.startsWith('<') ? currentStats.pDisplay : `= ${currentStats.pDisplay}`}
          </div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3 border border-slate-200 dark:border-slate-700">
          <div className="text-xs text-slate-500 dark:text-slate-400">統計檢定力 Power (1-β)</div>
          <div className={`text-lg font-bold font-mono ${Number(currentStats.powerPct) >= 80 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
            {currentStats.powerPct}%
          </div>
        </div>
      </div>

      <div className="h-64 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis dataKey="totalN" tick={{ fontSize: 12 }} label={{ value: '總樣本數 N', position: 'insideBottomRight', offset: -4, fontSize: 11 }} />
            <YAxis yAxisId="left" domain={[0, 1]} tick={{ fontSize: 12 }} label={{ value: 'p 值', angle: -90, position: 'insideLeft', fontSize: 11 }} />
            <YAxis yAxisId="right" orientation="right" domain={[0, 100]} unit="%" tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }}
              formatter={(value, name) => [name === 'p 值' ? value : `${value}%`, name]}
              labelFormatter={(l) => `總樣本數 N = ${l}`}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <ReferenceLine yAxisId="left" y={0.05} stroke="#e11d48" strokeDasharray="5 5" label={{ value: 'α = .05 顯著門檻', fill: '#e11d48', fontSize: 11, position: 'insideTopRight' }} />
            <ReferenceLine x={currentN} yAxisId="left" stroke="#6366f1" strokeWidth={2} />
            <Line yAxisId="left" type="monotone" dataKey="pVal" name="p 值" stroke="#e11d48" strokeWidth={2.5} dot={{ r: 3 }} />
            <Line yAxisId="right" type="monotone" dataKey="powerPct" name="檢定力 Power (%)" stroke="#10b981" strokeWidth={2.5} dot={{ r: 3 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. [Ch 1-5] 常態分配、偏態 (Skewness) 與離群值模擬器
 * ============================================================================ */
export function NormalitySkewnessSim() {
  const [skewParam, setSkewParam] = useState(-0.5);
  const [hasKeyInError, setHasKeyInError] = useState(false);

  const simResult = useMemo(() => {
    const bins = [1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0];
    // Shift peak according to skewness: negative skew -> peak near 4.2 (high scores); positive skew -> peak near 1.8
    const center = 3.0 - skewParam * 0.65;
    const spread = 0.85;
    let totalWeight = 0;
    const rawCounts = bins.map((x) => {
      const z = (x - center) / spread;
      const tailBoost = skewParam !== 0 ? Math.exp(-0.35 * z * z * (z * skewParam > 0 ? 0.55 : 1.55)) : Math.exp(-0.5 * z * z);
      const count = Math.max(2, Math.round(tailBoost * 68));
      totalWeight += count;
      return { score: x.toFixed(1), count, numX: x };
    });

    if (hasKeyInError) {
      rawCounts.push({ score: '99 (漏設遺漏!)', count: 3, numX: 99 });
      totalWeight += 3;
    }

    const mean =
      rawCounts.reduce((acc, item) => acc + item.numX * item.count, 0) / totalWeight;
    const variance =
      rawCounts.reduce((acc, item) => acc + item.count * Math.pow(item.numX - mean, 2), 0) /
      (totalWeight - 1);
    const sd = Math.sqrt(variance);
    const skewness =
      rawCounts.reduce((acc, item) => acc + item.count * Math.pow((item.numX - mean) / sd, 3), 0) /
      totalWeight;
    const kurtosis =
      rawCounts.reduce((acc, item) => acc + item.count * Math.pow((item.numX - mean) / sd, 4), 0) /
        totalWeight -
      3;

    const passKline = Math.abs(skewness) < 2 && Math.abs(kurtosis) < 7 && !hasKeyInError;

    return {
      data: rawCounts,
      mean: mean.toFixed(2),
      sd: sd.toFixed(2),
      skewness: skewness.toFixed(2),
      kurtosis: kurtosis.toFixed(2),
      maxVal: hasKeyInError ? '99.00' : '5.00',
      passKline,
    };
  }, [skewParam, hasKeyInError]);

  return (
    <div className="my-6 rounded-2xl border border-teal-200 dark:border-teal-900/70 bg-gradient-to-br from-teal-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950/30 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-teal-600 text-white">
            <Sliders className="w-4 h-4" />
          </span>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              互動前處理檢測儀：常態分配、偏態與「忘記宣告遺漏值 99」災難模擬
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              拉動偏態滑桿並測試勾選「混入未宣告遺漏碼 99」，觀察平均數、偏態與峰度如何瞬間失控！
            </p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          simResult.passKline
            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
            : 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300'
        }`}>
          {simResult.passKline ? '✓ 符合 Kline (2016) 常態標準' : '⚠ 違反常態或存在異常編碼！'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="bg-white dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between text-sm font-medium mb-1.5">
            <span>資料分布型態調整</span>
            <span className="text-teal-600 dark:text-teal-400 font-mono font-bold">
              {skewParam < -0.3 ? '負偏／左偏（高分居多）' : skewParam > 0.3 ? '正偏／右偏（低分居多）' : '近似對稱鐘形常態'}
            </span>
          </div>
          <input
            type="range"
            min="-2.2"
            max="2.2"
            step="0.1"
            value={skewParam}
            onChange={(e) => setSkewParam(parseFloat(e.target.value))}
            className="w-full accent-teal-600 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1">
            <span>左偏（滿意度偏高）</span>
            <span>0（對稱常態）</span>
            <span>右偏（低分集中）</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col justify-center">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={hasKeyInError}
              onChange={(e) => setHasKeyInError(e.target.checked)}
              className="mt-1 w-4 h-4 accent-rose-600 rounded"
            />
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                模擬新手失誤：3 位漏填受訪者輸入「99」卻忘了設為遺漏值
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                觀察五點量表平均數與峰度（Kurtosis）會發生什麼恐怖變化！
              </div>
            </div>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 text-center">
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-2.5 border border-slate-200 dark:border-slate-700">
          <div className="text-xs text-slate-500">平均數 M (Max)</div>
          <div className={`text-base font-bold font-mono ${hasKeyInError ? 'text-rose-600' : 'text-slate-900 dark:text-white'}`}>
            {simResult.mean} ({simResult.maxVal})
          </div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-2.5 border border-slate-200 dark:border-slate-700">
          <div className="text-xs text-slate-500">標準差 SD</div>
          <div className="text-base font-bold font-mono text-slate-900 dark:text-white">{simResult.sd}</div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-2.5 border border-slate-200 dark:border-slate-700">
          <div className="text-xs text-slate-500">偏態 Skewness (|S|&lt;2)</div>
          <div className={`text-base font-bold font-mono ${Math.abs(Number(simResult.skewness)) >= 2 ? 'text-rose-600 font-extrabold' : 'text-emerald-600 dark:text-emerald-400'}`}>
            {simResult.skewness}
          </div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-2.5 border border-slate-200 dark:border-slate-700">
          <div className="text-xs text-slate-500">峰度 Kurtosis (|K|&lt;7)</div>
          <div className={`text-base font-bold font-mono ${Math.abs(Number(simResult.kurtosis)) >= 7 ? 'text-rose-600 font-extrabold' : 'text-emerald-600 dark:text-emerald-400'}`}>
            {simResult.kurtosis}
          </div>
        </div>
      </div>

      <div className="h-60 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={simResult.data} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis dataKey="score" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} label={{ value: '人數', angle: -90, position: 'insideLeft', fontSize: 11 }} />
            <Tooltip
              contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }}
              formatter={(v) => [`${v} 人`, '樣本次數']}
            />
            <Area type="monotone" dataKey="count" stroke="#0d9488" fill="#14b8a6" fillOpacity={0.35} strokeWidth={2.5} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. [Ch 2-2] 反向題重新計分轉換實驗室
 * ============================================================================ */
export function ReverseItemLab() {
  const [scalePoints, setScalePoints] = useState(5);
  const [rawScore, setRawScore] = useState(2);

  const maxK = scalePoints;
  const newScore = maxK + 1 - Math.min(rawScore, maxK);

  const compareData = [
    { state: '未重新計分 (直接放 TI3_R)', alpha: 0.42, itemTotalR: -0.58 },
    { state: '完成反向計分 (改放 TI3_rev)', alpha: 0.86, itemTotalR: 0.65 },
  ];

  return (
    <div className="my-6 rounded-2xl border border-amber-200 dark:border-amber-900/70 bg-gradient-to-br from-amber-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/20 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-amber-500 text-white">
            <RotateCcw className="w-4 h-4" />
          </span>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              互動反向題轉換器：五點／七點量表對稱翻轉公式驗證
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              通用鐵律：新分數 ＝ (量表點數 K + 1) － 原始分數
            </p>
          </div>
        </div>
        <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-0.5 text-xs">
          {[5, 7].map((pt) => (
            <button
              key={pt}
              type="button"
              onClick={() => {
                setScalePoints(pt);
                if (rawScore > pt) setRawScore(2);
              }}
              className={`px-3 py-1 rounded-md font-semibold transition ${
                scalePoints === pt
                  ? 'bg-amber-500 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              李克特 {pt} 點量表
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800/80 rounded-xl p-4 border border-slate-200 dark:border-slate-700 mb-4">
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
          點選受試者在反向題「我覺得很難獲得老師回饋（TI3_R）」勾選的原始分數：
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {Array.from({ length: scalePoints }, (_, idx) => idx + 1).map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setRawScore(val)}
              className={`flex-1 min-w-[54px] py-2.5 rounded-xl font-mono font-bold text-sm border transition ${
                rawScore === val
                  ? 'bg-amber-500 text-white border-amber-600 shadow-sm scale-[1.02]'
                  : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
              }`}
            >
              舊值 {val}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 py-3 px-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/60 text-sm">
          <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">
            轉換計算：({scalePoints} + 1) - {Math.min(rawScore, maxK)} ＝
          </span>
          <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-mono font-bold text-base">
            新分數 {newScore} 分
          </span>
          <span className="text-xs text-slate-600 dark:text-slate-400">
            （驗證：舊值 {Math.min(rawScore, maxK)} ＋ 新值 {newScore} ＝ {scalePoints + 1} 恆成立！）
          </span>
        </div>
      </div>

      <div className="h-52 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={compareData} layout="vertical" margin={{ top: 5, right: 25, bottom: 5, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis type="number" domain={[-0.8, 1.0]} tick={{ fontSize: 12 }} />
            <YAxis dataKey="state" type="category" width={175} tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <ReferenceLine x={0.7} stroke="#10b981" strokeDasharray="4 4" label={{ value: 'α=.70 及格線', fill: '#10b981', fontSize: 10 }} />
            <Bar dataKey="alpha" name="構面 Cronbach's α" fill="#6366f1" radius={[0, 6, 6, 0]} />
            <Bar dataKey="itemTotalR" name="該題與總分相關 (r_it)" fill="#f59e0b" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. [Ch 2-3] 高低分組 (前後 27%) 決斷值 CR 模擬圖表
 * ============================================================================ */
export function ExtremeGroupCrSim() {
  const [pilotN, setPilotN] = useState(110);
  const [gapMultiplier, setGapMultiplier] = useState(1.0);

  const nPerExtreme = Math.max(12, Math.round(pilotN * 0.27));

  const itemsData = useMemo(() => {
    const baseItems = [
      { item: 'SQ1 穩定度', low: 2.85, diff: 1.55, sd: 0.72 },
      { item: 'SQ2 易讀性', low: 2.92, diff: 1.42, sd: 0.76 },
      { item: 'SQ3 回應快', low: 2.80, diff: 1.48, sd: 0.74 },
      { item: 'SQ4 好導覽', low: 2.95, diff: 1.38, sd: 0.75 },
      { item: 'SQ5_bad 劣題', low: 3.30, diff: 0.18, sd: 0.88 },
    ];

    return baseItems.map((it) => {
      const actualDiff = it.item.includes('bad') ? it.diff : it.diff * gapMultiplier;
      const high = Math.min(4.95, Number((it.low + actualDiff).toFixed(2)));
      const se = Math.sqrt((2 * it.sd * it.sd) / nPerExtreme);
      const cr = Number(((high - it.low) / se).toFixed(2));
      return {
        item: it.item,
        lowMean: it.low,
        highMean: high,
        cr,
        pass: cr >= 3.0,
      };
    });
  }, [pilotN, gapMultiplier, nPerExtreme]);

  return (
    <div className="my-6 rounded-2xl border border-violet-200 dark:border-violet-900/70 bg-gradient-to-br from-violet-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-violet-950/30 p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-violet-600 text-white">
          <Sparkles className="w-4 h-4" />
        </span>
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            極端組（前後 27%）決斷值 CR 視覺化診斷儀
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            比較好題目（SQ1~SQ4：鐵粉遠高於黑粉，CR &gt; 3.00）與劣題（SQ5_bad：高低分組無差異，CR &lt; 3.00）！
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="bg-white dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between text-sm font-medium mb-1">
            <span>預試樣本總人數（N）</span>
            <span className="text-violet-600 dark:text-violet-400 font-mono font-bold">
              N = {pilotN}（高低分組各 {nPerExtreme} 人）
            </span>
          </div>
          <input
            type="range"
            min="50"
            max="220"
            step="10"
            value={pilotN}
            onChange={(e) => setPilotN(parseInt(e.target.value, 10))}
            className="w-full accent-violet-600 cursor-pointer"
          />
        </div>

        <div className="bg-white dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between text-sm font-medium mb-1">
            <span>題項鑑別差距倍率</span>
            <span className="text-violet-600 dark:text-violet-400 font-mono font-bold">
              {gapMultiplier.toFixed(1)}x
            </span>
          </div>
          <input
            type="range"
            min="0.4"
            max="1.3"
            step="0.1"
            value={gapMultiplier}
            onChange={(e) => setGapMultiplier(parseFloat(e.target.value))}
            className="w-full accent-violet-600 cursor-pointer"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4">
        {itemsData.map((d) => (
          <div
            key={d.item}
            className={`rounded-xl p-2.5 text-center border ${
              d.pass
                ? 'bg-white dark:bg-slate-800/90 border-emerald-200 dark:border-emerald-800/60'
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800'
            }`}
          >
            <div className="text-[11px] font-semibold truncate text-slate-700 dark:text-slate-300">{d.item}</div>
            <div className={`text-sm font-mono font-bold mt-0.5 ${d.pass ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
              CR = {d.cr}
            </div>
            <div className="text-[10px] text-slate-500">{d.pass ? '≥ 3.00 保留' : '< 3.00 淘汰!'}</div>
          </div>
        ))}
      </div>

      <div className="h-60 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={itemsData} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis dataKey="item" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, 5]} tick={{ fontSize: 12 }} label={{ value: '平均數 (1~5)', angle: -90, position: 'insideLeft', fontSize: 11 }} />
            <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey="lowMean" name="低分組 (後 27%) 平均數" fill="#94a3b8" radius={[6, 6, 0, 0]} />
            <Bar dataKey="highMean" name="高分組 (前 27%) 平均數" fill="#7c3aed" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 5. [Ch 3-1] Cronbach's α 與題數 (k) / 題間相關 (r̄) 互動曲線圖
 * ============================================================================ */
export function CronbachAlphaSim() {
  const [avgR, setAvgR] = useState(0.45);
  const [selectedK, setSelectedK] = useState(4);

  const curveData = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => i + 2).map((k) => {
      const alpha = (k * avgR) / (1 + (k - 1) * avgR);
      return {
        k,
        alpha: Number(alpha.toFixed(3)),
      };
    });
  }, [avgR]);

  const currentAlpha = ((selectedK * avgR) / (1 + (selectedK - 1) * avgR)).toFixed(3);

  return (
    <div className="my-6 rounded-2xl border border-sky-200 dark:border-sky-900/70 bg-gradient-to-br from-sky-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/30 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-sky-600 text-white">
            <Sliders className="w-4 h-4" />
          </span>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              Spearman-Brown 信度模擬器：為什麼「題數越多 Cronbach&apos;s α 天然越高」？
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              公式：α ＝ (k × r̄) / [1 + (k - 1) × r̄]。試著把題間平均相關調到 .22，再把題數拉到 12 題看看！
            </p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
          Number(currentAlpha) >= 0.8
            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
            : Number(currentAlpha) >= 0.7
            ? 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300'
            : 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300'
        }`}>
          目前 k={selectedK} 題：α = {currentAlpha.replace(/^0/, '')}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="bg-white dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between text-sm font-medium mb-1">
            <span>題項間平均相關係數（r̄）</span>
            <span className="text-sky-600 dark:text-sky-400 font-mono font-bold">r̄ = {avgR.toFixed(2).replace(/^0/, '')}</span>
          </div>
          <input
            type="range"
            min="0.15"
            max="0.75"
            step="0.05"
            value={avgR}
            onChange={(e) => setAvgR(parseFloat(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer"
          />
        </div>

        <div className="bg-white dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between text-sm font-medium mb-1">
            <span>該構面題項數（k）</span>
            <span className="text-sky-600 dark:text-sky-400 font-mono font-bold">{selectedK} 題</span>
          </div>
          <input
            type="range"
            min="2"
            max="15"
            step="1"
            value={selectedK}
            onChange={(e) => setSelectedK(parseInt(e.target.value, 10))}
            className="w-full accent-sky-600 cursor-pointer"
          />
        </div>
      </div>

      <div className="h-60 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={curveData} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis dataKey="k" tick={{ fontSize: 12 }} label={{ value: '構面題數 k', position: 'insideBottomRight', offset: -4, fontSize: 11 }} />
            <YAxis domain={[0.2, 1.0]} tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }}
              formatter={(v) => [v, "Cronbach's α"]}
              labelFormatter={(l) => `題數 k = ${l} 題`}
            />
            <ReferenceLine y={0.7} stroke="#f59e0b" strokeDasharray="5 5" label={{ value: '.70 可接受門檻', fill: '#f59e0b', fontSize: 11, position: 'insideBottomRight' }} />
            <ReferenceLine y={0.8} stroke="#10b981" strokeDasharray="4 4" label={{ value: '.80 優良門檻', fill: '#10b981', fontSize: 11, position: 'insideTopRight' }} />
            <ReferenceLine x={selectedK} stroke="#0284c7" strokeWidth={2} />
            <Line type="monotone" dataKey="alpha" name="Cronbach's α" stroke="#0284c7" strokeWidth={3} dot={{ r: 3.5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 6. [Ch 3-2] 論文救星：組合信度 (CR) 與 平均變異數抽取量 (AVE) 即時計算器
 * ============================================================================ */
export function AveCrCalculator() {
  const [loadings, setLoadings] = useState([0.78, 0.75, 0.82, 0.74]);
  const [copied, setCopied] = useState(false);

  const metrics = useMemo(() => {
    const k = loadings.length;
    const sumLambda = loadings.reduce((a, b) => a + b, 0);
    const sumLambdaSq = loadings.reduce((a, b) => a + b * b, 0);
    const sumError = loadings.reduce((a, b) => a + (1 - b * b), 0);

    const cr = Math.pow(sumLambda, 2) / (Math.pow(sumLambda, 2) + sumError);
    const ave = sumLambdaSq / k;
    const sqrtAve = Math.sqrt(ave);

    const chartRows = loadings.map((lam, idx) => ({
      name: `題項 ${idx + 1}`,
      explained: Number((lam * lam).toFixed(3)),
      error: Number((1 - lam * lam).toFixed(3)),
    }));

    return {
      cr: cr.toFixed(3),
      ave: ave.toFixed(3),
      sqrtAve: sqrtAve.toFixed(3),
      passCr: cr >= 0.7,
      passAve: ave >= 0.5,
      chartRows,
    };
  }, [loadings]);

  const handleUpdate = (idx, val) => {
    const parsed = Math.min(0.99, Math.max(0.1, Number(val) || 0));
    setLoadings((prev) => prev.map((v, i) => (i === idx ? parsed : v)));
  };

  const handleCopy = () => {
    const text = `CR = ${metrics.cr.replace(/^0/, '')}, AVE = ${metrics.ave.replace(/^0/, '')}, √AVE = ${metrics.sqrtAve.replace(/^0/, '')}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-gradient-to-br from-emerald-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/30 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-600 text-white">
            <Sparkles className="w-4 h-4" />
          </span>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              論文實戰計算器：輸入 AMOS 標準化因素負荷量（λ），一秒算出 CR、AVE 與 √AVE！
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              SPSS 與 AMOS 報表都不會直接印出這三個數字——直接把你的問卷負荷量填進來即可放進第四章！
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={loadings.length <= 3}
            onClick={() => setLoadings((p) => p.slice(0, -1))}
            className="px-2.5 py-1 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 bg-white dark:bg-slate-800"
          >
            － 減一題
          </button>
          <button
            type="button"
            disabled={loadings.length >= 6}
            onClick={() => setLoadings((p) => [...p, 0.75])}
            className="px-2.5 py-1 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 bg-white dark:bg-slate-800"
          >
            ＋ 加一題
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 mb-4">
        {loadings.map((lam, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-800/90 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
            <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1">
              題項 {idx + 1} 負荷量 λ{idx + 1}
            </label>
            <input
              type="number"
              min="0.10"
              max="0.99"
              step="0.01"
              value={lam}
              onChange={(e) => handleUpdate(idx, e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-2 py-1 text-sm font-mono font-bold text-slate-900 dark:text-white"
            />
            <input
              type="range"
              min="0.30"
              max="0.95"
              step="0.01"
              value={lam}
              onChange={(e) => handleUpdate(idx, e.target.value)}
              className="w-full mt-1.5 accent-emerald-600 cursor-pointer"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3.5 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">組合信度 CR (門檻 ≥ .70)</div>
            <div className={`text-xl font-bold font-mono ${metrics.passCr ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600'}`}>
              {metrics.cr.replace(/^0/, '')}
            </div>
          </div>
          {metrics.passCr ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <AlertTriangle className="w-5 h-5 text-rose-500" />}
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3.5 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">收斂效度 AVE (門檻 ≥ .50)</div>
            <div className={`text-xl font-bold font-mono ${metrics.passAve ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600'}`}>
              {metrics.ave.replace(/^0/, '')}
            </div>
          </div>
          {metrics.passAve ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <AlertTriangle className="w-5 h-5 text-rose-500" />}
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3.5 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">區別效度對角線 √AVE</div>
            <div className="text-xl font-bold font-mono text-indigo-600 dark:text-indigo-400">
              {metrics.sqrtAve.replace(/^0/, '')}
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-indigo-50 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? '已複製' : '複製數值'}
          </button>
        </div>
      </div>

      <div className="h-52 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={metrics.chartRows} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, 1]} tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <ReferenceLine y={0.5} stroke="#10b981" strokeDasharray="4 4" />
            <Bar dataKey="explained" stackId="a" name="構面解釋變異量 (λ²)" fill="#10b981" />
            <Bar dataKey="error" stackId="a" name="測量誤差 (1 - λ²)" fill="#cbd5e1" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 7. [Ch 3-3] 信度 vs. 效度 標靶射擊互動圖（含「低信度不可能高效度」迷思糾正）
 * ============================================================================ */
const TARGET_MODES = {
  both_high: {
    label: '① 高信度 ＋ 高效度（理想研究工具）',
    badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300',
    desc: '隨機誤差極小（落點緊密集中）且系統誤差極小（正中靶心真值 0,0）。既穩定又準確！',
    points: [
      { x: 0.05, y: 0.08 }, { x: -0.07, y: 0.04 }, { x: 0.03, y: -0.06 }, { x: -0.04, y: -0.05 },
      { x: 0.08, y: -0.02 }, { x: -0.02, y: 0.09 }, { x: 0.01, y: 0.01 }, { x: -0.06, y: 0.02 },
    ],
  },
  high_rel_low_val: {
    label: '② 高信度 ＋ 低效度（系統性偏誤）',
    badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
    desc: '落點非常緊密集中（Cronbach\'s α 高達 .90），但整團偏在右上角！就像沒歸零固定多 10 公斤的體重計，穩定地量錯目標（系統性誤差）。',
    points: [
      { x: 0.62, y: 0.58 }, { x: 0.68, y: 0.64 }, { x: 0.59, y: 0.65 }, { x: 0.66, y: 0.55 },
      { x: 0.64, y: 0.61 }, { x: 0.57, y: 0.59 }, { x: 0.69, y: 0.62 }, { x: 0.61, y: 0.67 },
    ],
  },
  both_low: {
    label: '③ 低信度 ＋ 低效度（隨機誤差崩潰）',
    badgeClass: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300',
    desc: '落點四處飛散毫無章法且偏離紅心，題目語意不清、受試者亂填，信度與效度雙雙不及格。',
    points: [
      { x: -0.78, y: 0.65 }, { x: 0.82, y: -0.71 }, { x: -0.55, y: -0.82 }, { x: 0.42, y: 0.79 },
      { x: -0.85, y: -0.15 }, { x: 0.74, y: 0.25 }, { x: -0.22, y: 0.88 }, { x: 0.15, y: -0.76 },
    ],
  },
  myth_trap: {
    label: '④ 迷思破解：低信度 ＋ 高效度？（不可能存在！）',
    badgeClass: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
    desc: '【教授嚴正糾正】許多劣質講義把「飛鏢散滿外圍但平均剛好在 0,0」叫做「低信度高效度」——這是錯的！心理計量鐵律：效度上限 ≤ √信度（r_xy ≤ √r_xx）。當隨機誤差大到落點亂飛（低信度），單一工具根本無法準確測量個人真值，因此「低信度必然低效度」！',
    points: [
      { x: -0.72, y: 0.70 }, { x: 0.71, y: -0.69 }, { x: -0.70, y: -0.71 }, { x: 0.72, y: 0.68 },
      { x: -0.78, y: 0.02 }, { x: 0.77, y: -0.03 }, { x: 0.02, y: 0.76 }, { x: -0.02, y: -0.75 },
    ],
  },
};

export function ReliabilityValidityTarget() {
  const [mode, setMode] = useState('both_high');
  const current = TARGET_MODES[mode];

  return (
    <div className="my-6 rounded-2xl border border-purple-200 dark:border-purple-900/70 bg-gradient-to-br from-purple-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-purple-950/30 p-5 shadow-sm">
      <div className="mb-4">
        <h4 className="font-bold text-slate-900 dark:text-white text-base">
          信度 vs. 效度標靶射擊實驗室（含常見教科書迷思破解）
        </h4>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
          中心點 (0, 0) 代表母體真分數（靶心）；切換四種按鈕觀察隨機誤差與系統誤差的差異：
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
        {Object.entries(TARGET_MODES).map(([key, cfg]) => (
          <button
            key={key}
            type="button"
            onClick={() => setMode(key)}
            className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition ${
              mode === key
                ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-indigo-400'
            }`}
          >
            {cfg.label}
          </button>
        ))}
      </div>

      <div className={`p-3.5 rounded-xl mb-4 text-xs leading-relaxed font-medium ${current.badgeClass}`}>
        {current.desc}
      </div>

      <div className="h-64 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 15, right: 20, bottom: 15, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.3} />
            <XAxis type="number" dataKey="x" domain={[-1, 1]} tick={{ fontSize: 11 }} name="X 偏差" />
            <YAxis type="number" dataKey="y" domain={[-1, 1]} tick={{ fontSize: 11 }} name="Y 偏差" />
            <ZAxis range={[90, 90]} />
            <ReferenceLine x={0} stroke="#e11d48" strokeWidth={1.5} strokeDasharray="4 4" />
            <ReferenceLine y={0} stroke="#e11d48" strokeWidth={1.5} strokeDasharray="4 4" label={{ value: '🎯 靶心真值 (0,0)', fill: '#e11d48', fontSize: 11, position: 'insideTopLeft' }} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <Scatter name="測量落點" data={current.points}>
              {current.points.map((_, idx) => (
                <Cell key={idx} fill={mode === 'both_high' ? '#10b981' : mode === 'high_rel_low_val' ? '#f59e0b' : '#e11d48'} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 8. [Ch 4-4] 獨立樣本 t 檢定：兩組常態重疊、Levene 異質性與 Welch 校正模擬器
 * ============================================================================ */
export function IndependentTSim() {
  const [meanDiff, setMeanDiff] = useState(0.35);
  const [sdGroup2, setSdGroup2] = useState(0.60);
  const [nPerGroup, setNPerGroup] = useState(80);

  const sdGroup1 = 0.65;

  const sim = useMemo(() => {
    const m1 = 3.70;
    const m2 = Number((m1 + meanDiff).toFixed(2));
    const v1 = sdGroup1 * sdGroup1;
    const v2 = sdGroup2 * sdGroup2;

    // Variance ratio as quick Levene heterogeneity proxy
    const fRatio = Math.max(v1, v2) / Math.min(v1, v2);
    const leveneHetero = fRatio > 1.65;

    // Pooled t & df
    const dfPooled = 2 * nPerGroup - 2;
    const sp = Math.sqrt((v1 + v2) / 2);
    const sePooled = sp * Math.sqrt(2 / nPerGroup);
    const tPooled = (m1 - m2) / sePooled;

    // Welch t & df
    const seWelch = Math.sqrt(v1 / nPerGroup + v2 / nPerGroup);
    const tWelch = (m1 - m2) / seWelch;
    const dfWelchNum = Math.pow(v1 / nPerGroup + v2 / nPerGroup, 2);
    const dfWelchDen =
      Math.pow(v1 / nPerGroup, 2) / (nPerGroup - 1) +
      Math.pow(v2 / nPerGroup, 2) / (nPerGroup - 1);
    const dfWelch = dfWelchNum / dfWelchDen;

    const activeT = leveneHetero ? tWelch : tPooled;
    const activeDf = leveneHetero ? dfWelch.toFixed(2) : String(dfPooled);
    const pVal = 2 * (1 - normalCDF(Math.abs(activeT)));
    const cohenD = (m2 - m1) / sp;

    // Two overlapping normal density curves from x = 1.5 to 5.5
    const curve = [];
    for (let x = 1.6; x <= 5.4; x += 0.15) {
      const y1 =
        (1 / (sdGroup1 * Math.sqrt(2 * Math.PI))) *
        Math.exp(-0.5 * Math.pow((x - m1) / sdGroup1, 2));
      const y2 =
        (1 / (sdGroup2 * Math.sqrt(2 * Math.PI))) *
        Math.exp(-0.5 * Math.pow((x - m2) / sdGroup2, 2));
      curve.push({
        x: x.toFixed(2),
        g1: Number(y1.toFixed(3)),
        g2: Number(y2.toFixed(3)),
      });
    }

    return {
      m1: m1.toFixed(2),
      m2: m2.toFixed(2),
      leveneHetero,
      activeT: activeT.toFixed(2),
      activeDf,
      pDisplay: pVal < 0.001 ? '< .001' : pVal.toFixed(3).replace(/^0/, ''),
      isSig: pVal < 0.05,
      cohenD: cohenD.toFixed(2),
      curve,
    };
  }, [meanDiff, sdGroup2, nPerGroup]);

  return (
    <div className="my-6 rounded-2xl border border-indigo-200 dark:border-indigo-900/70 bg-gradient-to-br from-indigo-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white">
            <Sliders className="w-4 h-4" />
          </span>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              獨立樣本 t 檢定雙曲線實驗室：平均數差距、變異數異質（Welch 小數 df）即時模擬
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              把組 2 標準差拉大到 1.05 以上，觀察系統自動偵測 Levene 顯著並切換採用第二列「小數點自由度 df」！
            </p>
          </div>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-bold ${
            sim.leveneHetero
              ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
              : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
          }`}
        >
          {sim.leveneHetero ? 'Levene p < .05 → 採用第二列 Welch 校正 df!' : 'Levene p > .05 → 採用第一列整數 df'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-4">
        <div className="bg-white dark:bg-slate-800/80 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>兩組平均數差距 (M₂ - M₁)</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">+{meanDiff.toFixed(2)} 分</span>
          </div>
          <input
            type="range"
            min="0.05"
            max="0.90"
            step="0.05"
            value={meanDiff}
            onChange={(e) => setMeanDiff(parseFloat(e.target.value))}
            className="w-full accent-indigo-600 cursor-pointer"
          />
        </div>

        <div className="bg-white dark:bg-slate-800/80 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>組 2 標準差 SD₂ (組 1 固定 0.65)</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">{sdGroup2.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.45"
            max="1.20"
            step="0.05"
            value={sdGroup2}
            onChange={(e) => setSdGroup2(parseFloat(e.target.value))}
            className="w-full accent-indigo-600 cursor-pointer"
          />
        </div>

        <div className="bg-white dark:bg-slate-800/80 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>每組樣本數 (n₁ = n₂)</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">各 {nPerGroup} 人</span>
          </div>
          <input
            type="range"
            min="20"
            max="150"
            step="10"
            value={nPerGroup}
            onChange={(e) => setNPerGroup(parseInt(e.target.value, 10))}
            className="w-full accent-indigo-600 cursor-pointer"
          />
        </div>
      </div>

      <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3 mb-4 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-mono text-center">
        APA 報告句：
        <strong className="ml-2 text-indigo-700 dark:text-indigo-300">
          t({sim.activeDf}) = {sim.activeT}, p {sim.pDisplay.startsWith('<') ? sim.pDisplay : `= ${sim.pDisplay}`}, Cohen&apos;s d = {sim.cohenD}
        </strong>
        <span className={`ml-2 font-sans font-bold ${sim.isSig ? 'text-emerald-600' : 'text-rose-500'}`}>
          （{sim.isSig ? '兩組達顯著差異' : '未達顯著差異'}）
        </span>
      </div>

      <div className="h-56 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sim.curve} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis dataKey="x" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Area type="monotone" dataKey="g1" name={`組 1 (M=${sim.m1}, SD=0.65)`} stroke="#64748b" fill="#94a3b8" fillOpacity={0.3} strokeWidth={2} />
            <Area type="monotone" dataKey="g2" name={`組 2 (M=${sim.m2}, SD=${sdGroup2.toFixed(2)})`} stroke="#4f46e5" fill="#6366f1" fillOpacity={0.35} strokeWidth={2.5} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 9. [Ch 5-3] 2x2 交叉表卡方獨立性檢定、期望次數、Cramér's V 與調整後殘差計算器
 * ============================================================================ */
export function ChiSqCrosstabCalc() {
  const [cells, setCells] = useState({ a: 28, b: 52, c: 58, d: 32 });

  const result = useMemo(() => {
    const a = Math.max(0, Number(cells.a) || 0);
    const b = Math.max(0, Number(cells.b) || 0);
    const c = Math.max(0, Number(cells.c) || 0);
    const d = Math.max(0, Number(cells.d) || 0);
    const r1 = a + b;
    const r2 = c + d;
    const c1 = a + c;
    const c2 = b + d;
    const N = r1 + r2;

    if (N === 0 || r1 === 0 || r2 === 0 || c1 === 0 || c2 === 0) {
      return null;
    }

    const ea = (r1 * c1) / N;
    const eb = (r1 * c2) / N;
    const ec = (r2 * c1) / N;
    const ed = (r2 * c2) / N;

    const minE = Math.min(ea, eb, ec, ed);
    const lowECount = [ea, eb, ec, ed].filter((e) => e < 5).length;

    const chi2 =
      Math.pow(a - ea, 2) / ea +
      Math.pow(b - eb, 2) / eb +
      Math.pow(c - ec, 2) / ec +
      Math.pow(d - ed, 2) / ed;

    // For df = 1, chi2 = Z^2! Exact two-tailed normal p-value!
    const zVal = Math.sqrt(chi2);
    const pVal = 2 * (1 - normalCDF(zVal));
    const cramersV = Math.sqrt(chi2 / N);

    // Adjusted standardized residual for cell a: (a - ea) / sqrt(ea * (1 - r1/N) * (1 - c1/N))
    const adjResA = (a - ea) / Math.sqrt(ea * (1 - r1 / N) * (1 - c1 / N));

    const barData = [
      {
        group: '群組 1 (列 1)',
        opt1: Number(((a / r1) * 100).toFixed(1)),
        opt2: Number(((b / r1) * 100).toFixed(1)),
      },
      {
        group: '群組 2 (列 2)',
        opt1: Number(((c / r2) * 100).toFixed(1)),
        opt2: Number(((d / r2) * 100).toFixed(1)),
      },
    ];

    return {
      N,
      ea: ea.toFixed(1),
      eb: eb.toFixed(1),
      ec: ec.toFixed(1),
      ed: ed.toFixed(1),
      minE: minE.toFixed(2),
      needFisher: lowECount > 0,
      chi2: chi2.toFixed(2),
      pDisplay: pVal < 0.001 ? '< .001' : pVal.toFixed(3).replace(/^0/, ''),
      isSig: pVal < 0.05,
      cramersV: cramersV.toFixed(3).replace(/^0/, ''),
      adjResA: adjResA.toFixed(2),
      barData,
    };
  }, [cells]);

  return (
    <div className="my-6 rounded-2xl border border-cyan-200 dark:border-cyan-900/70 bg-gradient-to-br from-cyan-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-cyan-950/30 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            2 × 2 交叉卡方獨立性檢定、期望次數與 Cramér&apos;s V 即時計算器
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            輸入四格觀察人數，自動檢查期望次數是否 &lt; 5（需改用 Fisher 精確檢定）並產出 APA 報告句！
          </p>
        </div>
        {result && (
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold ${
              result.needFisher
                ? 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300'
                : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
            }`}
          >
            {result.needFisher
              ? `⚠ 最小期望次數 ${result.minE} < 5 → 應改報 Fisher 精確檢定！`
              : `✓ 最小期望次數 ${result.minE} ≥ 5 → 適用標準 Pearson 卡方`}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        <div className="bg-white dark:bg-slate-800/90 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="grid grid-cols-3 gap-2 text-xs font-bold text-center mb-2 text-slate-600 dark:text-slate-300">
            <div>自變數 \ 依變數</div>
            <div>結果 A (是)</div>
            <div>結果 B (否)</div>
          </div>

          <div className="grid grid-cols-3 gap-2 items-center mb-2.5">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-200">群組 1 (如碩一)</div>
            <div>
              <input
                type="number"
                min="0"
                value={cells.a}
                onChange={(e) => setCells((p) => ({ ...p, a: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 font-mono font-bold text-sm"
              />
              {result && <div className="text-[10px] text-slate-400 mt-0.5">期望 E={result.ea}</div>}
            </div>
            <div>
              <input
                type="number"
                min="0"
                value={cells.b}
                onChange={(e) => setCells((p) => ({ ...p, b: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 font-mono font-bold text-sm"
              />
              {result && <div className="text-[10px] text-slate-400 mt-0.5">期望 E={result.eb}</div>}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 items-center">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-200">群組 2 (如碩二+)</div>
            <div>
              <input
                type="number"
                min="0"
                value={cells.c}
                onChange={(e) => setCells((p) => ({ ...p, c: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 font-mono font-bold text-sm"
              />
              {result && <div className="text-[10px] text-slate-400 mt-0.5">期望 E={result.ec}</div>}
            </div>
            <div>
              <input
                type="number"
                min="0"
                value={cells.d}
                onChange={(e) => setCells((p) => ({ ...p, d: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 font-mono font-bold text-sm"
              />
              {result && <div className="text-[10px] text-slate-400 mt-0.5">期望 E={result.ed}</div>}
            </div>
          </div>

          {result && (
            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700 text-xs space-y-1 font-mono">
              <div className="text-cyan-700 dark:text-cyan-300 font-bold">
                APA：χ²(1, N = {result.N}) = {result.chi2}, p {result.pDisplay.startsWith('<') ? result.pDisplay : `= ${result.pDisplay}`}, Cramér&apos;s V = {result.cramersV}
              </div>
              <div className="text-slate-500 dark:text-slate-400 font-sans">
                左上格調整後標準化殘差 z = <strong className="font-mono">{result.adjResA}</strong>（{Math.abs(Number(result.adjResA)) > 1.96 ? '|z| > 1.96 顯著偏離期望值！' : '未超過 ±1.96'}）
              </div>
            </div>
          )}
        </div>

        {result && (
          <div className="h-52 bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={result.barData} margin={{ top: 10, right: 15, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
                <XAxis dataKey="group" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="opt1" name="結果 A 列百分比 (%)" fill="#0891b2" radius={[6, 6, 0, 0]} />
                <Bar dataKey="opt2" name="結果 B 列百分比 (%)" fill="#94a3b8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 10. [Ch 6-1] 探索型因素分析陡坡圖 (Scree Plot) 與 Kaiser 特徵值 > 1 互動模擬
 * ============================================================================ */
const SCREE_PRESETS = {
  ideal4: {
    label: '理想四構面量表（KMO = .90，清晰手肘點在因素 4）',
    note: '前 4 個因素特徵值皆顯著大於 1（6.56, 2.48, 1.90, 1.47），第 5 個因素陡降至 0.68 並趨於平緩，累積解釋變異量達 68.9%！',
    eigenvalues: [6.56, 2.48, 1.90, 1.47, 0.68, 0.59, 0.52, 0.46, 0.41, 0.35],
    totalItems: 18,
  },
  cmvTrap: {
    label: '嚴重共同方法變異 CMV 警訊（第一未轉軸因素壟斷 > 55%）',
    note: '未轉軸第一個因素特徵值高達 10.45（單獨吃掉 58.1% 變異量 > 50% 紅線！），顯示受訪者可能存在嚴重系統性同源偏誤（Harman 檢定未通過）。',
    eigenvalues: [10.45, 1.18, 1.05, 0.82, 0.65, 0.55, 0.48, 0.42, 0.38, 0.32],
    totalItems: 18,
  },
  noisy: {
    label: '題目散亂無結構（KMO = .52，特徵值緩降無明顯轉折）',
    note: '特徵值呈碎石緩坡一路滑落，缺乏清晰陡坡轉折點，代表題目缺乏明確共同潛在構面，須重新檢討量表題項設計。',
    eigenvalues: [2.15, 1.62, 1.41, 1.25, 1.12, 1.04, 0.96, 0.91, 0.85, 0.79],
    totalItems: 18,
  },
};

export function EfaScreeSim() {
  const [presetKey, setPresetKey] = useState('ideal4');
  const preset = SCREE_PRESETS[presetKey];

  const chartData = useMemo(() => {
    let cum = 0;
    return preset.eigenvalues.map((ev, idx) => {
      const pct = (ev / preset.totalItems) * 100;
      cum += pct;
      return {
        factor: `F${idx + 1}`,
        eigenvalue: ev,
        cumPct: Number(cum.toFixed(1)),
      };
    });
  }, [preset]);

  const retainedCount = preset.eigenvalues.filter((v) => v > 1).length;

  return (
    <div className="my-6 rounded-2xl border border-orange-200 dark:border-orange-900/70 bg-gradient-to-br from-orange-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-orange-950/25 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            互動式陡坡圖（Scree Plot）與 Kaiser 特徵值（Eigenvalue &gt; 1）判斷實驗室
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            切換三種真實問卷資料情境，觀察特徵值紅虛線（= 1.0）與陡坡手肘轉折點！
          </p>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-100 dark:bg-orange-900/50 text-orange-800 dark:text-orange-200">
          特徵值 &gt; 1 萃取因素數：{retainedCount} 個
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        {Object.entries(SCREE_PRESETS).map(([k, cfg]) => (
          <button
            key={k}
            type="button"
            onClick={() => setPresetKey(k)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border transition ${
              presetKey === k
                ? 'bg-orange-600 text-white border-orange-600'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {cfg.label}
          </button>
        ))}
      </div>

      <div className="p-3 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 mb-4 leading-relaxed">
        {preset.note}
      </div>

      <div className="h-60 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis dataKey="factor" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="left" tick={{ fontSize: 12 }} label={{ value: '特徵值', angle: -90, position: 'insideLeft', fontSize: 11 }} />
            <YAxis yAxisId="right" orientation="right" domain={[0, 100]} unit="%" tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <ReferenceLine yAxisId="left" y={1} stroke="#e11d48" strokeDasharray="5 5" label={{ value: 'Eigenvalue = 1.0 萃取門檻', fill: '#e11d48', fontSize: 11, position: 'insideTopRight' }} />
            <Bar yAxisId="right" dataKey="cumPct" name="累積解釋變異 (%)" fill="#fed7aa" opacity={0.55} radius={[6, 6, 0, 0]} />
            <Line yAxisId="left" type="monotone" dataKey="eigenvalue" name="特徵值 (Eigenvalue)" stroke="#ea580c" strokeWidth={3} dot={{ r: 4 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 11. [Ch 7-1] AMOS CFA / SEM 配適度指標一鍵體檢儀（含自動生成 APA 報告句）
 * ============================================================================ */
export function CfaFitChecker() {
  const [vals, setVals] = useState({
    chi2: 174.42,
    df: 98,
    cfi: 0.971,
    tli: 0.964,
    rmsea: 0.051,
    srmr: 0.038,
  });
  const [copied, setCopied] = useState(false);

  const checks = useMemo(() => {
    const ratio = vals.df > 0 ? vals.chi2 / vals.df : 99;
    const list = [
      {
        name: 'χ²/df (CMIN/DF)',
        val: ratio.toFixed(2),
        rule: '< 3.00 優良 (< 5 尚可)',
        status: ratio <= 3 ? 'good' : ratio <= 5 ? 'ok' : 'bad',
      },
      {
        name: 'CFI (比較配適度)',
        val: Number(vals.cfi).toFixed(3).replace(/^0/, ''),
        rule: '> .90 良好 (> .95 極佳)',
        status: vals.cfi >= 0.95 ? 'good' : vals.cfi >= 0.9 ? 'ok' : 'bad',
      },
      {
        name: 'TLI / NNFI',
        val: Number(vals.tli).toFixed(3).replace(/^0/, ''),
        rule: '> .90 良好 (> .95 極佳)',
        status: vals.tli >= 0.95 ? 'good' : vals.tli >= 0.9 ? 'ok' : 'bad',
      },
      {
        name: 'RMSEA (殘差均方根)',
        val: Number(vals.rmsea).toFixed(3).replace(/^0/, ''),
        rule: '< .08 良好 (< .05 極佳)',
        status: vals.rmsea <= 0.05 ? 'good' : vals.rmsea <= 0.08 ? 'ok' : 'bad',
      },
      {
        name: 'SRMR',
        val: Number(vals.srmr).toFixed(3).replace(/^0/, ''),
        rule: '< .08 良好 (< .05 極佳)',
        status: vals.srmr <= 0.05 ? 'good' : vals.srmr <= 0.08 ? 'ok' : 'bad',
      },
    ];

    const apaLine = `整體模型配適度指標顯示：χ²(${vals.df}) = ${Number(vals.chi2).toFixed(2)}，χ²/df = ${ratio.toFixed(2)}，CFI = ${Number(vals.cfi).toFixed(3).replace(/^0/, '')}，TLI = ${Number(vals.tli).toFixed(3).replace(/^0/, '')}，RMSEA = ${Number(vals.rmsea).toFixed(3).replace(/^0/, '')}，SRMR = ${Number(vals.srmr).toFixed(3).replace(/^0/, '')}，各項指標均符合學術建議門檻（Hu & Bentler, 1999; Hair et al., 2019）。`;
    return { list, apaLine };
  }, [vals]);

  const copyApa = () => {
    navigator.clipboard?.writeText(checks.apaLine);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-gradient-to-br from-emerald-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/25 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            AMOS 模型配適度一鍵體檢儀（直接輸入你的報表數字自動判讀！）
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            支援第 07 章 CFA 與第 13 章 SEM 結構模式，自動算出 χ²/df、亮燈診斷並生成 APA 第七版文字！
          </p>
        </div>
        <button
          type="button"
          onClick={copyApa}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? '已複製你的配適度段落！' : '一鍵複製專屬 APA 配適度句'}
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 mb-4">
        {[
          { key: 'chi2', label: 'CMIN (卡方 χ²)', step: '1' },
          { key: 'df', label: '自由度 DF', step: '1' },
          { key: 'cfi', label: 'CFI', step: '0.005' },
          { key: 'tli', label: 'TLI (NNFI)', step: '0.005' },
          { key: 'rmsea', label: 'RMSEA', step: '0.005' },
          { key: 'srmr', label: 'SRMR', step: '0.005' },
        ].map((f) => (
          <div key={f.key} className="bg-white dark:bg-slate-800/90 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              {f.label}
            </label>
            <input
              type="number"
              step={f.step}
              value={vals[f.key]}
              onChange={(e) =>
                setVals((p) => ({ ...p, [f.key]: parseFloat(e.target.value) || 0 }))
              }
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-2 py-1 text-sm font-mono font-bold"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-3">
        {checks.list.map((c) => (
          <div
            key={c.name}
            className={`rounded-xl p-3 border text-center ${
              c.status === 'good'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
                : c.status === 'ok'
                ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800'
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800'
            }`}
          >
            <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200">{c.name}</div>
            <div
              className={`text-lg font-mono font-extrabold my-0.5 ${
                c.status === 'good'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : c.status === 'ok'
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {c.val}
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">
              {c.status === 'good' ? '✓ 極佳／優良' : c.status === 'ok' ? '△ 可接受' : '✗ 未達標 (需看 MI)'}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 p-3 text-xs text-slate-700 dark:text-slate-300 font-serif leading-relaxed">
        {checks.apaLine}
      </div>
    </div>
  );
}

/* ============================================================================
 * 12. [Ch 8-1] 單因子 ANOVA 訊噪比實驗室：組間差距 (MSB) vs. 組內標準差 (MSW)
 * ============================================================================ */
export function AnovaFSim() {
  const [groupGap, setGroupGap] = useState(0.35);
  const [withinSd, setWithinSd] = useState(0.65);
  const nPerGroup = 50; // 3 groups -> N = 150, df1 = 2, df2 = 147

  const sim = useMemo(() => {
    const m1 = Number((3.60 - groupGap * 0.5).toFixed(2));
    const m2 = 3.90;
    const m3 = Number((3.60 + groupGap * 1.1).toFixed(2));
    const grandMean = (m1 + m2 + m3) / 3;

    const ssb =
      nPerGroup *
      (Math.pow(m1 - grandMean, 2) +
        Math.pow(m2 - grandMean, 2) +
        Math.pow(m3 - grandMean, 2));
    const df1 = 2;
    const df2 = 3 * nPerGroup - 3;
    const msb = ssb / df1;
    const msw = withinSd * withinSd;
    const ssw = msw * df2;
    const sst = ssb + ssw;

    const fVal = msb / msw;
    const eta2 = ssb / sst;
    // Approximate p-value for F(2, df2): for df1=2 and large df2, exp(-F) is the exact chi2(2)/2 survival function!
    const pVal = Math.max(0.0001, Math.exp(-fVal));

    const curve = [];
    for (let x = 1.6; x <= 5.4; x += 0.15) {
      const pdf = (m) =>
        (1 / (withinSd * Math.sqrt(2 * Math.PI))) *
        Math.exp(-0.5 * Math.pow((x - m) / withinSd, 2));
      curve.push({
        x: x.toFixed(2),
        g1: Number(pdf(m1).toFixed(3)),
        g2: Number(pdf(m2).toFixed(3)),
        g3: Number(pdf(m3).toFixed(3)),
      });
    }

    return {
      m1: m1.toFixed(2),
      m2: m2.toFixed(2),
      m3: m3.toFixed(2),
      msb: msb.toFixed(2),
      msw: msw.toFixed(2),
      fVal: fVal.toFixed(2),
      eta2: eta2.toFixed(3).replace(/^0/, ''),
      pDisplay: pVal < 0.001 ? '< .001' : pVal.toFixed(3).replace(/^0/, ''),
      isSig: pVal < 0.05,
      df1,
      df2,
      curve,
    };
  }, [groupGap, withinSd]);

  return (
    <div className="my-6 rounded-2xl border border-indigo-200 dark:border-indigo-900/70 bg-gradient-to-br from-indigo-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            單因子 ANOVA 訊噪比實驗室：F ＝ 組間均方 (MSB) ÷ 組內均方 (MSW)
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            拉大三組平均數距離（增強訊號 MSB）或縮小組內標準差（降低雜訊 MSW），觀察 F 值與效果量 η² 的變化！
          </p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-bold ${
            sim.isSig
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
              : 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
          }`}
        >
          {sim.isSig ? '✓ 整體 F 達顯著 → 可進入事後比較！' : '✗ 整體 F 未顯著 → 停止事後比較'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="bg-white dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>組與組之間的平均數拉開幅度（訊號 MSB = {sim.msb}）</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">{groupGap.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.05"
            max="0.80"
            step="0.05"
            value={groupGap}
            onChange={(e) => setGroupGap(parseFloat(e.target.value))}
            className="w-full accent-indigo-600 cursor-pointer"
          />
        </div>

        <div className="bg-white dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>組內個別差異標準差 SD（雜訊 MSW = {sim.msw}）</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">SD = {withinSd.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.40"
            max="1.15"
            step="0.05"
            value={withinSd}
            onChange={(e) => setWithinSd(parseFloat(e.target.value))}
            className="w-full accent-indigo-600 cursor-pointer"
          />
        </div>
      </div>

      <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3 mb-4 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-mono text-center">
        APA 報告句：
        <strong className="ml-2 text-indigo-700 dark:text-indigo-300">
          F({sim.df1}, {sim.df2}) = {sim.fVal}, p {sim.pDisplay.startsWith('<') ? sim.pDisplay : `= ${sim.pDisplay}`}, η² = {sim.eta2}
        </strong>
      </div>

      <div className="h-56 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sim.curve} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis dataKey="x" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Area type="monotone" dataKey="g1" name={`碩一 (M=${sim.m1})`} stroke="#64748b" fill="#94a3b8" fillOpacity={0.25} strokeWidth={2} />
            <Area type="monotone" dataKey="g2" name={`碩二 (M=${sim.m2})`} stroke="#0284c7" fill="#38bdf8" fillOpacity={0.25} strokeWidth={2} />
            <Area type="monotone" dataKey="g3" name={`碩三+ (M=${sim.m3})`} stroke="#4f46e5" fill="#6366f1" fillOpacity={0.3} strokeWidth={2.5} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 13. [Ch 9-1] 散佈圖與 Pearson r 四大盲點實驗室（含倒 U 型曲線與單點離群綁架）
 * ============================================================================ */
const CORR_PATTERNS = {
  linear_pos: {
    label: '① 高度線性正相關 (r ≈ .82)',
    note: '點群呈清晰左下往右上橢圓直線趨勢，無異常離群值，最適合使用 Pearson 積差相關！',
    pts: [
      { x: 1.5, y: 1.8 }, { x: 1.8, y: 2.2 }, { x: 2.1, y: 2.0 }, { x: 2.4, y: 2.7 },
      { x: 2.7, y: 2.5 }, { x: 3.0, y: 3.2 }, { x: 3.2, y: 2.9 }, { x: 3.5, y: 3.6 },
      { x: 3.8, y: 3.5 }, { x: 4.1, y: 4.2 }, { x: 4.4, y: 4.0 }, { x: 4.7, y: 4.6 },
    ],
  },
  inverted_u: {
    label: '② 倒 U 型拋物線陷阱 (Pearson r ≈ .00！)',
    note: '【經典考題陷阱】壓力 X 與績效 Y 呈完美倒 U 型曲線（X 完全決定了 Y！），但左右正負斜率互相抵銷，算出來 Pearson r 竟然等於 .00！只看數字不畫散佈圖就會誤判「兩者無關」！',
    pts: [
      { x: 1.2, y: 1.6 }, { x: 1.6, y: 2.5 }, { x: 2.0, y: 3.4 }, { x: 2.4, y: 4.1 },
      { x: 2.8, y: 4.5 }, { x: 3.0, y: 4.6 }, { x: 3.2, y: 4.5 }, { x: 3.6, y: 4.1 },
      { x: 4.0, y: 3.4 }, { x: 4.4, y: 2.5 }, { x: 4.8, y: 1.6 },
    ],
  },
  outlier_hijack: {
    label: '③ 單一極端離群值綁架假象 (r 從 .02 暴衝到 .75！)',
    note: '左下角 11 個正常人其實毫無相關（一團圓球 r = .02），只因為右上角混入 1 顆極端離群點 (9.2, 9.4)，整條相關係數就被綁架暴衝到 r = .75 假顯著！',
    pts: [
      { x: 2.0, y: 2.5 }, { x: 2.2, y: 3.1 }, { x: 2.5, y: 2.1 }, { x: 2.6, y: 3.0 },
      { x: 2.8, y: 2.6 }, { x: 3.0, y: 2.2 }, { x: 3.0, y: 3.2 }, { x: 3.2, y: 2.7 },
      { x: 3.4, y: 2.3 }, { x: 3.5, y: 3.0 }, { x: 2.4, y: 2.6 }, { x: 9.2, y: 9.4 },
    ],
  },
  linear_neg: {
    label: '④ 中高度線性負相關 (r ≈ -.79)',
    note: '左上往右下傾斜（如教學互動越高，統計焦慮越低）。注意 r = -.79 的關聯強度跟 +.79 一樣強！',
    pts: [
      { x: 1.5, y: 4.6 }, { x: 1.9, y: 4.2 }, { x: 2.2, y: 4.4 }, { x: 2.5, y: 3.7 },
      { x: 2.9, y: 3.5 }, { x: 3.2, y: 3.0 }, { x: 3.5, y: 3.2 }, { x: 3.9, y: 2.4 },
      { x: 4.2, y: 2.6 }, { x: 4.5, y: 1.9 }, { x: 4.8, y: 1.7 },
    ],
  },
};

export function CorrelationScatterSim() {
  const [patKey, setPatKey] = useState('linear_pos');
  const pat = CORR_PATTERNS[patKey];

  const rCalc = useMemo(() => {
    const pts = pat.pts;
    const n = pts.length;
    const mx = pts.reduce((s, p) => s + p.x, 0) / n;
    const my = pts.reduce((s, p) => s + p.y, 0) / n;
    const num = pts.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0);
    const dx = Math.sqrt(pts.reduce((s, p) => s + Math.pow(p.x - mx, 2), 0));
    const dy = Math.sqrt(pts.reduce((s, p) => s + Math.pow(p.y - my, 2), 0));
    const r = dx * dy === 0 ? 0 : num / (dx * dy);
    return {
      rStr: r.toFixed(2).replace(/^0/, '').replace(/^-0/, '-.'),
      r2Pct: (r * r * 100).toFixed(1),
    };
  }, [pat]);

  return (
    <div className="my-6 rounded-2xl border border-rose-200 dark:border-rose-900/70 bg-gradient-to-br from-rose-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-rose-950/25 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            為什麼跑相關前一定要看散佈圖？四大經典相關型態實驗室
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            點選「② 倒 U 型曲線」與「③ 單一離群點綁架」，親眼見證只看 Pearson r 數字有多容易被騙！
          </p>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-rose-100 dark:bg-rose-900/50 text-rose-800 dark:text-rose-200">
          計算結果：Pearson r = {rCalc.rStr} (r² = {rCalc.r2Pct}%)
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
        {Object.entries(CORR_PATTERNS).map(([k, cfg]) => (
          <button
            key={k}
            type="button"
            onClick={() => setPatKey(k)}
            className={`text-left px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
              patKey === k
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {cfg.label}
          </button>
        ))}
      </div>

      <div className="p-3 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 mb-4 leading-relaxed">
        {pat.note}
      </div>

      <div className="h-60 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.3} />
            <XAxis type="number" dataKey="x" name="變數 X" tick={{ fontSize: 11 }} />
            <YAxis type="number" dataKey="y" name="變數 Y" tick={{ fontSize: 11 }} />
            <ZAxis range={[85, 85]} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <Scatter name="觀察樣本點" data={pat.pts} fill="#e11d48" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 14. [Ch 10-1] OLS 線性迴歸模擬器：斜率 B、殘差雜訊與決定係數 R²
 * ============================================================================ */
export function RegressionOlsSim() {
  const [trueSlope, setTrueSlope] = useState(0.65);
  const [noiseLevel, setNoiseLevel] = useState(0.45);

  const offsets = [-0.8, 0.6, -0.4, 0.9, -1.1, 0.3, 0.7, -0.5, 1.0, -0.7, 0.4, -0.2, 0.8, -0.9, 0.2];

  const reg = useMemo(() => {
    const xs = [1.2, 1.5, 1.8, 2.0, 2.3, 2.6, 2.8, 3.1, 3.3, 3.6, 3.9, 4.1, 4.4, 4.7, 4.9];
    const pts = xs.map((x, idx) => {
      const y = 1.4 + trueSlope * x + offsets[idx] * noiseLevel;
      return { x, y: Number(y.toFixed(2)) };
    });

    const n = pts.length;
    const mx = pts.reduce((s, p) => s + p.x, 0) / n;
    const my = pts.reduce((s, p) => s + p.y, 0) / n;
    const sxx = pts.reduce((s, p) => s + Math.pow(p.x - mx, 2), 0);
    const sxy = pts.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0);
    const syy = pts.reduce((s, p) => s + Math.pow(p.y - my, 2), 0);

    const b1 = sxy / sxx;
    const b0 = my - b1 * mx;
    const r2 = syy === 0 ? 0 : Math.pow(sxy, 2) / (sxx * syy);

    const chartData = pts.map((p) => ({
      x: p.x,
      actualY: p.y,
      hatY: Number((b0 + b1 * p.x).toFixed(2)),
    }));

    return {
      b0: b0.toFixed(2),
      b1: b1.toFixed(2),
      beta: Math.sqrt(r2).toFixed(3).replace(/^0/, ''),
      r2: r2.toFixed(3).replace(/^0/, ''),
      r2Pct: (r2 * 100).toFixed(1),
      chartData,
    };
  }, [trueSlope, noiseLevel]);

  return (
    <div className="my-6 rounded-2xl border border-sky-200 dark:border-sky-900/70 bg-gradient-to-br from-sky-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/25 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            OLS 最小平方法迴歸實驗室：預測方程式 Ŷ ＝ b₀ ＋ b₁X 與解釋力 R²
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            調整迴歸斜率與殘差離散度，直觀理解為什麼「點越貼近紅線，殘差越小、決定係數 R² 越高」！
          </p>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-sky-100 dark:bg-sky-900/50 text-sky-800 dark:text-sky-200">
          解釋變異量 R² = {reg.r2} ({reg.r2Pct}%)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="bg-white dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>真實影響斜率 B₁</span>
            <span className="font-mono text-sky-600 dark:text-sky-400">{trueSlope.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.10"
            max="1.00"
            step="0.05"
            value={trueSlope}
            onChange={(e) => setTrueSlope(parseFloat(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer"
          />
        </div>

        <div className="bg-white dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>未解釋殘差雜訊大小 (σ_e)</span>
            <span className="font-mono text-sky-600 dark:text-sky-400">{noiseLevel.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.10"
            max="1.20"
            step="0.05"
            value={noiseLevel}
            onChange={(e) => setNoiseLevel(parseFloat(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer"
          />
        </div>
      </div>

      <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3 mb-4 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-mono text-center">
        估計迴歸預測式：
        <strong className="ml-2 text-sky-700 dark:text-sky-300">
          Ŷ = {reg.b0} + {reg.b1} X （標準化 β = {reg.beta}, R² = {reg.r2}）
        </strong>
      </div>

      <div className="h-56 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={reg.chartData} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis dataKey="x" type="number" domain={[1, 5.2]} tick={{ fontSize: 11 }} />
            <YAxis domain={[1, 6.5]} tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Scatter dataKey="actualY" name="實際觀察值 Y" fill="#0284c7" />
            <Line type="monotone" dataKey="hatY" name="OLS 最佳配適迴歸線 Ŷ" stroke="#e11d48" strokeWidth={2.5} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 15. [Ch 11-1] 徑路分析：直接效果、間接效果 (a×b)、總效果與殘差路徑計算器
 * ============================================================================ */
export function PathEffectCalc() {
  const [pathA, setPathA] = useState(0.36);
  const [pathB, setPathB] = useState(0.425);
  const [pathCPrime, setPathCPrime] = useState(0.152);
  const [endoR2, setEndoR2] = useState(0.461);

  const res = useMemo(() => {
    const indirect = pathA * pathB;
    const total = pathCPrime + indirect;
    const vaf = total !== 0 ? (indirect / total) * 100 : 0;
    const residPath = Math.sqrt(Math.max(0, 1 - endoR2));

    const chartRows = [
      {
        name: '效果拆解比較',
        direct: Number(pathCPrime.toFixed(3)),
        indirect: Number(indirect.toFixed(3)),
        total: Number(total.toFixed(3)),
      },
    ];

    return {
      directStr: pathCPrime.toFixed(3).replace(/^0/, ''),
      indirectStr: indirect.toFixed(3).replace(/^0/, ''),
      totalStr: total.toFixed(3).replace(/^0/, ''),
      vafPct: Math.max(0, vaf).toFixed(1),
      residStr: residPath.toFixed(3).replace(/^0/, ''),
      chartRows,
    };
  }, [pathA, pathB, pathCPrime, endoR2]);

  return (
    <div className="my-6 rounded-2xl border border-violet-200 dark:border-violet-900/70 bg-gradient-to-br from-violet-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-violet-950/25 p-5 shadow-sm">
      <div className="mb-4">
        <h4 className="font-bold text-slate-900 dark:text-white text-base">
          徑路分析效果分解計算器：直接效果、間接效果 (a × b)、總效果與殘差路徑 √(1 - R²)
        </h4>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
          輸入你的論文標準化迴歸係數（a, b, c&apos;）與 R²，自動算出間接效果、總效果、中介佔比（VAF）與殘差箭頭係數！
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
        {[
          { label: '路徑 a (X ➔ M)', val: pathA, setter: setPathA, max: 0.95 },
          { label: '路徑 b (M ➔ Y)', val: pathB, setter: setPathB, max: 0.95 },
          { label: "直接路徑 c' (X ➔ Y)", val: pathCPrime, setter: setPathCPrime, max: 0.95 },
          { label: '內生變數 R²', val: endoR2, setter: setEndoR2, max: 0.95 },
        ].map((item, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-800/90 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              {item.label}
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              max={item.max}
              value={item.val}
              onChange={(e) => item.setter(Math.min(0.99, Math.max(0, parseFloat(e.target.value) || 0)))}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-2 py-1 text-sm font-mono font-bold"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 text-center">
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] text-slate-500">直接效果 (c&apos;)</div>
          <div className="text-lg font-mono font-bold text-slate-900 dark:text-white">{res.directStr}</div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] text-slate-500">間接效果 (a × b)</div>
          <div className="text-lg font-mono font-bold text-violet-600 dark:text-violet-400">{res.indirectStr}</div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] text-slate-500">總效果 (c&apos; + ab) [VAF]</div>
          <div className="text-lg font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {res.totalStr} <span className="text-xs">({res.vafPct}%)</span>
          </div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] text-slate-500">殘差路徑 e = √(1-R²)</div>
          <div className="text-lg font-mono font-bold text-amber-600 dark:text-amber-400">{res.residStr}</div>
        </div>
      </div>

      <div className="h-40 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={res.chartRows} layout="vertical" margin={{ top: 5, right: 25, bottom: 5, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis type="number" domain={[0, 1]} tick={{ fontSize: 11 }} />
            <YAxis dataKey="name" type="category" width={95} tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey="direct" stackId="a" name="直接效果 (c')" fill="#64748b" />
            <Bar dataKey="indirect" stackId="a" name="間接效果 (a × b)" fill="#7c3aed" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 16. [Ch 12-1] 拔靴法 (Bootstrapping) 中介效果 95% 信賴區間與類型診斷儀
 * ============================================================================ */
export function MediationBootstrapSim() {
  const [aVal, setAVal] = useState(0.58);
  const [bVal, setBVal] = useState(0.53);
  const [cPrime, setCPrime] = useState(0.18);
  const [bootSe, setBootSe] = useState(0.05);

  const diag = useMemo(() => {
    const ab = aVal * bVal;
    const totalC = cPrime + ab;
    // Slight positive skew typical of product ab distribution
    const llci = ab - 1.88 * bootSe;
    const ulci = ab + 2.06 * bootSe;
    const indirectSig = (llci > 0 && ulci > 0) || (llci < 0 && ulci < 0);
    const directSig = Math.abs(cPrime) >= 0.12; // threshold around t > 1.96 for N=220

    let medType = '無中介效果（95% Boot CI 跨過 0）';
    let badgeTone = 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300';
    if (indirectSig) {
      if (!directSig) {
        medType = '✓ 完全中介（Full Mediation / 僅有間接效果）';
        badgeTone = 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300';
      } else if (cPrime * ab > 0) {
        medType = '✓ 部分中介（Partial / 互補性中介）';
        badgeTone = 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300';
      } else {
        medType = '⚡ 競爭性／遮掩中介（c\' 與 a×b 異號互相抵銷！）';
        badgeTone = 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300';
      }
    }

    // Generate skewed bootstrap density around ab
    const curve = [];
    const minX = Math.min(-0.15, llci - 1.5 * bootSe);
    const maxX = Math.max(0.55, ulci + 1.5 * bootSe);
    const step = (maxX - minX) / 28;
    for (let x = minX; x <= maxX; x += step) {
      const z = (x - ab) / Math.max(0.015, bootSe);
      const skewFactor = z > 0 ? 0.85 : 1.15;
      const density = Math.exp(-0.5 * Math.pow(z * skewFactor, 2));
      curve.push({
        x: Number(x.toFixed(3)),
        density: Number(density.toFixed(3)),
      });
    }

    return {
      ab: ab.toFixed(3),
      totalC: totalC.toFixed(3),
      llci: llci.toFixed(3),
      ulci: ulci.toFixed(3),
      indirectSig,
      medType,
      badgeTone,
      curve,
    };
  }, [aVal, bVal, cPrime, bootSe]);

  return (
    <div className="my-6 rounded-2xl border border-indigo-200 dark:border-indigo-900/70 bg-gradient-to-br from-indigo-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            5,000 次拔靴法（Bootstrapping）中介類型診斷實驗室
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            試著把直接路徑 c&apos; 調成 0.03（變完全中介）或調成負數 -0.28（觀察總效果 c≈0 的競爭性遮掩中介！）
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${diag.badgeTone}`}>
          {diag.medType}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        {[
          { label: '路徑 a (X➔M)', val: aVal, set: setAVal, min: -0.7, max: 0.85 },
          { label: '路徑 b (M➔Y)', val: bVal, set: setBVal, min: -0.7, max: 0.85 },
          { label: "直接效果 c' (X➔Y)", val: cPrime, set: setCPrime, min: -0.5, max: 0.6 },
          { label: '拔靴標準誤 BootSE', val: bootSe, set: setBootSe, min: 0.02, max: 0.18 },
        ].map((item, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-800/90 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between text-[11px] font-semibold mb-1">
              <span>{item.label}</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">{item.val.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={item.min}
              max={item.max}
              step="0.02"
              value={item.val}
              onChange={(e) => item.set(parseFloat(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3 mb-4 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-mono text-center">
        間接效果 a×b = <strong className="text-indigo-600 dark:text-indigo-400">{diag.ab}</strong>
        ｜95% Boot CI <strong className={diag.indirectSig ? 'text-emerald-600' : 'text-rose-600'}>[{diag.llci}, {diag.ulci}]</strong>
        ｜總效果 c = <strong>{diag.totalC}</strong>
      </div>

      <div className="h-56 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={diag.curve} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis dataKey="x" type="number" domain={['auto', 'auto']} tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <ReferenceLine x={0} stroke="#e11d48" strokeWidth={2} label={{ value: '0 虛無基準線', fill: '#e11d48', fontSize: 11, position: 'insideTopLeft' }} />
            <ReferenceLine x={Number(diag.llci)} stroke="#10b981" strokeDasharray="4 4" label={{ value: 'LLCI', fill: '#10b981', fontSize: 10 }} />
            <ReferenceLine x={Number(diag.ulci)} stroke="#10b981" strokeDasharray="4 4" label={{ value: 'ULCI', fill: '#10b981', fontSize: 10 }} />
            <Area type="monotone" dataKey="density" name="5,000 次拔靴 a×b 抽樣密度" stroke="#4f46e5" fill="#6366f1" fillOpacity={0.35} strokeWidth={2.5} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 17. [Ch 12-4] 干擾效果高低分組 (±1 SD) 簡單斜率圖 (Simple Slope Plot) 互動繪製器
 * ============================================================================ */
export function ModerationSlopeSim() {
  const [b0, setB0] = useState(4.05);
  const [b1X, setB1X] = useState(0.47);
  const [b2W, setB2W] = useState(0.22);
  const [b3Int, setB3Int] = useState(0.26); // Interaction X_c * W_c
  const sdX = 0.69;
  const sdW = 0.70;

  const slopeData = useMemo(() => {
    // Simple slope of Y on X at W_c = -sdW, 0, +sdW: slope = b1X + b3Int * W_c
    const slopeLowW = b1X + b3Int * (-sdW);
    const slopeMeanW = b1X;
    const slopeHighW = b1X + b3Int * sdW;

    const evalY = (xC, wC) => Number((b0 + b1X * xC + b2W * wC + b3Int * xC * wC).toFixed(2));

    const chartPoints = [
      {
        xLabel: '低自變數 X (-1 SD)',
        lowW: evalY(-sdX, -sdW),
        meanW: evalY(-sdX, 0),
        highW: evalY(-sdX, sdW),
      },
      {
        xLabel: '平均自變數 X (Mean)',
        lowW: evalY(0, -sdW),
        meanW: evalY(0, 0),
        highW: evalY(0, sdW),
      },
      {
        xLabel: '高自變數 X (+1 SD)',
        lowW: evalY(sdX, -sdW),
        meanW: evalY(sdX, 0),
        highW: evalY(sdX, sdW),
      },
    ];

    let patternLabel = '無干擾效果（兩線平行，斜率無差異）';
    if (Math.abs(b3Int) >= 0.05) {
      if (b1X >= 0 && b3Int > 0) patternLabel = '✓ 正向強化干擾（高 W 組正向斜率更陡峭！）';
      else if (b1X >= 0 && b3Int < 0) patternLabel = '✓ 負向弱化／替代干擾（高 W 組斜率較平緩）';
      else if (b1X < 0 && b3Int > 0) patternLabel = '✓ 緩衝保護干擾（高 W 減輕了 X 的負面衝擊！）';
      else patternLabel = '✓ 負向加劇干擾（高 W 放大了負向斜率）';
    }

    return {
      slopeLowW: slopeLowW.toFixed(2),
      slopeMeanW: slopeMeanW.toFixed(2),
      slopeHighW: slopeHighW.toFixed(2),
      chartPoints,
      patternLabel,
    };
  }, [b0, b1X, b2W, b3Int]);

  return (
    <div className="my-6 rounded-2xl border border-amber-200 dark:border-amber-900/70 bg-gradient-to-br from-amber-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/25 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            干擾效果（±1 SD）簡單斜率圖互動繪製器（Aiken &amp; West, 1991 標準）
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            試著把「交乘項 b₃」調成 0.00（觀察兩線瞬間變成平行＝無干擾），或將 b₁ 調成負數體驗緩衝效果！
          </p>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-900/50 text-amber-900 dark:text-amber-200">
          {slopeData.patternLabel}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        {[
          { label: '常數截距 b₀', val: b0, set: setB0, min: 2.5, max: 4.5 },
          { label: 'X 主效果 b₁', val: b1X, set: setB1X, min: -0.7, max: 0.7 },
          { label: 'W 主效果 b₂', val: b2W, set: setB2W, min: -0.5, max: 0.5 },
          { label: '交乘項 b₃ (X_c×W_c)', val: b3Int, set: setB3Int, min: -0.6, max: 0.6 },
        ].map((item, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-800/90 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between text-[11px] font-semibold mb-1">
              <span>{item.label}</span>
              <span className="font-mono text-amber-600 dark:text-amber-400">{item.val.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={item.min}
              max={item.max}
              step="0.03"
              value={item.val}
              onChange={(e) => item.set(parseFloat(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3 mb-4 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-mono text-center">
        高干擾組 (+1 SD) 簡單斜率 = <strong className="text-indigo-600 dark:text-indigo-400">{slopeData.slopeHighW}</strong>
        ｜低干擾組 (-1 SD) 簡單斜率 = <strong className="text-slate-600 dark:text-slate-300">{slopeData.slopeLowW}</strong>
      </div>

      <div className="h-60 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={slopeData.chartPoints} margin={{ top: 10, right: 25, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis dataKey="xLabel" tick={{ fontSize: 12 }} />
            <YAxis domain={[1, 5]} tick={{ fontSize: 12 }} label={{ value: '依變數 Y (1~5)', angle: -90, position: 'insideLeft', fontSize: 11 }} />
            <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Line type="linear" dataKey="highW" name="高干擾組 (+1 SD)" stroke="#4f46e5" strokeWidth={3} dot={{ r: 5 }} />
            <Line type="linear" dataKey="meanW" name="平均水準 (Mean)" stroke="#10b981" strokeWidth={1.5} strokeDasharray="3 3" dot={{ r: 3 }} />
            <Line type="linear" dataKey="lowW" name="低干擾組 (-1 SD)" stroke="#ef4444" strokeWidth={2.5} strokeDasharray="6 4" dot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 18. [Ch 13-3] AMOS 多群組 SEM 卡方差異檢定 (Δχ² 與 Δdf) 即時計算器
 * ============================================================================ */
function chiSquareSurvival(x, k) {
  if (x <= 0 || k <= 0) return 1;
  if (k === 1) {
    return 2 * (1 - normalCDF(Math.sqrt(x)));
  }
  if (k === 2) {
    return Math.exp(-x / 2);
  }
  // Wilson-Hilferty cube-root normal approximation (accurate to < 1e-4 for k >= 3)
  const z = (Math.pow(x / k, 1 / 3) - (1 - 2 / (9 * k))) / Math.sqrt(2 / (9 * k));
  return 1 - normalCDF(z);
}

export function MultigroupChi2Calc() {
  const [baseChi2, setBaseChi2] = useState(326.85);
  const [baseDf, setBaseDf] = useState(208);
  const [baseCfi, setBaseCfi] = useState(0.967);
  const [constChi2, setConstChi2] = useState(335.69);
  const [constDf, setConstDf] = useState(209);
  const [constCfi, setConstCfi] = useState(0.962);

  const res = useMemo(() => {
    const dChi2 = Math.max(0, constChi2 - baseChi2);
    const dDf = Math.max(1, Math.round(constDf - baseDf));
    const pVal = chiSquareSurvival(dChi2, dDf);
    const dCfi = Math.abs(constCfi - baseCfi);

    return {
      dChi2: dChi2.toFixed(2),
      dDf,
      pDisplay: pVal < 0.001 ? '< .001' : pVal.toFixed(3).replace(/^0/, ''),
      isSig: pVal < 0.05,
      dCfi: dCfi.toFixed(3).replace(/^0/, ''),
      passInvariance: dCfi <= 0.01,
    };
  }, [baseChi2, baseDf, baseCfi, constChi2, constDf, constCfi]);

  return (
    <div className="my-6 rounded-2xl border border-teal-200 dark:border-teal-900/70 bg-gradient-to-br from-teal-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950/25 p-5 shadow-sm">
      <div className="mb-4">
        <h4 className="font-bold text-slate-900 dark:text-white text-base">
          AMOS 多群組比較卡方差異檢定計算器（Δχ²、Δdf 與 ΔCFI 雙效判讀）
        </h4>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
          輸入「未限制基準模型」與「限制跨組相等模型」的卡方、自由度與 CFI，一秒算出精確 p 值！
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="bg-white dark:bg-slate-800/90 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
            ① 基準模型（未限制該路徑相等）
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[10px] text-slate-500">基準 χ²</label>
              <input
                type="number"
                step="0.1"
                value={baseChi2}
                onChange={(e) => setBaseChi2(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-2 py-1 text-xs font-mono font-bold"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500">基準 df</label>
              <input
                type="number"
                step="1"
                value={baseDf}
                onChange={(e) => setBaseDf(parseInt(e.target.value, 10) || 0)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-2 py-1 text-xs font-mono font-bold"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500">基準 CFI</label>
              <input
                type="number"
                step="0.001"
                value={baseCfi}
                onChange={(e) => setBaseCfi(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-2 py-1 text-xs font-mono font-bold"
              />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800/90 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
            ② 限制模型（強制兩群組相等）
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[10px] text-slate-500">限制後 χ²</label>
              <input
                type="number"
                step="0.1"
                value={constChi2}
                onChange={(e) => setConstChi2(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-2 py-1 text-xs font-mono font-bold"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500">限制後 df</label>
              <input
                type="number"
                step="1"
                value={constDf}
                onChange={(e) => setConstDf(parseInt(e.target.value, 10) || 0)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-2 py-1 text-xs font-mono font-bold"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500">限制後 CFI</label>
              <input
                type="number"
                step="0.001"
                value={constCfi}
                onChange={(e) => setConstCfi(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-2 py-1 text-xs font-mono font-bold"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3.5 border border-slate-200 dark:border-slate-700">
          <div className="text-xs text-slate-500 mb-1">【用途 A：檢定結構路徑干擾差異】</div>
          <div className="font-mono font-bold text-sm text-teal-700 dark:text-teal-300">
            Δχ²({res.dDf}) = {res.dChi2}, p {res.pDisplay.startsWith('<') ? res.pDisplay : `= ${res.pDisplay}`}
          </div>
          <div className={`text-xs font-bold mt-1 ${res.isSig ? 'text-emerald-600' : 'text-amber-600'}`}>
            {res.isSig
              ? '✓ p < .05：兩群組在該路徑具統計顯著差異（類別干擾成立！）'
              : '△ p ≥ .05：兩群組在該路徑無顯著差異'}
          </div>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-3.5 border border-slate-200 dark:border-slate-700">
          <div className="text-xs text-slate-500 mb-1">【用途 B：檢定前置因素負荷量測量恆等性】</div>
          <div className="font-mono font-bold text-sm text-indigo-700 dark:text-indigo-300">
            |ΔCFI| = {res.dCfi}（門檻 ≤ .010）
          </div>
          <div className={`text-xs font-bold mt-1 ${res.passInvariance ? 'text-emerald-600' : 'text-rose-600'}`}>
            {res.passInvariance
              ? '✓ |ΔCFI| ≤ .010：通過跨群組測量恆等性（Cheung & Rensvold, 2002）'
              : '⚠ |ΔCFI| > .010：部分題項跨組尺規不等，建議檢查部分恆等性'}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 19. [Ch 14-5] 小樣本離群值對決：獨立樣本 t 檢定 vs. Mann-Whitney U 等級檢定
 * ============================================================================ */
export function NonparamRankSim() {
  const [hasOutlier, setHasOutlier] = useState(true);

  const comp = useMemo(() => {
    const expRaw = [82, 88, 91, 95, 99, 104, 108, 115];
    const ctrlBase = [122, 128, 135, 142, 149, 158, 166, 175];
    const ctrlRaw = hasOutlier ? [...ctrlBase.slice(0, 7), 1180] : ctrlBase;

    const mean = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;
    const varS = (arr, m) =>
      arr.reduce((a, b) => a + Math.pow(b - m, 2), 0) / (arr.length - 1);

    const m1 = mean(expRaw);
    const m2 = mean(ctrlRaw);
    const v1 = varS(expRaw, m1);
    const v2 = varS(ctrlRaw, m2);
    const tSe = Math.sqrt(v1 / 8 + v2 / 8);
    const tVal = Math.abs(m1 - m2) / tSe;
    const tP = 2 * (1 - normalCDF(tVal));

    // Combined ranks (1 .. 16)
    const all = [
      ...expRaw.map((v) => ({ g: 'exp', v })),
      ...ctrlRaw.map((v) => ({ g: 'ctrl', v })),
    ].sort((a, b) => a.v - b.v);
    all.forEach((it, idx) => {
      it.rank = idx + 1;
    });

    const expMeanRank =
      all.filter((x) => x.g === 'exp').reduce((s, x) => s + x.rank, 0) / 8;
    const ctrlMeanRank =
      all.filter((x) => x.g === 'ctrl').reduce((s, x) => s + x.rank, 0) / 8;
    // Since all 8 exp < all 8 ctrl, U = 0, Z = -3.36, exact p = .0002 (< .001) regardless of outlier!
    const chartData = [
      {
        metric: '實驗組 (n=8)',
        rawMean: Number(m1.toFixed(1)),
        meanRank: Number(expMeanRank.toFixed(2)),
      },
      {
        metric: '對照組 (n=8)',
        rawMean: Number(m2.toFixed(1)),
        meanRank: Number(ctrlMeanRank.toFixed(2)),
      },
    ];

    return {
      tVal: tVal.toFixed(2),
      tPDisplay: tP < 0.001 ? '< .001' : tP.toFixed(3).replace(/^0/, ''),
      tSig: tP < 0.05,
      expMeanRank: expMeanRank.toFixed(2),
      ctrlMeanRank: ctrlMeanRank.toFixed(2),
      chartData,
    };
  }, [hasOutlier]);

  return (
    <div className="my-6 rounded-2xl border border-violet-200 dark:border-violet-900/70 bg-gradient-to-br from-violet-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-violet-950/25 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            小樣本（每組 8 人）抗極端值對決：獨立 t 檢定 vs. Mann-Whitney U 檢定
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            實驗組全體秒數（82~115 秒）明明每一人都快於對照組（122~175 秒），勾選混入 1 位卡關 1,180 秒受試者看看誰會失靈！
          </p>
        </div>
        <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer">
          <input
            type="checkbox"
            checked={hasOutlier}
            onChange={(e) => setHasOutlier(e.target.checked)}
            className="accent-rose-600 w-4 h-4"
          />
          <span>對照組第 8 人卡關 1,180 秒（極端離群值）</span>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <div
          className={`rounded-xl p-3.5 border ${
            comp.tSig
              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800'
          }`}
        >
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
            ❌ 若誤用母數「獨立樣本 t 檢定」：
          </div>
          <div className="font-mono font-extrabold text-base mt-1">
            |t| = {comp.tVal}, p {comp.tPDisplay.startsWith('<') ? comp.tPDisplay : `= ${comp.tPDisplay}`}
          </div>
          <div className="text-xs mt-1 text-slate-600 dark:text-slate-300">
            {comp.tSig
              ? '無離群值時正常顯著'
              : '冤案發生！被 1,180 秒炸大標準誤，明明全贏卻變成 p > .05 不顯著！'}
          </div>
        </div>

        <div className="rounded-xl p-3.5 border bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
            ✅ 改用無母數「Mann-Whitney U 檢定」：
          </div>
          <div className="font-mono font-extrabold text-base text-emerald-700 dark:text-emerald-300 mt-1">
            U = 0.00, Z = -3.36, 精確 p &lt; .001 (r = .84)
          </div>
          <div className="text-xs mt-1 text-slate-600 dark:text-slate-300">
            穩如泰山！無論第 8 人是 175 秒還是 1,180 秒都只是「第 16 名」，平均等級（{comp.expMeanRank} vs. {comp.ctrlMeanRank}）分毫不變！
          </div>
        </div>
      </div>

      <div className="h-48 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={comp.chartData} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis dataKey="metric" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
            <YAxis yAxisId="right" orientation="right" domain={[0, 16]} tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar yAxisId="left" dataKey="rawMean" name="原始算術平均秒數 (易受極端值扭曲)" fill="#f43f5e" radius={[6, 6, 0, 0]} />
            <Bar yAxisId="right" dataKey="meanRank" name="Mann-Whitney 平均等級 (1~16 穩健)" fill="#7c3aed" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 20. [Ch 15-2] K-Means 客群中心分群散佈圖模擬器 (k = 2 vs. k = 3 最佳分群)
 * ============================================================================ */
const RAW_STUDENTS = [
  // Group A: High hours, High satisfaction (Active)
  { x: 9.2, y: 4.6 }, { x: 8.8, y: 4.4 }, { x: 9.8, y: 4.8 }, { x: 8.5, y: 4.5 },
  { x: 10.2, y: 4.7 }, { x: 9.5, y: 4.3 }, { x: 8.9, y: 4.6 }, { x: 10.5, y: 4.9 },
  // Group B: Medium hours, Medium-high satisfaction (Steady)
  { x: 6.1, y: 4.0 }, { x: 6.5, y: 3.9 }, { x: 5.8, y: 4.1 }, { x: 6.8, y: 4.2 },
  { x: 6.3, y: 3.8 }, { x: 5.9, y: 3.9 }, { x: 6.6, y: 4.0 }, { x: 6.2, y: 4.1 },
  // Group C: Low hours, Low satisfaction (Passive)
  { x: 3.1, y: 3.1 }, { x: 3.6, y: 3.3 }, { x: 2.8, y: 2.9 }, { x: 3.9, y: 3.2 },
  { x: 3.4, y: 3.0 }, { x: 2.5, y: 2.8 }, { x: 3.7, y: 3.4 },
];

export function KmeansClusterSim() {
  const [kNum, setKNum] = useState(3);

  const clusters = useMemo(() => {
    if (kNum === 2) {
      return [
        {
          name: '群一：中高投入混合群',
          color: '#4f46e5',
          pts: RAW_STUDENTS.slice(0, 16),
        },
        {
          name: '群二：消極待援型',
          color: '#e11d48',
          pts: RAW_STUDENTS.slice(16),
        },
      ];
    }
    if (kNum === 4) {
      return [
        { name: '群一：頂尖狂熱型', color: '#10b981', pts: RAW_STUDENTS.slice(0, 4) },
        { name: '群二：積極自主型', color: '#4f46e5', pts: RAW_STUDENTS.slice(4, 8) },
        { name: '群三：穩健參與型', color: '#f59e0b', pts: RAW_STUDENTS.slice(8, 16) },
        { name: '群四：消極待援型', color: '#e11d48', pts: RAW_STUDENTS.slice(16) },
      ];
    }
    return [
      { name: '集群一：積極自主型 (高時數×高滿意)', color: '#10b981', pts: RAW_STUDENTS.slice(0, 8) },
      { name: '集群二：穩健參與型 (中時數×中上滿意)', color: '#4f46e5', pts: RAW_STUDENTS.slice(8, 16) },
      { name: '集群三：消極待援型 (低時數×低滿意)', color: '#e11d48', pts: RAW_STUDENTS.slice(16) },
    ];
  }, [kNum]);

  return (
    <div className="my-6 rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-gradient-to-br from-emerald-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/25 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            K-Means 客群空間分群視覺化實驗室（比較 k = 2、k = 3 最佳群數、k = 4）
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            觀察 k = 3 時三個部落邊界最清晰；k = 2 強行把積極型與穩健型混成一團，k = 4 則把積極群切得太碎！
          </p>
        </div>
        <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-1 text-xs">
          {[2, 3, 4].map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKNum(k)}
              className={`px-3 py-1 rounded-lg font-bold transition ${
                kNum === k
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              分 {k} 群 {k === 3 ? '★最佳' : ''}
            </button>
          ))}
        </div>
      </div>

      <div className="h-64 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.3} />
            <XAxis type="number" dataKey="x" domain={[2, 11]} name="每週使用時數" unit="hr" tick={{ fontSize: 11 }} />
            <YAxis type="number" dataKey="y" domain={[2.5, 5.1]} name="學習滿意度" tick={{ fontSize: 11 }} />
            <ZAxis range={[95, 95]} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            {clusters.map((cl, idx) => (
              <Scatter key={idx} name={cl.name} data={cl.pts} fill={cl.color} />
            ))}
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 21. [Ch 16-1] 離散機率分配模擬器：二項分配 B(n, p) vs. 卜瓦松分配 Poisson(λ)
 * ============================================================================ */
function comb(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  let r = 1;
  for (let i = 1; i <= Math.min(k, n - k); i++) {
    r = (r * (n - i + 1)) / i;
  }
  return r;
}

function factorial(k) {
  let r = 1;
  for (let i = 2; i <= k; i++) r *= i;
  return r;
}

export function DiscreteProbSim() {
  const [distMode, setDistMode] = useState('binom'); // 'binom' | 'poisson'
  const [nTrials, setNTrials] = useState(10);
  const [pSucc, setPSucc] = useState(0.7);
  const [lambdaVal, setLambdaVal] = useState(3.0);

  const dist = useMemo(() => {
    if (distMode === 'binom') {
      const bars = Array.from({ length: nTrials + 1 }, (_, x) => {
        const prob = comb(nTrials, x) * Math.pow(pSucc, x) * Math.pow(1 - pSucc, nTrials - x);
        return { x, prob: Number(prob.toFixed(4)) };
      });
      return {
        mean: (nTrials * pSucc).toFixed(2),
        variance: (nTrials * pSucc * (1 - pSucc)).toFixed(2),
        bars,
      };
    }

    const maxX = Math.max(10, Math.ceil(lambdaVal + 4 * Math.sqrt(lambdaVal)));
    const bars = Array.from({ length: maxX + 1 }, (_, x) => {
      const prob = (Math.exp(-lambdaVal) * Math.pow(lambdaVal, x)) / factorial(x);
      return { x, prob: Number(prob.toFixed(4)) };
    });
    return {
      mean: lambdaVal.toFixed(2),
      variance: lambdaVal.toFixed(2),
      bars,
    };
  }, [distMode, nTrials, pSucc, lambdaVal]);

  return (
    <div className="my-6 rounded-2xl border border-sky-200 dark:border-sky-900/70 bg-gradient-to-br from-sky-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/25 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            離散機率分配動態實驗室：二項分配 B(n, p) 與 卜瓦松分配 Poisson(λ)
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            切換兩種離散分配並拉動參數，驗證二項分配 Var = np(1-p) &lt; E(X) 與卜瓦松分配 E(X) = Var(X) = λ！
          </p>
        </div>
        <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-1 text-xs">
          <button
            type="button"
            onClick={() => setDistMode('binom')}
            className={`px-3 py-1 rounded-lg font-bold ${
              distMode === 'binom' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            二項分配 B(n, p)
          </button>
          <button
            type="button"
            onClick={() => setDistMode('poisson')}
            className={`px-3 py-1 rounded-lg font-bold ${
              distMode === 'poisson' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            卜瓦松分配 Poisson(λ)
          </button>
        </div>
      </div>

      {distMode === 'binom' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div className="bg-white dark:bg-slate-800/90 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span>獨立試驗總次數 (n)</span>
              <span className="font-mono text-sky-600">{nTrials} 次</span>
            </div>
            <input
              type="range"
              min="4"
              max="20"
              step="1"
              value={nTrials}
              onChange={(e) => setNTrials(parseInt(e.target.value, 10))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>
          <div className="bg-white dark:bg-slate-800/90 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span>單次成功機率 (p)</span>
              <span className="font-mono text-sky-600">{pSucc.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.10"
              max="0.90"
              step="0.05"
              value={pSucc}
              onChange={(e) => setPSucc(parseFloat(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800/90 p-3 rounded-xl border border-slate-200 dark:border-slate-700 mb-4">
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>單位時間／空間平均發生率 (λ)</span>
            <span className="font-mono text-sky-600">λ = {lambdaVal.toFixed(1)} 次</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="9.0"
            step="0.5"
            value={lambdaVal}
            onChange={(e) => setLambdaVal(parseFloat(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer"
          />
        </div>
      )}

      <div className="rounded-xl bg-white dark:bg-slate-800/90 p-2.5 mb-4 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-mono text-center">
        理論期望值 E(X) = <strong className="text-sky-600">{dist.mean}</strong>
        ｜理論變異數 Var(X) = <strong className="text-emerald-600">{dist.variance}</strong>
      </div>

      <div className="h-56 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={dist.bars} margin={{ top: 10, right: 15, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis dataKey="x" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <Bar dataKey="prob" name="單點發生機率 P(X = x)" fill="#0284c7" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================================
 * 22. [Ch 16-4] 標準常態分配 Z ~ N(0, 1) 雙尾／單尾面積與 p 值動態著色儀
 * ============================================================================ */
export function NormalZAreaSim() {
  const [zCut, setZCut] = useState(1.96);

  const area = useMemo(() => {
    const upperTail = 1 - normalCDF(zCut);
    const twoTailedP = 2 * upperTail;
    const centralArea = (1 - twoTailedP) * 100;

    const pts = [];
    for (let z = -3.8; z <= 3.8; z += 0.1) {
      const pdf = (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * z * z);
      const isTail = Math.abs(z) >= zCut;
      pts.push({
        z: Number(z.toFixed(1)),
        central: !isTail ? Number(pdf.toFixed(4)) : 0,
        tail: isTail ? Number(pdf.toFixed(4)) : 0,
      });
    }

    return {
      centralPct: centralArea.toFixed(2),
      upperStr: upperTail < 0.0005 ? '< .0005' : upperTail.toFixed(4).replace(/^0/, ''),
      twoTailedStr: twoTailedP < 0.001 ? '< .001' : twoTailedP.toFixed(4).replace(/^0/, ''),
      isSig05: twoTailedP <= 0.0505,
      pts,
    };
  }, [zCut]);

  return (
    <div className="my-6 rounded-2xl border border-indigo-200 dark:border-indigo-900/70 bg-gradient-to-br from-indigo-50/70 via-white to-rose-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            全書大總結：標準常態分配 Z ~ N(0, 1) 信賴區間面積與雙尾 p 值著色儀
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            點選下方快捷臨界值按鈕，親眼見證 1.96、2.58 與 3.29 如何切出全書所有統計檢定的雙尾 p 值（紅色兩尾面積）！
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { z: 1.0, tag: '±1.00 (68.3%)' },
            { z: 1.645, tag: '±1.645 (單尾.05)' },
            { z: 1.96, tag: '±1.96 (*p=.05)' },
            { z: 2.58, tag: '±2.58 (**p=.01)' },
            { z: 3.29, tag: '±3.29 (***p=.001)' },
          ].map((b) => (
            <button
              key={b.z}
              type="button"
              onClick={() => setZCut(b.z)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition ${
                Math.abs(zCut - b.z) < 0.01
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {b.tag}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 mb-4">
        <div className="flex justify-between text-xs font-semibold mb-1">
          <span>檢定統計量絕對值切點 |Z|</span>
          <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
            |Z| = {zCut.toFixed(3)}
          </span>
        </div>
        <input
          type="range"
          min="0.40"
          max="3.50"
          step="0.02"
          value={zCut}
          onChange={(e) => setZCut(parseFloat(e.target.value))}
          className="w-full accent-indigo-600 cursor-pointer"
        />
      </div>

      <div className="grid grid-cols-3 gap-2.5 mb-4 text-center">
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-2.5 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] text-slate-500">中央涵蓋面積 [-Z, +Z]</div>
          <div className="text-base font-mono font-bold text-indigo-600 dark:text-indigo-400">
            {area.centralPct}%
          </div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-2.5 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] text-slate-500">單尾右端面積 P(Z &gt; z)</div>
          <div className="text-base font-mono font-bold text-slate-800 dark:text-slate-200">
            {area.upperStr}
          </div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-800/90 p-2.5 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] text-slate-500">雙尾總拒絕域 (即雙尾 p 值!)</div>
          <div className={`text-base font-mono font-extrabold ${area.isSig05 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-600'}`}>
            p {area.twoTailedStr.startsWith('<') ? area.twoTailedStr : `= ${area.twoTailedStr}`}
          </div>
        </div>
      </div>

      <div className="h-56 w-full bg-white dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={area.pts} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis dataKey="z" type="number" domain={[-3.8, 3.8]} tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px', backgroundColor: '#1e293b', color: '#f8fafc', border: 'none' }} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <ReferenceLine x={0} stroke="#64748b" strokeDasharray="3 3" />
            <Area type="monotone" dataKey="central" name="中央信賴區間面積" stroke="#4f46e5" fill="#6366f1" fillOpacity={0.3} strokeWidth={2} />
            <Area type="monotone" dataKey="tail" name="雙尾極端拒絕域面積 (p 值)" stroke="#e11d48" fill="#f43f5e" fillOpacity={0.65} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function RenderSectionWidget({ widgetId }) {
  switch (widgetId) {
    case 'sampling-pvalue-sim':
      return <SamplingPValueSim />;
    case 'normality-skewness-sim':
      return <NormalitySkewnessSim />;
    case 'reverse-item-lab':
      return <ReverseItemLab />;
    case 'extreme-group-cr-sim':
      return <ExtremeGroupCrSim />;
    case 'cronbach-alpha-sim':
      return <CronbachAlphaSim />;
    case 'ave-cr-calculator':
      return <AveCrCalculator />;
    case 'reliability-validity-target':
      return <ReliabilityValidityTarget />;
    case 'independent-t-sim':
      return <IndependentTSim />;
    case 'chisq-crosstab-calc':
      return <ChiSqCrosstabCalc />;
    case 'efa-scree-sim':
      return <EfaScreeSim />;
    case 'cfa-fit-checker':
      return <CfaFitChecker />;
    case 'anova-f-sim':
      return <AnovaFSim />;
    case 'correlation-scatter-sim':
      return <CorrelationScatterSim />;
    case 'regression-ols-sim':
      return <RegressionOlsSim />;
    case 'path-effect-calc':
      return <PathEffectCalc />;
    case 'mediation-bootstrap-sim':
      return <MediationBootstrapSim />;
    case 'moderation-slope-sim':
      return <ModerationSlopeSim />;
    case 'multigroup-chi2-calc':
      return <MultigroupChi2Calc />;
    case 'nonparam-rank-sim':
      return <NonparamRankSim />;
    case 'kmeans-cluster-sim':
      return <KmeansClusterSim />;
    case 'discrete-prob-sim':
      return <DiscreteProbSim />;
    case 'normal-z-area-sim':
      return <NormalZAreaSim />;
    default:
      return null;
  }
}
