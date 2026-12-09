import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Play, ArrowRight, CheckCircle2, ShieldCheck, Award, Flame, BookOpen, 
  Terminal, Sparkles, Layers, Cpu, Code2, Globe, Database, Compass, Check,
  RotateCcw, Loader2, ExternalLink, QrCode
} from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { useAuthStore } from '../../stores/authStore.js';
import { useProgressStore } from '../../stores/progressStore.js';
import { getCourse, getLanguages } from '../../content/loader/index.js';
import { pythonRuntime } from '../../runtimes/python/pythonRuntime.js';
import { useSEO } from '../../hooks/useSEO.js';
import { ContinueLearningCard } from '../../components/home/ContinueLearningCard.jsx';
import { ByteLabMascot } from '../../components/ui/ByteLabMascot.jsx';

export function HomePage() {
  useSEO({
    title: 'ByteLab | Python 3.11 Lab for Saveetha (19AI301 / CS3301)',
    description: 'Master Python Programming (19AI301 / CS3301) for Saveetha Engineering College. In-browser Pyodide WASM execution, structured lectures, and spaced-retrieval review.'
  });

  const { isAuthenticated, user } = useAuthStore();
  const { completedChapters, totalPoints, streakDays } = useProgressStore();
  const course = getCourse('python-programming');

  // Multi-Language Interactive Console State
  const [activeLangTab, setActiveLangTab] = useState('python');

  // Python interactive code
  const [sandboxCode, setSandboxCode] = useState(
`# Welcome to ByteLab — Multi-Language Systems Lab
# 19AI301 / CS3301 Python Programming Engine

def quick_analyze(numbers):
    total = sum(numbers)
    avg = total / len(numbers) if numbers else 0
    squares = [x ** 2 for x in numbers]
    return {
        "count": len(numbers),
        "sum": total,
        "average": round(avg, 2),
        "squares": squares[:5]
    }

data = [12, 45, 67, 89, 23, 56, 78, 90]
results = quick_analyze(data)

print("✦ ByteLab Python 3.11 Runtime Verified")
for key, val in results.items():
    print(f"  • {key.capitalize()}: {val}")
`
  );
  const [sandboxState, setSandboxState] = useState('IDLE');
  const [sandboxStdout, setSandboxStdout] = useState('');
  const [sandboxStderr, setSandboxStderr] = useState('');
  const [sandboxTime, setSandboxTime] = useState(0);

  // Multi-language code snippets
  const languageSnippets = {
    python: {
      title: 'Python 3.11 (Pyodide WASM)',
      tagline: 'Active interactive runtime in WebAssembly worker',
      isLive: true
    },
    cpp: {
      title: 'C++20 Systems & Data Structures',
      tagline: 'Zero-overhead abstractions & memory control',
      isLive: false,
      code: `// ByteLab C++20 Systems Architecture
#include <iostream>
#include <vector>
#include <algorithm>
#include <memory>

template <typename T>
class ByteVector {
    std::vector<T> data_;
public:
    void push(T val) { data_.push_back(std::move(val)); }
    size_t size() const noexcept { return data_.size(); }
    void display() const {
        for (const auto& item : data_) {
            std::cout << item << " ";
        }
        std::cout << "\\n";
    }
};

int main() {
    auto vec = std::make_unique<ByteVector<int>>();
    vec->push(10);
    vec->push(20);
    vec->push(30);
    std::cout << "ByteLab C++20 Vector Size: " << vec->size() << "\\n";
    return 0;
}`,
      output: `✦ ByteLab C++20 Clang/WASM Target
ByteLab C++20 Vector Size: 3
Memory footprint: 48 bytes (Stack frame isolated)`
    },
    typescript: {
      title: 'TypeScript 5.x Web Runtime',
      tagline: 'Type-safe systems, async concurrency & APIs',
      isLive: false,
      code: `// ByteLab TypeScript 5.x Systems Model
interface NodeMetrics {
  readonly id: string;
  latencyMs: number;
  status: 'active' | 'degraded' | 'offline';
}

class TelemetryCollector<T extends NodeMetrics> {
  private nodes: Map<string, T> = new Map();

  register(node: T): void {
    this.nodes.set(node.id, node);
  }

  averageLatency(): number {
    const latencies = Array.from(this.nodes.values()).map(n => n.latencyMs);
    return latencies.reduce((a, b) => a + b, 0) / latencies.length;
  }
}

const cluster = new TelemetryCollector();
cluster.register({ id: 'edge-01', latencyMs: 14.2, status: 'active' });
cluster.register({ id: 'edge-02', latencyMs: 18.5, status: 'active' });
console.log("Cluster Mean Latency:", cluster.averageLatency(), "ms");`,
      output: `✦ ByteLab TypeScript 5.4 V8 Runtime
Cluster Mean Latency: 16.35 ms
Type safety: Strict mode (0 diagnostics)`
    },
    rust: {
      title: 'Rust 1.75+ Concurrency & Memory Safety',
      tagline: 'Guaranteed memory safety with zero garbage collection',
      isLive: false,
      code: `// ByteLab Rust Systems Architecture
use std::sync::mpsc;
use std::thread;
use std::time::Duration;

fn main() {
    let (tx, rx) = mpsc::channel();

    thread::spawn(move || {
        let vals = vec![
            String::from("packet_01"),
            String::from("packet_02"),
            String::from("packet_03"),
        ];
        for val in vals {
            tx.send(val).unwrap();
            thread::sleep(Duration::from_millis(50));
        }
    });

    for received in rx {
        println!("Received in worker: {}", received);
    }
}`,
      output: `✦ ByteLab Rust 1.75 WASM Runtime
Received in worker: packet_01
Received in worker: packet_02
Received in worker: packet_03
Borrow checker verified: 0 data races`
    }
  };

  const handleRunSandbox = async () => {
    setSandboxState('RUNNING');
    setSandboxStdout('');
    setSandboxStderr('');

    const res = await pythonRuntime.execute({
      sourceCode: sandboxCode,
      timeoutMs: 5000
    });

    setSandboxState(res.status === 'passed' ? 'PASSED' : 'RUNTIME_ERROR');
    setSandboxStdout(res.stdout);
    setSandboxStderr(res.stderr);
    setSandboxTime(res.executionTimeMs);
  };

  return (
    <div className="flex flex-col w-full bg-[#eeefe9] text-[#4d4f46]">
      {/* SECTION 1: Engineering Sketchbook Hero */}
      <section className="w-full bg-[#eeefe9] py-16 sm:py-20 border-b border-[#bfc1b7] px-4 md:px-8">
        <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-[760px] space-y-6 text-center md:text-left">
            {/* Status Chip / Category Label */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-[6px] bg-white border border-[#bfc1b7] text-[12px] text-[#4d4f46]">
              <span className="w-2 h-2 rounded-full bg-[#2c8c66]" />
              <span className="font-mono tracking-widest text-[#23251d] font-semibold">MULTI-LANGUAGE ENGINEERING LAB</span>
            </div>

            {/* Monumental Display Headline */}
            <h1 className="text-[36px] sm:text-[52px] lg:text-[60px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#23251d]">
              Master computer science &amp; systems from first principles.
            </h1>

            {/* Subtitle / Lead Paragraph */}
            <p className="text-[17px] sm:text-[19px] text-[#4d4f46] max-w-2xl leading-relaxed">
              An autonomous tutorial and execution platform. Read structured university lectures, inspect visual memory models, and run verified code in isolated browser sandboxes.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3.5">
              <Link to="/courses/python-programming">
                <Button variant="primary" size="lg">
                  <span>Start Python Track (19AI301)</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/courses">
                <Button variant="secondary" size="lg">
                  <span>Explore All Curricula</span>
                </Button>
              </Link>
            </div>

            {/* Guarantee / Metrics Strip */}
            <div className="pt-4 flex flex-wrap items-center justify-center md:justify-start gap-6 text-[13px] text-[#6c6e63]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2c8c66]" />
                <span>5 Academic Units • 30+ Chapters</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#23251d]" />
                <span>Client-Side Pyodide WASM</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#7c44a6]" />
                <span>CO1–CO5 Outcome Analytics</span>
              </div>
            </div>
          </div>

          {/* Signature Sketchbook Mascot in Hero Margin */}
          <div className="shrink-0 flex flex-col items-center gap-2 p-5 rounded-[6px] bg-[#fcfcfa] border border-[#bfc1b7]">
            <ByteLabMascot pose="terminal" size={96} />
            <span className="text-[11px] font-mono text-[#6c6e63] uppercase tracking-wider">
              ByteLab WASM Engine
            </span>
          </div>
        </div>

        {/* Supported Technologies Strip */}
        <div className="max-w-[1100px] mx-auto pt-12 sm:pt-16 border-t border-[#dcdfd2] mt-12 sm:mt-16">
          <div className="text-center text-[11px] font-mono tracking-[0.2em] text-[#6c6e63] font-semibold uppercase mb-6">
            Supported &amp; Architecture-Ready Languages
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 text-[14px] font-mono font-medium text-[#6c6e63]">
            <span className="flex items-center gap-1.5 text-[#23251d] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#2c8c66]" />
              PYTHON 3.11
            </span>
            <span className="hover:text-[#23251d] transition-colors">C++20</span>
            <span className="hover:text-[#23251d] transition-colors">C17 SYSTEMS</span>
            <span className="hover:text-[#23251d] transition-colors">TYPESCRIPT 5</span>
            <span className="hover:text-[#23251d] transition-colors">RUST 1.75</span>
            <span className="hover:text-[#23251d] transition-colors">SQL RELATIONAL</span>
            <span className="hover:text-[#23251d] transition-colors">WASM CORE</span>
          </div>
        </div>
      </section>

      {/* SECTION 1.5: Continue Learning & Daily Spaced-Retrieval Review */}
      <ContinueLearningCard />

      {/* SECTION 2: Multi-Language Interactive Console (White card on cream canvas, dark inner editor) */}
      <section className="w-full bg-[#eeefe9] text-[#4d4f46] py-16 sm:py-20 px-4 md:px-8 border-b border-[#bfc1b7] select-none">
        <div className="max-w-[1100px] mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#1078a3] font-semibold">
                EXECUTION RUNTIME
              </span>
              <h2 className="text-[26px] sm:text-[34px] font-bold text-[#23251d] tracking-tight mt-1">
                Type, compile, and experiment in isolated sandboxes.
              </h2>
            </div>
            <div className="text-[13px] text-[#6c6e63] max-w-xs">
              Zero backend queues. Pyodide WebAssembly executes directly on your hardware with 100% privacy.
            </div>
          </div>

          <div className="bg-white border border-[#bfc1b7] rounded-[6px] p-4 sm:p-6 space-y-4">
            {/* Language Switcher Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveLangTab('python')}
                className={`px-3.5 py-1.5 rounded-[6px] text-[13px] font-medium transition-colors cursor-pointer flex items-center gap-2 ${
                  activeLangTab === 'python'
                    ? 'bg-[#23251d] text-white font-semibold'
                    : 'bg-[#e5e7e0] text-[#4d4f46] hover:text-[#23251d] border border-[#bfc1b7]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#2c8c66]" />
                <span>Python 3.11 (Active WASM)</span>
              </button>
              <button
                onClick={() => setActiveLangTab('cpp')}
                className={`px-3.5 py-1.5 rounded-[6px] text-[13px] font-medium transition-colors cursor-pointer flex items-center gap-2 ${
                  activeLangTab === 'cpp'
                    ? 'bg-[#23251d] text-white font-semibold'
                    : 'bg-[#e5e7e0] text-[#4d4f46] hover:text-[#23251d] border border-[#bfc1b7]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#2c84e0]" />
                <span>C++20 Systems</span>
              </button>
              <button
                onClick={() => setActiveLangTab('typescript')}
                className={`px-3.5 py-1.5 rounded-[6px] text-[13px] font-medium transition-colors cursor-pointer flex items-center gap-2 ${
                  activeLangTab === 'typescript'
                    ? 'bg-[#23251d] text-white font-semibold'
                    : 'bg-[#e5e7e0] text-[#4d4f46] hover:text-[#23251d] border border-[#bfc1b7]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#f7a501]" />
                <span>TypeScript Web</span>
              </button>
              <button
                onClick={() => setActiveLangTab('rust')}
                className={`px-3.5 py-1.5 rounded-[6px] text-[13px] font-medium transition-colors cursor-pointer flex items-center gap-2 ${
                  activeLangTab === 'rust'
                    ? 'bg-[#23251d] text-white font-semibold'
                    : 'bg-[#e5e7e0] text-[#4d4f46] hover:text-[#23251d] border border-[#bfc1b7]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#7c44a6]" />
                <span>Rust Concurrency</span>
              </button>
            </div>

            {/* Inner Dark Code Editor Container */}
            <div className="rounded-[6px] overflow-hidden border border-[#23251d] bg-[#23251d] text-white">
              {activeLangTab === 'python' ? (
                <div className="flex flex-col md:flex-row h-[480px] font-mono text-[13px] bg-[#23251d]">
                  {/* Python Interactive Editor Area */}
                  <div className="flex-1 flex flex-col border-b md:border-b-0 md:border-r border-[#33342d] overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#33342d] border-b border-[#4d4f46]/40 text-[12px]">
                      <div className="flex items-center gap-2 text-[#b6b7af]">
                        <span className="w-2 h-2 rounded-full bg-[#2c8c66]" />
                        <span className="font-semibold text-white">main.py</span>
                        <span className="text-[11px] text-[#9b9c92]">(Python 3.11 WASM)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSandboxCode(`# Welcome to ByteLab — Multi-Language Systems Lab\n# 19AI301 / CS3301 Python Programming Engine\n\ndef quick_analyze(numbers):\n    total = sum(numbers)\n    avg = total / len(numbers) if numbers else 0\n    squares = [x ** 2 for x in numbers]\n    return {\n        "count": len(numbers),\n        "sum": total,\n        "average": round(avg, 2),\n        "squares": squares[:5]\n    }\n\ndata = [12, 45, 67, 89, 23, 56, 78, 90]\nresults = quick_analyze(data)\n\nprint("✦ ByteLab Python 3.11 Runtime Verified")\nfor key, val in results.items():\n    print(f"  • {key.capitalize()}: {val}")\n`)}
                          className="px-2.5 py-1 rounded-[6px] bg-white/10 hover:bg-white/15 text-[#b6b7af] hover:text-white text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
                          title="Reset code"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Reset</span>
                        </button>
                        <button
                          onClick={handleRunSandbox}
                          disabled={sandboxState === 'RUNNING'}
                          className="px-3 py-1 rounded-[6px] bg-[#f7a501] active:bg-[#dd9001] disabled:opacity-60 text-[#23251d] font-bold text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          {sandboxState === 'RUNNING' ? (
                            <>
                              <Loader2 className="w-3 h-3 animate-spin" />
                              <span>Executing...</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3 h-3 fill-current" />
                              <span>Run Python</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    
                    {/* Code editing area with line numbers */}
                    <div className="flex-1 flex overflow-hidden bg-[#23251d]">
                      <div className="w-10 py-3 text-right pr-3 select-none text-[#9b9c92] text-[12px] font-mono border-r border-[#33342d]">
                        {sandboxCode.split('\n').map((_, i) => (
                          <div key={i} className="leading-6">{i + 1}</div>
                        ))}
                      </div>
                      <textarea
                        value={sandboxCode}
                        onChange={(e) => setSandboxCode(e.target.value)}
                        spellCheck={false}
                        aria-label="Python Interactive Code Sandbox"
                        className="flex-1 p-3 bg-transparent text-white font-mono text-[12.5px] leading-6 resize-none focus:outline-none overflow-y-auto selection:bg-[#f7a501]/30"
                      />
                    </div>
                  </div>

                  {/* Real-time WASM Execution Console Output */}
                  <div className="w-full md:w-[340px] bg-[#33342d] flex flex-col justify-between shrink-0 overflow-hidden">
                    <div className="p-3 bg-[#33342d] border-b border-[#4d4f46]/40 flex items-center justify-between text-[11.5px]">
                      <div className="flex items-center gap-1.5 font-semibold text-[#b6b7af] uppercase tracking-wider text-[10.5px]">
                        <Terminal className="w-3.5 h-3.5 text-[#f7a501]" />
                        <span>Execution Console</span>
                      </div>
                      {sandboxTime > 0 && (
                        <span className="text-[10.5px] font-mono text-[#d9eddf] bg-[#2c8c66]/30 px-2 py-0.5 rounded-[6px] border border-[#2c8c66]/50">
                          {sandboxTime}ms
                        </span>
                      )}
                    </div>

                    <div className="flex-1 p-4 overflow-y-auto font-mono text-[12px] space-y-2 bg-[#23251d]">
                      {sandboxState === 'RUNNING' && (
                        <div className="text-[#b6b7af] flex items-center gap-2">
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#f7a501]" />
                          <span>Compiling in Pyodide WebAssembly worker...</span>
                        </div>
                      )}
                      {sandboxStdout && (
                        <pre className="text-[#d9eddf] whitespace-pre-wrap leading-relaxed font-mono">
                          {sandboxStdout}
                        </pre>
                      )}
                      {sandboxStderr && (
                        <pre className="text-[#f7d6d3] whitespace-pre-wrap leading-relaxed font-mono">
                          {sandboxStderr}
                        </pre>
                      )}
                      {!sandboxStdout && !sandboxStderr && sandboxState === 'IDLE' && (
                        <div className="text-[#b6b7af] text-[12px] leading-relaxed space-y-2">
                          <p className="text-white font-medium">✦ Ready for WebAssembly execution.</p>
                          <p>Click <b className="text-[#f7a501]">"Run Python"</b> to evaluate algorithms with zero server latency.</p>
                        </div>
                      )}
                    </div>

                    <div className="p-3 border-t border-[#4d4f46]/40 bg-[#33342d]">
                      <Link to="/practice">
                        <Button variant="pill-on-dark" size="sm" className="w-full flex items-center justify-center gap-1.5 text-[12px]">
                          <span>Open Full IDE Sandbox</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-6 font-mono text-[13px] flex flex-col md:flex-row gap-4 h-[480px] overflow-hidden bg-[#23251d]">
                  {/* Static Preview Code Column */}
                  <div className="flex-1 flex flex-col justify-between overflow-hidden">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10 text-[12px] text-[#b6b7af]">
                      <span>{languageSnippets[activeLangTab].title}</span>
                      <span className="px-2 py-0.5 rounded-[6px] bg-white/10 text-white text-[10px]">Track Preview</span>
                    </div>
                    <pre className="flex-1 overflow-y-auto py-3 text-white/90 leading-relaxed select-text font-mono">
                      <code>{languageSnippets[activeLangTab].code}</code>
                    </pre>
                    <div className="pt-2 text-[11px] text-[#9b9c92]">
                      {languageSnippets[activeLangTab].tagline}
                    </div>
                  </div>

                  {/* Compilation Output Column */}
                  <div className="w-full md:w-[340px] bg-[#33342d] p-4 rounded-[6px] border border-white/10 flex flex-col justify-between shrink-0">
                    <div className="space-y-3">
                      <div className="text-[11px] uppercase tracking-wider text-[#b6b7af] border-b border-white/10 pb-2">
                        Simulated Environment Output
                      </div>
                      <pre className="text-[#d9eddf] text-[12px] whitespace-pre-wrap leading-relaxed font-mono">
                        {languageSnippets[activeLangTab].output}
                      </pre>
                    </div>
                    <div className="pt-4 border-t border-white/10">
                      <Link to="/courses">
                        <Button variant="pill-on-dark" size="sm" className="w-full">
                          <span>View Language Roadmap</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Capability Grid */}
      <section className="w-full bg-[#eeefe9] py-16 sm:py-20 px-4 md:px-8 border-b border-[#bfc1b7]">
        <div className="max-w-[1200px] mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#6c6e63] font-semibold">THE PEDAGOGICAL ENGINE</span>
            <h2 className="text-[28px] sm:text-[38px] font-bold text-[#23251d] tracking-tight leading-tight">
              Designed for cognitive retention and systems understanding.
            </h2>
            <p className="text-[15px] text-[#4d4f46] leading-relaxed">
              We eliminated the fluff of generic tutorial sites. Every concept is coupled with structural notes, visual stack models, and immediate compiler feedback.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Card 1 */}
            <div className="p-6 rounded-[6px] bg-white border border-[#bfc1b7] hover:border-[#23251d] transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-[6px] bg-[#23251d] text-white flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="text-[18px] font-bold text-[#23251d] tracking-tight">
                  Academic Rigor
                </h3>
                <p className="text-[13px] text-[#4d4f46] leading-relaxed">
                  Strict university-level syllabi structured into 46 structured learning days. Every topic includes concrete memory complexity tables.
                </p>
              </div>
              <Link to="/courses/python-programming" className="text-[13px] font-medium text-[#1078a3] hover:underline flex items-center gap-1">
                <span>View syllabus</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            {/* Card 2 */}
            <div className="p-6 rounded-[6px] bg-white border border-[#bfc1b7] hover:border-[#23251d] transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-[6px] bg-[#23251d] text-white flex items-center justify-center">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-[18px] font-bold text-[#23251d] tracking-tight">
                  Zero-Backend WASM
                </h3>
                <p className="text-[13px] text-[#4d4f46] leading-relaxed">
                  Pyodide runs in a Web Worker inside your browser. No server downtime, zero queue latency, and complete security for educational institutions.
                </p>
              </div>
              <Link to="/practice" className="text-[13px] font-medium text-[#1078a3] hover:underline flex items-center gap-1">
                <span>Open playground</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            {/* Card 3 */}
            <div className="p-6 rounded-[6px] bg-white border border-[#bfc1b7] hover:border-[#23251d] transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-[6px] bg-[#23251d] text-white flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-[18px] font-bold text-[#23251d] tracking-tight">
                  Visual Memory Tracer
                </h3>
                <p className="text-[13px] text-[#4d4f46] leading-relaxed">
                  Observe variables mutate on the stack and heap in real time. Deconstruct recursion, pointer aliasing, and loop states step by step.
                </p>
              </div>
              <Link to="/courses/python-programming/chapter/day-19" className="text-[13px] font-medium text-[#1078a3] hover:underline flex items-center gap-1">
                <span>Inspect recursion</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            {/* Card 4 */}
            <div className="p-6 rounded-[6px] bg-white border border-[#bfc1b7] hover:border-[#23251d] transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-[6px] bg-[#23251d] text-white flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-[18px] font-bold text-[#23251d] tracking-tight">
                  Outcome Analytics
                </h3>
                <p className="text-[13px] text-[#4d4f46] leading-relaxed">
                  Real-time mapping to Course Outcomes (CO1–CO5) and Bloom's Taxonomy levels so students and professors track genuine mastery.
                </p>
              </div>
              <Link to="/progress" className="text-[13px] font-medium text-[#1078a3] hover:underline flex items-center gap-1">
                <span>Track outcomes</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Active Learning Advantage */}
      <section className="w-full bg-[#eeefe9] text-[#4d4f46] py-16 sm:py-20 px-4 md:px-8 border-b border-[#bfc1b7] select-none">
        <div className="max-w-[1100px] mx-auto space-y-12">
          <div className="max-w-2xl space-y-4">
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#1078a3] font-semibold">
              THE ACTIVE LEARNING ADVANTAGE
            </span>
            <h2 className="text-[30px] sm:text-[42px] font-bold text-[#23251d] tracking-tight leading-tight">
              Watching tutorials builds passive illusion. Writing and breaking code builds intuition.
            </h2>
            <p className="text-[16px] text-[#4d4f46] leading-relaxed">
              Research consistently shows that syntax familiarity decays within 48 hours unless applied. ByteLab forces you to think, trace execution, and solve problems with rigorous test suites.
            </p>
          </div>

          {/* Comparison Matrix Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {/* Traditional Platform */}
            <div className="p-7 rounded-[6px] bg-[#fcfcfa] border border-[#bfc1b7] space-y-4">
              <div className="text-[12px] font-mono uppercase text-[#cd4239] font-semibold">
                Generic Video Course
              </div>
              <h3 className="text-[20px] font-bold text-[#23251d]">Passive Video Stream</h3>
              <ul className="space-y-3 text-[14px] text-[#4d4f46]">
                <li className="flex items-start gap-2">
                  <span className="text-[#cd4239] font-bold">✕</span>
                  <span>Hours spent watching someone else type without typing yourself.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#cd4239] font-bold">✕</span>
                  <span>Copy-pasted code solutions that bypass the cognitive struggle.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#cd4239] font-bold">✕</span>
                  <span>No visibility into stack frames, heap allocation, or pointer references.</span>
                </li>
              </ul>
            </div>

            {/* ByteLab Platform */}
            <div className="p-7 rounded-[6px] bg-white border border-[#23251d] space-y-4">
              <div className="text-[12px] font-mono uppercase text-[#2c8c66] font-semibold">
                ByteLab Engineering Platform
              </div>
              <h3 className="text-[20px] font-bold text-[#23251d]">Active Laboratory Sandboxes</h3>
              <ul className="space-y-3 text-[14px] text-[#4d4f46]">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#2c8c66] shrink-0 mt-0.5" />
                  <span>Immediate code execution after every conceptual principle.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#2c8c66] shrink-0 mt-0.5" />
                  <span>Interactive memory models demonstrating variable lifetimes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#2c8c66] shrink-0 mt-0.5" />
                  <span>Automated test suites with hidden edge test cases to verify true mastery.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Active Syllabus Units & Multi-Language Tracks */}
      <section className="w-full bg-[#eeefe9] py-16 sm:py-20 px-4 md:px-8 border-b border-[#bfc1b7]">
        <div className="max-w-[1200px] mx-auto space-y-12">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#6c6e63] font-semibold">
                19AI301 / CS3301 CURRICULUM
              </span>
              <h2 className="text-[26px] sm:text-[34px] font-bold text-[#23251d] tracking-tight mt-1">
                Five Units. 46 Days. Total Mastery.
              </h2>
            </div>
            <Link to="/courses/python-programming">
              <Button variant="secondary" size="sm">
                <span>View Full Syllabus</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>

          {/* 5 Units Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {course.units.map((unit) => (
              <Link
                key={unit.id}
                to={`/courses/python-programming/unit/${unit.id}`}
                className="p-6 rounded-[6px] bg-white border border-[#bfc1b7] hover:border-[#23251d] transition-colors group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-bold text-[#23251d] font-mono bg-[#e5e7e0] border border-[#bfc1b7] px-2 py-0.5 rounded-[6px]">
                      {unit.romanNumber}
                    </span>
                    <Badge variant="co">{unit.outcomes[0]}</Badge>
                  </div>
                  <h3 className="text-[18px] font-bold text-[#23251d] group-hover:underline leading-snug">
                    {unit.title}
                  </h3>
                  <p className="text-[13px] text-[#4d4f46] leading-relaxed line-clamp-3">
                    {unit.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#dcdfd2] mt-5 flex items-center justify-between text-[12px] text-[#6c6e63]">
                  <span>{unit.chapters.length} Chapters • 12 Periods</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#6c6e63] group-hover:text-[#23251d] group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}

            {/* Course Outcomes Matrix Tile */}
            <div className="p-6 rounded-[6px] bg-[#fcfcfa] border border-[#bfc1b7] flex flex-col justify-between">
              <div className="space-y-3">
                <Badge variant="co">Outcome Matrix</Badge>
                <h3 className="text-[18px] font-bold text-[#23251d]">
                  Course Outcomes (CO1–CO5)
                </h3>
                <ul className="text-[12px] text-[#4d4f46] space-y-1.5 pt-1">
                  <li><b className="text-[#23251d]">CO1:</b> Read &amp; write simple programs (Understand)</li>
                  <li><b className="text-[#23251d]">CO2:</b> Conditionals &amp; loops (Create)</li>
                  <li><b className="text-[#23251d]">CO3:</b> Lists, tuples, dictionaries (Apply)</li>
                  <li><b className="text-[#23251d]">CO4:</b> Files, modules, packages (Apply)</li>
                  <li><b className="text-[#23251d]">CO5:</b> NumPy &amp; Data Frame (Apply)</li>
                </ul>
              </div>
              <Link to="/progress" className="pt-4 block">
                <Button variant="secondary" size="sm" className="w-full min-h-[44px]">
                  Track Outcome Mastery
                </Button>
              </Link>
            </div>
          </div>

          {/* Multi-Language Tracks Roadmap */}
          <div className="pt-10 border-t border-[#dcdfd2] space-y-6">
            <div className="space-y-1">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#1078a3] font-semibold">EXPANDING HORIZONS</span>
              <h3 className="text-[22px] font-bold text-[#23251d]">
                Upcoming Multi-Language Curricula Tracks
              </h3>
              <p className="text-[14px] text-[#4d4f46]">
                ByteLab's modular course engine allows students to apply algorithmic thinking across different language paradigms.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-[6px] bg-white border border-[#bfc1b7] space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#6c6e63]">
                  <span>CS3401</span>
                  <span className="px-2 py-0.5 rounded-[6px] bg-[#dceaf6] text-[#1d4ed8] font-semibold">Planned</span>
                </div>
                <h4 className="font-bold text-[15px] text-[#23251d]">Data Structures in C++</h4>
                <p className="text-[12px] text-[#4d4f46]">Pointers, memory management, trees, graphs, and Big-O efficiency.</p>
              </div>

              <div className="p-5 rounded-[6px] bg-white border border-[#bfc1b7] space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#6c6e63]">
                  <span>CS2201</span>
                  <span className="px-2 py-0.5 rounded-[6px] bg-[#f7d6d3] text-[#cd4239] font-semibold">Planned</span>
                </div>
                <h4 className="font-bold text-[15px] text-[#23251d]">TypeScript &amp; Web Runtime</h4>
                <p className="text-[12px] text-[#4d4f46]">Event loops, asynchronous I/O, type systems, and client-server architectures.</p>
              </div>

              <div className="p-5 rounded-[6px] bg-white border border-[#bfc1b7] space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#6c6e63]">
                  <span>CS4201</span>
                  <span className="px-2 py-0.5 rounded-[6px] bg-[#e7d8ee] text-[#7c44a6] font-semibold">Planned</span>
                </div>
                <h4 className="font-bold text-[15px] text-[#23251d]">Systems in Rust</h4>
                <p className="text-[12px] text-[#4d4f46]">Ownership, lifetimes, concurrency without data races, and low-level I/O.</p>
              </div>

              <div className="p-5 rounded-[6px] bg-white border border-[#bfc1b7] space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#6c6e63]">
                  <span>CS3501</span>
                  <span className="px-2 py-0.5 rounded-[6px] bg-[#d9eddf] text-[#2c8c66] font-semibold">Planned</span>
                </div>
                <h4 className="font-bold text-[15px] text-[#23251d]">DBMS &amp; Relational SQL</h4>
                <p className="text-[12px] text-[#4d4f46]">Relational algebra, schema normalization, ACID transactions, and indexing.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: 4-Step Learning Loop */}
      <section className="w-full bg-[#eeefe9] py-16 sm:py-20 px-4 md:px-8 border-b border-[#bfc1b7]">
        <div className="max-w-[1000px] mx-auto text-center space-y-12">
          <div className="space-y-2 max-w-lg mx-auto">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#6c6e63] font-semibold">THE PEDAGOGICAL CYCLE</span>
            <h2 className="text-[26px] sm:text-[32px] font-bold text-[#23251d] tracking-tight">
              The ByteLab Learning Cycle
            </h2>
            <p className="text-[15px] text-[#4d4f46]">
              Proven methodology combining foundational university theory with instant compiler execution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            <div className="p-5 rounded-[6px] bg-white border border-[#bfc1b7]">
              <div className="w-7 h-7 rounded-[6px] bg-[#23251d] text-white flex items-center justify-center font-bold text-[13px] mb-3">
                1
              </div>
              <h3 className="text-[15px] font-bold text-[#23251d] mb-1">Deep Notes</h3>
              <p className="text-[13px] text-[#4d4f46] leading-relaxed">
                Structured university lecture notes with formal syntax references and CPython internals.
              </p>
            </div>

            <div className="p-5 rounded-[6px] bg-white border border-[#bfc1b7]">
              <div className="w-7 h-7 rounded-[6px] bg-[#23251d] text-white flex items-center justify-center font-bold text-[13px] mb-3">
                2
              </div>
              <h3 className="text-[15px] font-bold text-[#23251d] mb-1">Visual Simulation</h3>
              <p className="text-[13px] text-[#4d4f46] leading-relaxed">
                Step-by-step execution tracer inspecting local stack frames and variable memory.
              </p>
            </div>

            <div className="p-5 rounded-[6px] bg-white border border-[#bfc1b7]">
              <div className="w-7 h-7 rounded-[6px] bg-[#23251d] text-white flex items-center justify-center font-bold text-[13px] mb-3">
                3
              </div>
              <h3 className="text-[15px] font-bold text-[#23251d] mb-1">Interactive Sandbox</h3>
              <p className="text-[13px] text-[#4d4f46] leading-relaxed">
                In-browser WebAssembly editor with real-time compiler feedback and strict test assertions.
              </p>
            </div>

            <div className="p-5 rounded-[6px] bg-white border border-[#bfc1b7]">
              <div className="w-7 h-7 rounded-[6px] bg-[#23251d] text-white flex items-center justify-center font-bold text-[13px] mb-3">
                4
              </div>
              <h3 className="text-[15px] font-bold text-[#23251d] mb-1">Outcome Mastery</h3>
              <p className="text-[13px] text-[#4d4f46] leading-relaxed">
                Timed diagnostic assessments mapped directly to Bloom's taxonomy and university benchmarks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6.5: Lifetime Student Project & GitHub QR Generator Spotlight */}
      <section className="w-full bg-[#eeefe9] py-16 sm:py-20 px-4 md:px-8 border-b border-[#bfc1b7]">
        <div className="max-w-[1100px] mx-auto rounded-[6px] bg-white text-[#4d4f46] p-7 sm:p-10 border border-[#bfc1b7] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[#d9eddf] border border-[#2c8c66]/30 text-[#2c8c66] text-[11.5px] font-mono uppercase tracking-wider font-semibold">
              <QrCode className="w-3.5 h-3.5" />
              <span>Student Project Tool • Valid Lifelong</span>
            </div>
            <h2 className="text-[24px] sm:text-[30px] font-bold text-[#23251d] tracking-tight leading-tight">
              Generate a Lifetime-Valid QR Code for Your GitHub Repo
            </h2>
            <p className="text-[14px] text-[#4d4f46] leading-relaxed">
              Submitting a college project, hackathon demo, or lab record? Create a direct static QR code for any GitHub repository or project link. Zero redirects, zero expiration, and $0 forever.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link to="/qr-generator">
              <Button variant="primary" size="lg">
                <QrCode className="w-4 h-4" />
                <span>Open QR Generator</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7: Bottom CTA Band */}
      <section className="w-full bg-[#eeefe9] py-16 sm:py-20 px-4 md:px-8">
        <div className="max-w-[800px] mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-white border border-[#bfc1b7] text-[12px] text-[#23251d]">
            <Sparkles className="w-3.5 h-3.5 text-[#f7a501]" />
            <span className="font-medium">Free, open, and client-side</span>
          </div>

          <h2 className="text-[32px] sm:text-[44px] font-extrabold text-[#23251d] tracking-tight leading-tight">
            Ready to master computer science?
          </h2>

          <p className="text-[16px] sm:text-[18px] text-[#4d4f46] max-w-xl mx-auto leading-relaxed">
            Join students and developers who are building true computational thinking with ByteLab's hands-on sandboxes.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link to="/courses/python-programming">
              <Button variant="primary" size="lg">
                <span>Start Learning Now</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/practice">
              <Button variant="secondary" size="lg">
                <span>Try the Playground</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
