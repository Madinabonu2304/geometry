import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Calculator, Square, Box, Circle, Triangle, Cylinder, Cone, Globe2 } from 'lucide-react';

type ShapeCategory = '2d' | '3d';

type InputDef = { key: string; label: string; symbol: string };
type ResultDef = { key: string; label: string; symbol: string; value: (inputs: Record<string, number>) => number | null | string; unit: string };

interface KnownOption {
  id: string;
  label: string;
  inputs: InputDef[];
  results: ResultDef[];
}

interface ShapeConfig {
  id: string;
  name: string;
  category: ShapeCategory;
  icon: React.ReactNode;
  svgRender: React.ReactNode;
  knownOptions: KnownOption[];
}

// SVG Components for Shapes
const SvgSquare = () => <svg viewBox="0 0 100 100" className="w-full h-full text-emerald-500"><rect x="20" y="20" width="60" height="60" fill="none" stroke="currentColor" strokeWidth="3"/></svg>;
const SvgRectangle = () => <svg viewBox="0 0 100 100" className="w-full h-full text-emerald-500"><rect x="10" y="30" width="80" height="40" fill="none" stroke="currentColor" strokeWidth="3"/></svg>;
const SvgCircle = () => <svg viewBox="0 0 100 100" className="w-full h-full text-emerald-500"><circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="3"/><circle cx="50" cy="50" r="2" fill="currentColor"/><line x1="50" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4"/></svg>;
const SvgTriangle = () => <svg viewBox="0 0 100 100" className="w-full h-full text-emerald-500"><polygon points="50,20 90,80 10,80" fill="none" stroke="currentColor" strokeWidth="3"/></svg>;
const SvgCube = () => <svg viewBox="0 0 100 100" className="w-full h-full text-cyan-500"><path d="M30,30 L70,30 L70,70 L30,70 Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M45,15 L85,15 L85,55 L45,55 Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M30,30 L45,15 M70,30 L85,15 M70,70 L85,55 M30,70 L45,55" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
const SvgCuboid = () => <svg viewBox="0 0 100 100" className="w-full h-full text-cyan-500"><path d="M20,40 L80,40 L80,80 L20,80 Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M35,20 L95,20 L95,60 L35,60 Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M20,40 L35,20 M80,40 L95,20 M80,80 L95,60 M20,80 L35,60" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
const SvgSphere = () => <svg viewBox="0 0 100 100" className="w-full h-full text-cyan-500"><circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2"/><ellipse cx="50" cy="50" rx="40" ry="12" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
const SvgCylinder = () => <svg viewBox="0 0 100 100" className="w-full h-full text-cyan-500"><ellipse cx="50" cy="20" rx="30" ry="10" fill="none" stroke="currentColor" strokeWidth="2"/><ellipse cx="50" cy="80" rx="30" ry="10" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M20,20 L20,80 M80,20 L80,80" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
const SvgCone = () => <svg viewBox="0 0 100 100" className="w-full h-full text-cyan-500"><ellipse cx="50" cy="80" rx="35" ry="12" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M50,15 L15,80 M50,15 L85,80" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;

