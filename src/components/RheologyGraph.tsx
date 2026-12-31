import { useState } from 'react';
import { StimulusGraphConfig } from '../types';

interface RheologyGraphProps {
  config: StimulusGraphConfig;
}

export function RheologyGraph({ config }: RheologyGraphProps) {
  const [hoverGamma, setHoverGamma] = useState<number | null>(null);

  const width = 520;
  const height = 310;
  const padLeft = 68;
  const padRight = 28;
  const padTop = 28;
  const padBottom = 56;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxX = config.maxShearRate; // 100 s^-1
  const maxY = 105; // Pa

  const xScale = (g: number) => padLeft + (g / maxX) * plotW;
  const yScale = (t: number) => padTop + plotH - (t / maxY) * plotH;

  const binghamStress = (g: number) => config.yieldStressValue + config.plasticViscosity * g;
  const newtonianStress = (g: number) => config.newtonianViscosity * g;

  const xTicks = [0, 20, 40, 60, 80, 100];
  const yTicks = [0, 20, 40, 60, 80, 100];

  const handlePointerMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * width;
    if (relX < padLeft || relX > width - padRight) {
      setHoverGamma(null);
      return;
    }
    const g = Math.round(((relX - padLeft) / plotW) * maxX);
    setHoverGamma(Math.max(0, Math.min(maxX, g)));
  };

  return (
    <figure className="mt-5 rounded-xl bg-[#071024] border border-cyan-500/25 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <figcaption className="text-sm font-semibold text-cyan-100">
          {config.title}
        </figcaption>
        <div className="flex items-center gap-4 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block w-4 h-0.5 bg-amber-400 rounded-full" />
            Bingham Industri
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block w-4 h-0.5 bg-cyan-400 rounded-full" />
            Newtonian
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto cursor-crosshair select-none"
        role="img"
        aria-label={config.caption}
        onMouseMove={handlePointerMove}
        onMouseLeave={() => setHoverGamma(null)}
      >
        {/* Grid lines */}
        {xTicks.map((x) => (
          <line
            key={`gx-${x}`}
            x1={xScale(x)}
            y1={padTop}
            x2={xScale(x)}
            y2={padTop + plotH}
            stroke="rgba(148,163,184,0.13)"
            strokeDasharray={x === 0 ? undefined : '4 4'}
          />
        ))}
        {yTicks.map((y) => (
          <line
            key={`gy-${y}`}
            x1={padLeft}
            y1={yScale(y)}
            x2={width - padRight}
            y2={yScale(y)}
            stroke={y === config.yieldStressValue ? 'rgba(245,158,11,0.38)' : 'rgba(148,163,184,0.13)'}
            strokeDasharray={y === 0 ? undefined : '4 4'}
          />
        ))}

        {/* Axes */}
        <line
          x1={padLeft}
          y1={padTop}
          x2={padLeft}
          y2={padTop + plotH}
          stroke="#CBD5E1"
          strokeWidth="1.6"
        />
        <line
          x1={padLeft}
          y1={padTop + plotH}
          x2={width - padRight}
          y2={padTop + plotH}
          stroke="#CBD5E1"
          strokeWidth="1.6"
        />

        {/* Newtonian curve: starts at (0,0) */}
        <line
          x1={xScale(0)}
          y1={yScale(newtonianStress(0))}
          x2={xScale(maxX)}
          y2={yScale(newtonianStress(maxX))}
          stroke="#38BDF8"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Bingham yield stress curve: rigid segment on Y-axis + linear flow segment */}
        <line
          x1={xScale(0)}
          y1={yScale(0)}
          x2={xScale(0)}
          y2={yScale(config.yieldStressValue)}
          stroke="#F59E0B"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <line
          x1={xScale(0)}
          y1={yScale(binghamStress(0))}
          x2={xScale(maxX)}
          y2={yScale(binghamStress(maxX))}
          stroke="#FBBF24"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Highlight yield point tau_y */}
        <circle
          cx={xScale(0)}
          cy={yScale(config.yieldStressValue)}
          r="5"
          fill="#FBBF24"
          stroke="#060D1F"
          strokeWidth="2"
        />
        <text
          x={padLeft - 10}
          y={yScale(config.yieldStressValue) - 10}
          textAnchor="end"
          fill="#FCD34D"
          fontSize="12"
          fontWeight="600"
          fontFamily="IBM Plex Mono, monospace"
        >
          {config.yieldStressLabel}
        </text>

        {/* Direct line labels */}
        <text
          x={xScale(55)}
          y={yScale(binghamStress(55)) - 22}
          fill="#FDE68A"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
          textAnchor="middle"
        >
          Fluida Bingham (τ = τᵧ + μₚ·γ̇)
        </text>
        <text
          x={xScale(76)}
          y={yScale(newtonianStress(76)) + 18}
          fill="#7DD3FC"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
          textAnchor="middle"
        >
          Newtonian (τ = μ·γ̇)
        </text>

        {/* Axis tick labels */}
        {xTicks.map((x) => (
          <text
            key={`xt-${x}`}
            x={xScale(x)}
            y={padTop + plotH + 18}
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
          >
            {x}
          </text>
        ))}
        {yTicks.map((y) => (
          <text
            key={`yt-${y}`}
            x={padLeft - 10}
            y={yScale(y) + 4}
            textAnchor="end"
            fill={y === config.yieldStressValue ? '#FCD34D' : '#94A3B8'}
            fontSize="11"
            fontWeight={y === config.yieldStressValue ? '600' : '400'}
            fontFamily="IBM Plex Mono, monospace"
          >
            {y}
          </text>
        ))}

        {/* Axis Titles */}
        <text
          x={padLeft + plotW / 2}
          y={height - 12}
          textAnchor="middle"
          fill="#E2E8F0"
          fontSize="12"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {config.xLabel}
        </text>
        <text
          x={18}
          y={padTop + plotH / 2}
          textAnchor="middle"
          fill="#E2E8F0"
          fontSize="12"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
          transform={`rotate(-90 18 ${padTop + plotH / 2})`}
        >
          {config.yLabel}
        </text>

        {/* Hover interactive inspection line */}
        {hoverGamma !== null && (
          <g>
            <line
              x1={xScale(hoverGamma)}
              y1={padTop}
              x2={xScale(hoverGamma)}
              y2={padTop + plotH}
              stroke="#E2E8F0"
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.6"
            />
            <circle
              cx={xScale(hoverGamma)}
              cy={yScale(binghamStress(hoverGamma))}
              r="4.5"
              fill="#FBBF24"
              stroke="#060D1F"
              strokeWidth="1.5"
            />
            <circle
              cx={xScale(hoverGamma)}
              cy={yScale(newtonianStress(hoverGamma))}
              r="4.5"
              fill="#38BDF8"
              stroke="#060D1F"
              strokeWidth="1.5"
            />
          </g>
        )}
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <span>{config.caption}</span>
        <span className="font-mono tabular-nums text-cyan-200 min-h-[1rem]">
          {hoverGamma !== null
            ? `γ̇ = ${hoverGamma} s⁻¹ · Bingham: ${binghamStress(hoverGamma).toFixed(1)} Pa · Newtonian: ${newtonianStress(hoverGamma).toFixed(1)} Pa`
            : 'Arahkan kursor ke grafik untuk membaca titik nilai.'}
        </span>
      </div>
    </figure>
  );
}
