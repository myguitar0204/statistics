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
    default:
      return null;
  }
}
