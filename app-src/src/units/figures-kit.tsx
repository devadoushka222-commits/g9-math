import React from 'react';

/* عدة الرسومات المشتركة لكل الوحدات: نفس ألوان الفيديو ونفس البطاقة.
   كل الأشكال SVG نصية خفيفة، والكلام كله بالتعليق تحت الرسم لا داخل الشكل. */

export const P = {
    bg1: '#0b3527',
    bg2: '#062a1f',
    gold: '#d9a441',
    gold2: '#f0c978',
    teal: '#4a8fa8',
    cream: '#f3efe2',
    dim: '#9db3a6',
    red: '#c8624a',
};

export function Card({ caption, children }: { caption: string; children: React.ReactNode }) {
    return (
        <figure style={{ margin: 0 }}>
            <div style={{ background: `linear-gradient(160deg, ${P.bg1} 0%, ${P.bg2} 100%)`, borderRadius: 14 }}>
                {children}
            </div>
            <figcaption>{caption}</figcaption>
        </figure>
    );
}

/* خط أعداد بعلامات */
export function NumberLine({
    from = -4,
    to = 4,
    marks,
    points = [],
    height = 150,
}: {
    from?: number;
    to?: number;
    marks?: number[];
    points?: { at: number; label?: string; color?: string }[];
    height?: number;
}) {
    const W = 320;
    const pad = 26;
    const x = (v: number) => pad + ((v - from) / (to - from)) * (W - 2 * pad);
    const y = height / 2;
    return (
        <svg viewBox={`0 0 ${W} ${height}`} role="img" aria-label="number line">
            <line x1={pad - 12} y1={y} x2={W - pad + 12} y2={y} stroke={P.cream} strokeWidth="1.6" />
            <path d={`M${W - pad + 12} ${y} l-8 -4 v8 z`} fill={P.cream} />
            {(marks ?? Array.from({ length: to - from + 1 }, (_, i) => from + i)).map((m) => (
                <g key={m}>
                    <line x1={x(m)} y1={y - 5} x2={x(m)} y2={y + 5} stroke={P.dim} strokeWidth="1.2" />
                    <text x={x(m)} y={y + 22} textAnchor="middle" fontSize="11" fill={P.dim}>{m}</text>
                </g>
            ))}
            {points.map((p, i) => (
                <g key={i}>
                    <circle cx={x(p.at)} cy={y} r="5" fill={p.color ?? P.gold} />
                    {p.label && <text x={x(p.at)} y={y - 14} textAnchor="middle" fontSize="12" fill={P.gold2}>{p.label}</text>}
                </g>
            ))}
        </svg>
    );
}

/* مجموعات متداخلة (فن) */
export function NestedSets({ labels }: { labels: string[] }) {
    const sizes = [118, 88, 58, 30];
    const colors = [P.teal, P.gold, P.gold2, P.cream];
    return (
        <svg viewBox="0 0 320 170" role="img" aria-label="sets">
            {labels.map((label, i) => (
                <g key={label}>
                    <rect
                        x={160 - sizes[i]}
                        y={85 - sizes[i] * 0.62}
                        width={sizes[i] * 2}
                        height={sizes[i] * 1.24}
                        rx={sizes[i] * 0.5}
                        fill="none"
                        stroke={colors[i]}
                        strokeOpacity={0.85 - i * 0.1}
                        strokeWidth="1.6"
                    />
                    <text x={160 - sizes[i] + 8} y={85 - sizes[i] * 0.62 + 16} fontSize="12" fill={colors[i]}>{label}</text>
                </g>
            ))}
        </svg>
    );
}