const shapesConfig: ShapeConfig[] = [
  // 2D SHAPES
  {
    id: 'kvadrat',
    name: 'Kvadrat',
    category: '2d',
    icon: <Square className="w-6 h-6" />,
    svgRender: <SvgSquare />,
    knownOptions: [
      {
        id: 'tomonlar',
        label: 'Tomon uzunligi (a)',
        inputs: [{ key: 'a', label: 'Tomoni', symbol: 'a' }],
        results: [
          { key: 'S', label: 'Yuzasi', symbol: 'S', value: (i) => i.a ? i.a * i.a : null, unit: 'm²' },
          { key: 'P', label: 'Perimetri', symbol: 'P', value: (i) => i.a ? 4 * i.a : null, unit: 'm' }
        ]
      },
      {
        id: 'yuza',
        label: 'Yuzasi (S)',
        inputs: [{ key: 'S', label: 'Yuzasi', symbol: 'S' }],
        results: [
          { key: 'a', label: 'Tomoni', symbol: 'a', value: (i) => i.S ? Math.sqrt(i.S) : null, unit: 'm' },
          { key: 'P', label: 'Perimetri', symbol: 'P', value: (i) => i.S ? 4 * Math.sqrt(i.S) : null, unit: 'm' }
        ]
      }
    ]
  },
  {
    id: 'tortburchak',
    name: "To'g'ri to'rtburchak",
    category: '2d',
    icon: <Square className="w-6 h-6 scale-x-150" />,
    svgRender: <SvgRectangle />,
    knownOptions: [
      {
        id: 'tomonlar',
        label: 'Tomonlari (a, b)',
        inputs: [
          { key: 'a', label: 'Bo\'yi', symbol: 'a' },
          { key: 'b', label: 'Eni', symbol: 'b' }
        ],
        results: [
          { key: 'S', label: 'Yuzasi', symbol: 'S', value: (i) => (i.a && i.b) ? i.a * i.b : null, unit: 'm²' },
          { key: 'P', label: 'Perimetri', symbol: 'P', value: (i) => (i.a && i.b) ? 2 * (i.a + i.b) : null, unit: 'm' },
          { key: 'd', label: 'Diagonali', symbol: 'd', value: (i) => (i.a && i.b) ? Math.sqrt(i.a*i.a + i.b*i.b) : null, unit: 'm' }
        ]
      },
      {
        id: 'yuza_va_tomon',
        label: 'Yuzasi va bitta tomoni (S, a)',
        inputs: [
          { key: 'S', label: 'Yuzasi', symbol: 'S' },
          { key: 'a', label: 'Ma\'lum tomoni', symbol: 'a' }
        ],
        results: [
          { key: 'b', label: 'Noma\'lum tomoni', symbol: 'b', value: (i) => (i.S && i.a) ? i.S / i.a : null, unit: 'm' },
          { key: 'P', label: 'Perimetri', symbol: 'P', value: (i) => (i.S && i.a) ? 2 * (i.a + i.S / i.a) : null, unit: 'm' }
        ]
      }
    ]
  },
  {
    id: 'doira',
    name: 'Doira',
    category: '2d',
    icon: <Circle className="w-6 h-6" />,
    svgRender: <SvgCircle />,
    knownOptions: [
      {
        id: 'radius',
        label: 'Radiusi (r)',
        inputs: [{ key: 'r', label: 'Radius', symbol: 'r' }],
        results: [
          { key: 'S', label: 'Yuzasi', symbol: 'S', value: (i) => i.r ? Math.PI * i.r * i.r : null, unit: 'm²' },
          { key: 'C', label: 'Aylana uzunligi', symbol: 'C', value: (i) => i.r ? 2 * Math.PI * i.r : null, unit: 'm' },
          { key: 'd', label: 'Diametri', symbol: 'd', value: (i) => i.r ? 2 * i.r : null, unit: 'm' }
        ]
      },
      {
        id: 'yuza',
        label: 'Yuzasi (S)',
        inputs: [{ key: 'S', label: 'Yuzasi', symbol: 'S' }],
        results: [
          { key: 'r', label: 'Radius', symbol: 'r', value: (i) => i.S ? Math.sqrt(i.S / Math.PI) : null, unit: 'm' },
          { key: 'C', label: 'Aylana uzunligi', symbol: 'C', value: (i) => i.S ? 2 * Math.PI * Math.sqrt(i.S / Math.PI) : null, unit: 'm' }
        ]
      }
    ]
  },
  {
    id: 'uchburchak',
    name: 'Uchburchak',
    category: '2d',
    icon: <Triangle className="w-6 h-6" />,
    svgRender: <SvgTriangle />,
    knownOptions: [
      {
        id: 'tomonlar',
        label: 'Uchala tomoni (a, b, c)',
        inputs: [
          { key: 'a', label: '1-tomon', symbol: 'a' },
          { key: 'b', label: '2-tomon', symbol: 'b' },
          { key: 'c', label: '3-tomon', symbol: 'c' }
        ],
        results: [
          { key: 'P', label: 'Perimetri', symbol: 'P', value: (i) => (i.a && i.b && i.c) ? i.a + i.b + i.c : null, unit: 'm' },
          { key: 'S', label: 'Yuzasi (Geron)', symbol: 'S', value: (i) => {
              if (!i.a || !i.b || !i.c) return null;
              if (i.a + i.b <= i.c || i.a + i.c <= i.b || i.b + i.c <= i.a) return 'Xato: Uchburchak mavjud emas';
              const p = (i.a + i.b + i.c) / 2;
              return Math.sqrt(p * (p - i.a) * (p - i.b) * (p - i.c));
            }, unit: 'm²' }
        ]
      },
      {
        id: 'asos_balandlik',
        label: 'Asosi va balandligi (a, h)',
        inputs: [
          { key: 'a', label: 'Asosi', symbol: 'a' },
          { key: 'h', label: 'Balandligi', symbol: 'h' }
        ],
        results: [
          { key: 'S', label: 'Yuzasi', symbol: 'S', value: (i) => (i.a && i.h) ? 0.5 * i.a * i.h : null, unit: 'm²' }
        ]
      }
    ]
  },
  // 3D SHAPES
  {
    id: 'kub',
    name: 'Kub',
    category: '3d',
    icon: <Box className="w-6 h-6" />,
    svgRender: <SvgCube />,
    knownOptions: [
      {
        id: 'tomonlar',
        label: 'Qirrasi uzunligi (a)',
        inputs: [{ key: 'a', label: 'Qirrasi', symbol: 'a' }],
        results: [
          { key: 'V', label: 'Hajmi', symbol: 'V', value: (i) => i.a ? Math.pow(i.a, 3) : null, unit: 'm³' },
          { key: 'S', label: 'To\'la sirt yuzi', symbol: 'S', value: (i) => i.a ? 6 * Math.pow(i.a, 2) : null, unit: 'm²' },
          { key: 'd', label: 'Diagonali', symbol: 'd', value: (i) => i.a ? i.a * Math.sqrt(3) : null, unit: 'm' }
        ]
      },
      {
        id: 'hajm',
        label: 'Hajmi (V)',
        inputs: [{ key: 'V', label: 'Hajmi', symbol: 'V' }],
        results: [
          { key: 'a', label: 'Qirrasi', symbol: 'a', value: (i) => i.V ? Math.cbrt(i.V) : null, unit: 'm' },
          { key: 'S', label: 'To\'la sirt yuzi', symbol: 'S', value: (i) => i.V ? 6 * Math.pow(Math.cbrt(i.V), 2) : null, unit: 'm²' }
        ]
      }
    ]
  },
  {
    id: 'parallelepiped',
    name: 'Parallelepiped',
    category: '3d',
    icon: <Box className="w-6 h-6 scale-x-150" />,
    svgRender: <SvgCuboid />,
    knownOptions: [
      {
        id: 'tomonlar',
        label: 'O\'lchamlari (a, b, c)',
        inputs: [
          { key: 'a', label: 'Bo\'yi', symbol: 'a' },
          { key: 'b', label: 'Eni', symbol: 'b' },
          { key: 'c', label: 'Balandligi', symbol: 'c' }
        ],
        results: [
          { key: 'V', label: 'Hajmi', symbol: 'V', value: (i) => (i.a && i.b && i.c) ? i.a * i.b * i.c : null, unit: 'm³' },
          { key: 'S', label: 'To\'la sirt yuzi', symbol: 'S', value: (i) => (i.a && i.b && i.c) ? 2 * (i.a * i.b + i.b * i.c + i.a * i.c) : null, unit: 'm²' },
          { key: 'd', label: 'Diagonali', symbol: 'd', value: (i) => (i.a && i.b && i.c) ? Math.sqrt(i.a*i.a + i.b*i.b + i.c*i.c) : null, unit: 'm' }
        ]
      }
    ]
  },
  {
    id: 'shar',
    name: 'Shar (Sfera)',
    category: '3d',
    icon: <Globe2 className="w-6 h-6" />,
    svgRender: <SvgSphere />,
    knownOptions: [
      {
        id: 'radius',
        label: 'Radiusi (r)',
        inputs: [{ key: 'r', label: 'Radius', symbol: 'r' }],
        results: [
          { key: 'V', label: 'Hajmi', symbol: 'V', value: (i) => i.r ? (4/3) * Math.PI * Math.pow(i.r, 3) : null, unit: 'm³' },
          { key: 'S', label: 'Sfera yuzasi', symbol: 'S', value: (i) => i.r ? 4 * Math.PI * Math.pow(i.r, 2) : null, unit: 'm²' }
        ]
      },
      {
        id: 'hajm',
        label: 'Hajmi (V)',
        inputs: [{ key: 'V', label: 'Hajmi', symbol: 'V' }],
        results: [
          { key: 'r', label: 'Radius', symbol: 'r', value: (i) => i.V ? Math.cbrt((3 * i.V) / (4 * Math.PI)) : null, unit: 'm' },
          { key: 'S', label: 'Sfera yuzasi', symbol: 'S', value: (i) => i.V ? 4 * Math.PI * Math.pow(Math.cbrt((3 * i.V) / (4 * Math.PI)), 2) : null, unit: 'm²' }
        ]
      }
    ]
  },
  {
    id: 'silindr',
    name: 'Silindr',
    category: '3d',
    icon: <Cylinder className="w-6 h-6" />,
    svgRender: <SvgCylinder />,
    knownOptions: [
      {
        id: 'radius_balandlik',
        label: 'Radiusi va balandligi (r, h)',
        inputs: [
          { key: 'r', label: 'Asos radiusi', symbol: 'r' },
          { key: 'h', label: 'Balandligi', symbol: 'h' }
        ],
        results: [
          { key: 'V', label: 'Hajmi', symbol: 'V', value: (i) => (i.r && i.h) ? Math.PI * i.r * i.r * i.h : null, unit: 'm³' },
          { key: 'S', label: 'To\'la sirt yuzi', symbol: 'S', value: (i) => (i.r && i.h) ? 2 * Math.PI * i.r * (i.r + i.h) : null, unit: 'm²' },
          { key: 'S_yon', label: 'Yon sirt yuzi', symbol: 'S_yon', value: (i) => (i.r && i.h) ? 2 * Math.PI * i.r * i.h : null, unit: 'm²' }
        ]
      },
      {
        id: 'hajm_radius',
        label: 'Hajmi va radiusi (V, r)',
        inputs: [
          { key: 'V', label: 'Hajmi', symbol: 'V' },
          { key: 'r', label: 'Asos radiusi', symbol: 'r' }
        ],
        results: [
          { key: 'h', label: 'Balandligi', symbol: 'h', value: (i) => (i.V && i.r) ? i.V / (Math.PI * i.r * i.r) : null, unit: 'm' }
        ]
      }
    ]
  },
  {
    id: 'konus',
    name: 'Konus',
    category: '3d',
    icon: <Cone className="w-6 h-6" />,
    svgRender: <SvgCone />,
    knownOptions: [
      {
        id: 'radius_balandlik',
        label: 'Radiusi va balandligi (r, h)',
        inputs: [
          { key: 'r', label: 'Asos radiusi', symbol: 'r' },
          { key: 'h', label: 'Balandligi', symbol: 'h' }
        ],
        results: [
          { key: 'V', label: 'Hajmi', symbol: 'V', value: (i) => (i.r && i.h) ? (1/3) * Math.PI * i.r * i.r * i.h : null, unit: 'm³' },
          { key: 'l', label: 'Yasovchisi', symbol: 'l', value: (i) => (i.r && i.h) ? Math.sqrt(i.r*i.r + i.h*i.h) : null, unit: 'm' },
          { key: 'S', label: 'To\'la sirt yuzi', symbol: 'S', value: (i) => (i.r && i.h) ? Math.PI * i.r * (i.r + Math.sqrt(i.r*i.r + i.h*i.h)) : null, unit: 'm²' }
        ]
      }
    ]
  }
];

