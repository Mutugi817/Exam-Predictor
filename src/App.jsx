import React, { useState, useEffect } from 'react';
import { 
  Search, Moon, Sun, ChevronRight, Code, Award, TrendingUp, 
  Database, Cpu, Zap, Layers, FlaskConical, Bug, 
  BrainCircuit, Boxes, ShieldCheck, Terminal, Globe, 
  Braces, Fingerprint, Command, Activity, Network,
  Info, Scale, Heart, Beaker, FileCode
} from 'lucide-react';

const App = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Theory', 'Database', 'GUI & Testing', 'Algorithms', 'Logic Fixes'];

  const examTrends = [
    { concept: "JDBC Implementation", weight: "28%" },
    { concept: "Polymorphism & Binding", weight: "22%" },
    { concept: "JUnit & Testing Pyramid", weight: "18%" },
    { concept: "GUI & Lambda Listeners", weight: "15%" },
    { concept: "VCS & Deployment", weight: "12%" }
  ];

  const solvedQuestions = [
    {
      id: 1,
      title: "Bank Interest Scenario (Dec 2021)",
      question: "CBK, CFI and KFA banks provide 8%, 7% and 9% interest respectively. Implement using overriding.",
      solution: "class Bank { double getRate() { return 0; } }\nclass CBK extends Bank { double getRate() { return 8; } }\nclass CFI extends Bank { double getRate() { return 7; } }\n// This is Dynamic Binding: JVM determines object type at runtime.",
      category: "Algorithms",
      icon: <Scale className="text-emerald-500" />
    },
    {
      id: 2,
      title: "The Testing Pyramid (2021/2022)",
      question: "Briefly discuss how you would apply the Testing Pyramid in Java applications.",
      solution: "1. Unit Tests (Base): Test individual methods/classes (JUnit).\n2. Integration Tests (Middle): Test how modules work together (DB/API).\n3. UI/E2E Tests (Top): Test the whole system from a user perspective.\n*Strategy: Write many unit tests, fewer UI tests.*",
      category: "GUI & Testing",
      icon: <Layers className="text-blue-500" />
    },
    {
      id: 3,
      title: "Lambda GUI Listeners (April 2021)",
      question: "Rewrite an anonymous ActionListener for 'button' using a Lambda expression.",
      solution: "// Old Way:\nbutton.addActionListener(new ActionListener() { ... });\n\n// Lambda Way (Modern Java):\nbutton.addActionListener(evt -> System.out.println(\"Handled!\"));",
      category: "GUI & Testing",
      icon: <Zap className="text-amber-500" />
    },
    {
      id: 4,
      title: "Register Class: Error Hunt (5 Marks)",
      question: "Identify errors in the provided Register class snippet (Common Q1).",
      solution: "1. 'import java.io.*' -> Missing semicolon.\n2. 'public static void Main' -> 'main' must be lowercase.\n3. 'String message' -> Missing semicolon.\n4. 'system.out.println' -> 'System' must be capitalized.\n5. 'name messsage.readLine()' -> variable 'name' not defined.",
      category: "Logic Fixes",
      icon: <Bug className="text-rose-500" />
    },
    {
      id: 5,
      title: "Student Aggregation (Dec 2021)",
      question: "A Student has a Course (name, dept). Implement the relationship (10 Marks).",
      solution: "class Course { String cName, dept; }\nclass Student {\n  String regNo;\n  Course course; // Aggregation (HAS-A)\n  static String inst = \"Egerton\"; // Common to all objects\n}",
      category: "Theory",
      icon: <Network className="text-cyan-500" />
    },
    {
      id: 6,
      title: "JUnit Test Structure (May 2022)",
      question: "Demonstrate the structure of a simple JUnit test class.",
      solution: "import org.junit.Test;\nimport static org.junit.Assert.*;\n\npublic class MyTest {\n  @Test\n  public void testSum() {\n    assertEquals(5, calculator.add(2, 3));\n  }\n}",
      category: "GUI & Testing",
      icon: <Beaker className="text-purple-500" />
    },
    {
      id: 7,
      title: "JDBC: SQL Execution Loop",
      question: "Complete the statement to iterate through a ResultSet and print 'User'.",
      solution: "ResultSet rs = stmt.executeQuery(\"SELECT * FROM users\");\nwhile (rs.next()) {\n  String user = rs.getString(\"User\");\n  System.out.println(\"Username: \" + user);\n}\ncon.close();",
      category: "Database",
      icon: <Database className="text-emerald-500" />
    }
  ];

  const filteredQuestions = solvedQuestions.filter(q => 
    (activeCategory === 'All' || q.category === activeCategory) &&
    (q.title.toLowerCase().includes(searchQuery.toLowerCase()) || q.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className={`${darkMode ? 'dark' : ''} min-h-screen transition-all duration-700 font-mono`}>
      <div className="bg-[#f8fafc] dark:bg-[#030303] text-[#0f172a] dark:text-[#e2e8f0] min-h-screen selection:bg-emerald-500/30">
        
        {/* Navigation - Glowing Logo Version */}
        <nav className="sticky top-0 z-50 border-b border-slate-200 dark:border-white/5 backdrop-blur-xl bg-white/80 dark:bg-black/80 px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="relative">
                <div className="absolute -inset-2 bg-emerald-500/40 rounded-xl blur-lg group-hover:bg-emerald-500/60 transition duration-500 animate-pulse"></div>
                <div className="relative flex items-center justify-center w-11 h-11 bg-black rounded-xl border border-emerald-500/50">
                  <Terminal size={24} className="text-emerald-400" />
                </div>
              </div>
              <div className="flex flex-col">
                <h1 className="text-xl font-black tracking-tighter uppercase leading-none italic">
                  MADE <span className="text-emerald-500">FAMILIAR</span>
                </h1>
                <span className="text-[9px] text-slate-500 dark:text-emerald-500/50 font-bold tracking-[0.25em] mt-1">CS • EGERTON UNIVERSITY</span>
              </div>
            </div>

            <div className="flex items-center gap-8">
              <div className="hidden lg:flex items-center gap-8 text-[10px] font-black tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity">
                <a href="#" className="hover:text-emerald-500">Documentation</a>
                <a href="#" className="hover:text-emerald-500">Resits</a>
                <a href="#" className="hover:text-emerald-500">Archive</a>
              </div>
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="w-10 h-10 rounded-xl border border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
              >
                {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-slate-600" />}
              </button>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-6 py-12">
          
          {/* Hero Section */}
          <div className="relative mb-24 rounded-[2.5rem] overflow-hidden border border-slate-200 dark:border-white/5 bg-white dark:bg-[#080808] shadow-2xl shadow-emerald-500/5">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-emerald-500/5 to-transparent"></div>
            <div className="p-10 lg:p-24 grid lg:grid-cols-5 items-center gap-16">
              <div className="lg:col-span-3">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-black mb-10 tracking-[0.3em] uppercase">
                  <Fingerprint size={14} /> Security Cleared: Egerton University
                </div>
                <h2 className="text-6xl lg:text-8xl font-black mb-10 leading-[0.85] tracking-tighter text-slate-900 dark:text-white">
                  Think in <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Objects.</span>
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-xl mb-12 max-w-xl font-medium leading-relaxed">
                  The ultimate open-source revision portal for Egerton University's COMP 223. 
                  Accelerate your resit preparation with precision solutions.
                </p>
                <div className="flex flex-wrap gap-5">
                  <button className="px-10 py-5 bg-emerald-500 hover:bg-emerald-600 text-black font-black rounded-2xl transition-all shadow-xl shadow-emerald-500/20 active:scale-95 flex items-center gap-3">
                    INITIALIZE REVISION <ChevronRight size={22} />
                  </button>
                  <button className="px-10 py-5 border border-slate-200 dark:border-white/10 text-xs font-black rounded-2xl hover:bg-white/5 transition-all tracking-widest uppercase">
                    Download Papers
                  </button>
                </div>
              </div>

              <div className="lg:col-span-2 hidden lg:block relative">
                <div className="absolute inset-0 bg-emerald-500/20 blur-[100px] rounded-full"></div>
                <div className="relative p-1 bg-white dark:bg-black border border-slate-200 dark:border-white/10 rounded-[2rem] shadow-2xl">
                   <div className="bg-slate-50 dark:bg-[#0c0c0c] rounded-[1.8rem] p-8 space-y-6">
                     <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-rose-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
                     </div>
                     <div className="space-y-3 font-mono">
                        <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold">
                          <Code size={14} /> <span>Main.java</span>
                        </div>
                        <div className="h-2 w-3/4 bg-slate-200 dark:bg-white/5 rounded-full"></div>
                        <div className="h-2 w-full bg-slate-200 dark:bg-white/5 rounded-full"></div>
                        <div className="h-2 w-1/2 bg-emerald-500/30 rounded-full animate-pulse"></div>
                     </div>
                     <div className="pt-4 border-t border-slate-200 dark:border-white/5 grid grid-cols-2 gap-3">
                        <div className="p-3 bg-white dark:bg-black rounded-xl border border-slate-100 dark:border-white/5 text-[9px] font-black text-center uppercase tracking-widest">JUnit 5.0</div>
                        <div className="p-3 bg-white dark:bg-black rounded-xl border border-slate-100 dark:border-white/5 text-[9px] font-black text-center uppercase tracking-widest text-emerald-500">Passed</div>
                     </div>
                   </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Sidebar Analytics */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-white dark:bg-[#080808] border border-slate-200 dark:border-white/5 rounded-[2.5rem] p-10">
                <h3 className="text-[10px] font-black tracking-[0.4em] mb-12 opacity-50 uppercase flex items-center justify-between">
                  PAPER STATISTICS <Activity size={16} className="text-emerald-500" />
                </h3>
                <div className="space-y-10">
                  {examTrends.map((trend, idx) => (
                    <div key={idx} className="group cursor-default">
                      <div className="flex justify-between mb-3 text-[10px] font-black uppercase tracking-[0.2em]">
                        <span className="group-hover:text-emerald-500 transition-colors">{trend.concept}</span>
                        <span className="text-emerald-500">{trend.weight}</span>
                      </div>
                      <div className="h-1 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-1000"
                          style={{ width: trend.weight }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="group relative overflow-hidden bg-black p-10 rounded-[2.5rem] border border-white/10">
                <div className="absolute -right-4 -bottom-4 text-emerald-500/10 group-hover:scale-110 transition-transform duration-700">
                  <BrainCircuit size={160} />
                </div>
                <h4 className="text-2xl font-black mb-4 text-white uppercase italic">Study Focus</h4>
                <p className="text-xs font-bold leading-relaxed text-slate-400 mb-6">
                  2022 trends show a heavy focus on <span className="text-emerald-400">Testing Pyramids</span> and <span className="text-emerald-400">Lambda Expressions</span>. Don't just memorize; understand the "HAS-A" relationship logic for Question 5.
                </p>
                <div className="inline-flex items-center gap-2 text-emerald-400 text-[10px] font-black tracking-widest uppercase border-b border-emerald-400/30 pb-1 cursor-pointer hover:border-emerald-400 transition-all">
                  View Full Roadmap <ChevronRight size={12} />
                </div>
              </div>
            </div>

            {/* Questions Hub */}
            <div className="lg:col-span-8 space-y-10">
              <div className="flex flex-col md:flex-row gap-6">
                 <div className="relative flex-grow">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-emerald-500" size={20} />
                    <input 
                      type="text" 
                      placeholder="ENTER TOPIC OR QUESTION ID..." 
                      className="w-full pl-16 pr-8 py-6 bg-white dark:bg-[#080808] border border-slate-200 dark:border-white/10 rounded-2xl focus:border-emerald-500 outline-none transition-all placeholder:text-slate-500 text-xs font-black tracking-widest uppercase"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                 </div>
                 <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                    {categories.map(c => (
                      <button 
                        key={c}
                        onClick={() => setActiveCategory(c)}
                        className={`px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${activeCategory === c ? 'bg-emerald-500 text-black border-transparent shadow-lg shadow-emerald-500/20' : 'bg-white dark:bg-black border-slate-200 dark:border-white/10 text-slate-500 hover:border-emerald-500/50'}`}
                      >
                        {c}
                      </button>
                    ))}
                 </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {filteredQuestions.map(q => (
                  <div key={q.id} className="bg-white dark:bg-[#080808] border border-slate-200 dark:border-white/5 rounded-[2rem] p-10 hover:border-emerald-500 transition-all group flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-10">
                         <div className="p-4 bg-slate-50 dark:bg-white/5 rounded-2xl group-hover:bg-emerald-500/10 group-hover:scale-110 transition-all duration-500">
                           {q.icon}
                         </div>
                         <div className="text-[9px] font-black px-3 py-1 bg-slate-100 dark:bg-white/5 rounded-full text-slate-500 tracking-[0.2em] uppercase">{q.category}</div>
                      </div>
                      <h5 className="text-xl font-black mb-4 group-hover:text-emerald-500 transition-colors uppercase italic leading-tight">{q.title}</h5>
                      <p className="text-[11px] text-slate-500 font-bold mb-8 italic leading-relaxed">PROMPT: {q.question}</p>
                    </div>
                    <div className="relative">
                       <pre className="bg-slate-50 dark:bg-black/60 p-6 rounded-2xl border border-slate-100 dark:border-white/5 text-[11px] text-emerald-600 dark:text-emerald-400 overflow-x-auto font-mono whitespace-pre-wrap leading-relaxed">
                         {q.solution}
                       </pre>
                       <div className="absolute -top-3 -right-3 w-8 h-8 bg-black border border-white/10 rounded-lg flex items-center justify-center text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity">
                         <FileCode size={14} />
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>

        <footer className="py-24 px-6 border-t border-slate-200 dark:border-white/5 mt-32 bg-white dark:bg-black/50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-12">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-black transition-all">
                  <Terminal size={22} />
                </div>
                <div>
                  <p className="text-[11px] font-black tracking-[0.5em] uppercase italic">Made Familiar CS</p>
                  <p className="text-[9px] font-bold text-slate-500 uppercase mt-1">Compiled by Brian Gakenge</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-[11px] font-black tracking-[0.2em] uppercase px-8 py-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
                Created with <Heart size={14} className="text-rose-500 fill-rose-500 animate-pulse" /> by <span className="text-emerald-500">Brian Gakenge</span>
              </div>

              <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest text-center md:text-right">
                <p>Njoro Main Campus Archive</p>
                <p className="mt-1">Build ID: 2026.1.20-PRO</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;