/* معلم بسيط مع مستقيم ونقاط */
export function Coord({
    line,
    lines,
    points = [],
    xRange = [-4, 4],
    yRange = [-2, 6],
}: {
    line?: { m: number; p: number; color?: string };
    lines?: { m: number; p: number; color?: string }[];
    points?: { x: number; y: number; label?: string; color?: string }[];
    xRange?: [number, number];
    yRange?: [number, number];
}) {
    const W = 320;
    const H = 190;
    const [x0, x1] = xRange;
    const [y0, y1] = yRange;
    const px = (v: number) => 20 + ((v - x0) / (x1 - x0)) * (W - 40);
    const py = (v: number) => H - 24 - ((v - y0) / (y1 - y0)) * (H - 48);
    const all = lines ?? (line ? [line] : []);
    const xs = [x0, x1];
    return (
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="graph">
            <line x1={20} y1={py(0)} x2={W - 20} y2={py(0)} stroke={P.dim} strokeWidth="1.2" />
            <line x1={px(0)} y1={12} x2={px(0)} y2={H - 12} stroke={P.dim} strokeWidth="1.2" />
            {all.map((ln, i) => (
                <line
                    key={i}
                    x1={px(xs[0])}
                    y1={py(ln.m * xs[0] + ln.p)}
                    x2={px(xs[1])}
                    y2={py(ln.m * xs[1] + ln.p)}
                    stroke={ln.color ?? P.gold}
                    strokeWidth="2"
                />
            ))}
            {points.map((pt, i) => (
                <g key={i}>
                    <circle cx={px(pt.x)} cy={py(pt.y)} r="4.5" fill={pt.color ?? P.gold2} />
                    {pt.label && <text x={px(pt.x) + 7} y={py(pt.y) - 7} fontSize="11" fill={P.cream}>{pt.label}</text>}
                </g>
            ))}
        </svg>
    );
}

/* مثلث قائم أو عام بعلامات على الأضلاع */
export function Triangle({
    a = 'A',
    b = 'B',
    c = 'C',
    labels = ['', '', ''],
    right = false,
    extra,
}: {
    a?: string;
    b?: string;
    c?: string;
    labels?: [string, string, string];
    right?: boolean;
    extra?: React.ReactNode;
}) {
    const A = { x: 60, y: 150 };
    const B = { x: 250, y: 150 };
    const Cc = { x: right ? 60 : 150, y: right ? 40 : 45 };
    return (
        <svg viewBox="0 0 320 180" role="img" aria-label="triangle">
            <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${Cc.x},${Cc.y}`} fill="none" stroke={P.cream} strokeWidth="1.8" />
            {right && <path d={`M${A.x} ${A.y - 14} h14 v14`} fill="none" stroke={P.gold} strokeWidth="1.4" />}
            <text x={A.x - 14} y={A.y + 6} fontSize="13" fill={P.gold2}>{a}</text>
            <text x={B.x + 6} y={B.y + 6} fontSize="13" fill={P.gold2}>{b}</text>
            <text x={Cc.x - 4} y={Cc.y - 8} fontSize="13" fill={P.gold2}>{c}</text>
            <text x={(A.x + B.x) / 2} y={A.y + 18} textAnchor="middle" fontSize="11" fill={P.dim}>{labels[0]}</text>
            <text x={(B.x + Cc.x) / 2 + 8} y={(B.y + Cc.y) / 2} fontSize="11" fill={P.dim}>{labels[1]}</text>
            <text x={(A.x + Cc.x) / 2 - 22} y={(A.y + Cc.y) / 2} fontSize="11" fill={P.dim}>{labels[2]}</text>
            {extra}
        </svg>
    );
}

/* دائرة ومستقيم: الوضع النسبي */
export function CircleLine({ d, r, label }: { d: number; r: number; label?: string }) {
    const W = 320;
    const cx = 150;
    const cy = 85;
    const R = 52;
    const yLine = cy + (d / r) * R;
    return (
        <svg viewBox={`0 0 ${W} 170`} role="img" aria-label="circle and line">
            <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.gold} strokeWidth="1.8" />
            <circle cx={cx} cy={cy} r="3" fill={P.gold2} />
            <line x1={20} y1={yLine} x2={W - 40} y2={yLine} stroke={P.teal} strokeWidth="2" />
            <line x1={cx} y1={cy} x2={cx} y2={yLine} stroke={P.cream} strokeDasharray="4 3" strokeWidth="1.2" />
            <text x={cx + 6} y={(cy + yLine) / 2} fontSize="11" fill={P.cream}>{label ?? 'd'}</text>
        </svg>
    );
}