const formatNumber = (val: number | string | null) => {
  if (val === null) return '-';
  if (typeof val === 'string') return val;
  if (isNaN(val) || !isFinite(val)) return 'Xato qiymat';
  return Number.isInteger(val) ? val.toString() : val.toFixed(4);
};

export default function App() {
  const [selectedShape, setSelectedShape] = useState<ShapeConfig | null>(null);
  const [selectedKnown, setSelectedKnown] = useState<KnownOption | null>(null);
  const [inputs, setInputs] = useState<Record<string, string>>({});

  const handleShapeSelect = (shape: ShapeConfig) => {
    setSelectedShape(shape);
    setSelectedKnown(shape.knownOptions[0]);
    setInputs({});
  };

  const handleKnownSelect = (known: KnownOption) => {
    setSelectedKnown(known);
    setInputs({});
  };

  const handleInputChange = (key: string, value: string) => {
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setInputs(prev => ({ ...prev, [key]: value }));
    }
  };

  const parsedInputs = Object.fromEntries(
    Object.entries(inputs).map(([k, v]) => [k, parseFloat(v as string) || 0])
  );

  const shapes2D = shapesConfig.filter(s => s.category === '2d');
  const shapes3D = shapesConfig.filter(s => s.category === '3d');

  return (
    <div className="min-h-screen bg-black font-sans text-zinc-300 selection:bg-emerald-500/30 pb-12">
      {/* Header */}
      <header className="bg-zinc-950 border-b border-zinc-800 p-4 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500/10 p-2 rounded-lg text-emerald-500 border border-emerald-500/20">
              <Calculator className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-semibold text-zinc-100 tracking-tight">Geometriya Pro</h1>
          </div>
          {selectedShape && (
            <button
              onClick={() => setSelectedShape(null)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-zinc-900 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 border border-zinc-800 transition-colors text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Bosh sahifa
            </button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 pt-10">
        <AnimatePresence mode="wait">
          {/* DASHBOARD: SELECT SHAPE */}
          {!selectedShape && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid lg:grid-cols-2 gap-12"
            >
              {/* 2D Section */}
              <div className="space-y-6">
                <div className="border-b border-zinc-800 pb-4">
                  <h2 className="text-2xl font-semibold text-zinc-100">Planimetriya</h2>
                  <p className="text-zinc-500 text-sm mt-1">2D Geometrik shakllar</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {shapes2D.map((shape) => (
                    <button
                      key={shape.id}
                      onClick={() => handleShapeSelect(shape)}
                      className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-900 transition-all flex flex-col items-center gap-4 group"
                    >
                      <div className="w-16 h-16 text-zinc-600 group-hover:text-emerald-500 transition-colors">
                        {shape.svgRender}
                      </div>
                      <span className="text-sm font-medium text-zinc-300 group-hover:text-zinc-100">{shape.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3D Section */}
              <div className="space-y-6">
                <div className="border-b border-zinc-800 pb-4">
                  <h2 className="text-2xl font-semibold text-zinc-100">Stereometriya</h2>
                  <p className="text-zinc-500 text-sm mt-1">3D Fazoviy jismlar</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {shapes3D.map((shape) => (
                    <button
                      key={shape.id}
                      onClick={() => handleShapeSelect(shape)}
                      className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 hover:border-cyan-500/50 hover:bg-zinc-900 transition-all flex flex-col items-center gap-4 group"
                    >
                      <div className="w-16 h-16 text-zinc-600 group-hover:text-cyan-500 transition-colors">
                        {shape.svgRender}
                      </div>
                      <span className="text-sm font-medium text-zinc-300 group-hover:text-zinc-100">{shape.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* CALCULATOR VIEW */}
          {selectedShape && selectedKnown && (
            <motion.div
              key="calculator"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="grid lg:grid-cols-12 gap-8"
            >
              {/* Left Panel: Visual & Configuration */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[300px]">
                  <div className="w-48 h-48 mb-6 drop-shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                    {selectedShape.svgRender}
                  </div>
                  <h2 className="text-2xl font-bold text-zinc-100">{selectedShape.name}</h2>
                  <p className="text-zinc-500 text-sm mt-1 uppercase tracking-widest">
                    {selectedShape.category === '2d' ? 'Planimetriya' : 'Stereometriya'}
                  </p>
                </div>

                <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-4">
                  <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Hisoblash turi</h3>
                  <div className="space-y-2">
                    {selectedShape.knownOptions.map(option => (
                      <button
                        key={option.id}
                        onClick={() => handleKnownSelect(option)}
                        className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-colors border ${
                          selectedKnown.id === option.id 
                            ? 'bg-zinc-900 border-zinc-700 text-zinc-100' 
                            : 'bg-transparent border-transparent text-zinc-500 hover:bg-zinc-900/50 hover:text-zinc-300'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Panel: Inputs & Results */}
              <div className="lg:col-span-8 space-y-6">
                {/* Inputs */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8">
                  <h3 className="text-lg font-medium text-zinc-100 mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Kiritish maydoni
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {selectedKnown.inputs.map((input) => (
                      <div key={input.key} className="space-y-2">
                        <label className="flex justify-between text-sm font-medium text-zinc-400">
                          <span>{input.label}</span>
                          <span className="font-mono text-zinc-500">{input.symbol} =</span>
                        </label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={inputs[input.key] || ''}
                          onChange={(e) => handleInputChange(input.key, e.target.value)}
                          placeholder="0.00"
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-emerald-400 font-mono text-lg focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all placeholder:text-zinc-700"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Results */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
                  <h3 className="text-lg font-medium text-zinc-100 mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
                    Natijalar
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {selectedKnown.results.map((result) => {
                      const val = result.value(parsedInputs);
                      const isReady = val !== null && val !== '-' && typeof val === 'number' && val > 0;
                      const isError = typeof val === 'string' && val.startsWith('Xato');
                      
                      return (
                        <div key={result.key} className="bg-zinc-950 border border-zinc-800/50 rounded-xl p-5 relative overflow-hidden group">
                          <div className="absolute top-0 left-0 w-1 h-full bg-zinc-800 group-hover:bg-cyan-500/50 transition-colors"></div>
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-sm font-medium text-zinc-400">{result.label}</span>
                            <span className="font-mono text-xs text-zinc-600 bg-zinc-900 px-2 py-1 rounded">{result.symbol}</span>
                          </div>
                          <div className="flex items-baseline gap-2 mt-2">
                            <span className={`font-mono text-2xl tracking-tight ${isError ? 'text-red-400 text-base' : isReady ? 'text-zinc-100' : 'text-zinc-700'}`}>
                              {formatNumber(val)}
                            </span>
                            {isReady && !isError && (
                              <span className="text-sm font-mono text-zinc-500">
                                {result.unit}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
