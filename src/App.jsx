import React, { useState, useEffect } from 'react';
import { 
  Heart, Brain, Calendar, BarChart3, Settings, CheckCircle2, 
  Play, User, Trophy, ArrowRight, ShieldCheck, Zap, ChevronRight, 
  Activity, X, RefreshCw, Share2, Calculator, Grid3X3
} from 'lucide-react';

// --- 游戏组件：数学速算 ---
const MathGame = ({ onFinish, onClose }) => {
  const [question, setQuestion] = useState({});
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [answer, setAnswer] = useState('');
  const [gameState, setGameState] = useState('playing'); // playing, finished

  const generateQuestion = () => {
    // 难度升级：数字范围从 20 调整到 50
    let a = Math.floor(Math.random() * 50) + 1;
    let b = Math.floor(Math.random() * 50) + 1;
    const isPlus = Math.random() > 0.5;

    // 修复BUG：如果是减法，确保 a >= b，避免出现负数，方便长辈计算
    if (!isPlus && a < b) {
      [a, b] = [b, a];
    }

    setQuestion({
      text: `${a} ${isPlus ? '+' : '-'} ${b} = ?`,
      val: isPlus ? a + b : a - b
    });
    setAnswer('');
  };

  useEffect(() => {
    generateQuestion();
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timer);
          setGameState('finished');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleInput = (num) => {
    const newAns = answer + num;
    setAnswer(newAns);
    if (parseInt(newAns) === question.val) {
      setScore(s => s + 10);
      generateQuestion();
    }
  };

  if (gameState === 'finished') {
    return (
      <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center p-8 animate-in fade-in">
        <Trophy size={64} className="text-yellow-500 mb-4" />
        <h2 className="text-3xl font-bold mb-2">时间到！</h2>
        <p className="text-slate-500 mb-8">您在30秒内获得了</p>
        <div className="text-6xl font-black text-slate-800 mb-8">{score}<span className="text-xl">分</span></div>
        <button onClick={() => onFinish(score)} className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold text-lg w-full mb-4">
          保存成绩
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-50 flex flex-col">
      <div className="p-4 flex justify-between items-center bg-white shadow-sm">
        <span className="font-bold text-lg">⏱️ {timeLeft}s</span>
        <span className="font-bold text-xl text-blue-600">得分: {score}</span>
        <button onClick={onClose}><X /></button>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="text-5xl font-bold mb-12 text-slate-800">{question.text}</div>
        <div className="text-4xl h-16 w-full bg-white rounded-xl border-2 border-blue-100 flex items-center justify-center mb-8 font-mono">
          {answer}
        </div>
        <div className="grid grid-cols-3 gap-4 w-full max-w-xs">
          {[1,2,3,4,5,6,7,8,9].map(n => (
            <button key={n} onClick={() => handleInput(n)} className="h-16 bg-white rounded-xl shadow-sm text-2xl font-bold active:bg-blue-50 border border-slate-200">
              {n}
            </button>
          ))}
          <button onClick={() => setAnswer('')} className="h-16 bg-red-50 rounded-xl text-red-500 font-bold border border-red-100">C</button>
          <button onClick={() => handleInput(0)} className="h-16 bg-white rounded-xl shadow-sm text-2xl font-bold active:bg-blue-50 border border-slate-200">0</button>
          <button onClick={() => generateQuestion()} className="h-16 bg-blue-50 rounded-xl text-blue-500 font-bold border border-blue-100">跳过</button>
        </div>
      </div>
    </div>
  );
};

// --- 游戏组件：翻牌记忆 ---
const MemoryGame = ({ onFinish, onClose }) => {
  const ICONS = ['🍎', '🍌', '🍇', '🍊', '🐶', '🐱'];
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    const items = [...ICONS, ...ICONS].sort(() => Math.random() - 0.5);
    setCards(items.map((icon, id) => ({ id, icon })));
  }, []);

  useEffect(() => {
    if (flipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = flipped;
      if (cards[first].icon === cards[second].icon) {
        setMatched([...matched, first, second]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  }, [flipped]);

  useEffect(() => {
    if (matched.length === ICONS.length * 2 && matched.length > 0) {
      setTimeout(() => onFinish(Math.max(100 - moves * 5, 10)), 500); // 简单的计分逻辑
    }
  }, [matched]);

  const handleFlip = (index) => {
    if (flipped.length < 2 && !flipped.includes(index) && !matched.includes(index)) {
      setFlipped([...flipped, index]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-50 flex flex-col">
      <div className="p-4 flex justify-between items-center bg-white shadow-sm">
        <span className="font-bold text-lg">步数: {moves}</span>
        <h3 className="font-bold">翻牌记忆</h3>
        <button onClick={onClose}><X /></button>
      </div>
      
      {/* 新增规则描述 */}
      <div className="px-6 pt-4">
        <div className="bg-blue-50 text-blue-800 p-3 rounded-xl text-sm flex items-start gap-2">
          <Brain size={16} className="mt-0.5 flex-shrink-0" />
          <p>规则：点击卡片翻面，记住位置并找出两张相同的图案。请尽量用最少的步数完成！</p>
        </div>
      </div>

      <div className="flex-1 p-4 flex items-center justify-center">
        <div className="grid grid-cols-3 gap-3 w-full max-w-xs">
          {cards.map((card, index) => (
            <button
              key={index}
              onClick={() => handleFlip(index)}
              className={`aspect-square rounded-xl text-4xl flex items-center justify-center transition-all duration-300 transform ${
                flipped.includes(index) || matched.includes(index)
                  ? 'bg-white rotate-0 border-2 border-blue-200'
                  : 'bg-blue-500 rotate-y-180 text-transparent'
              }`}
            >
              {flipped.includes(index) || matched.includes(index) ? card.icon : '?'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- 主程序 ---
const INITIAL_TASKS = [
  { id: 1, title: '每日朗读', desc: '大声朗读新闻或书报10分钟', completed: false, category: '语言', icon: <Brain size={18}/> },
  { id: 2, title: '户外散步', desc: '感受自然，走够4000步', completed: false, category: '运动', icon: <Activity size={18}/> },
  { id: 3, title: '联系子女', desc: '给孩子打个电话或发微信', completed: false, category: '社交', icon: <User size={18}/> },
];

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [userRole, setUserRole] = useState(null); // 'parent' or 'child'
  const [activeGame, setActiveGame] = useState(null);
  const [gameScores, setGameScores] = useState({ math: 0, memory: 0 });
  const [history, setHistory] = useState([85, 92, 78, 88, 95]); // 模拟历史数据

  // 如果还没选角色，显示登录页
  if (!userRole) {
    return (
      <div className="min-h-screen bg-slate-50 p-8 flex flex-col justify-center items-center font-sans">
        <div className="bg-white p-4 rounded-3xl shadow-lg mb-8">
          <Brain size={64} className="text-blue-600" />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 mb-2">脑力守护者</h1>
        <p className="text-slate-500 mb-12 text-center">为中国家庭设计的<br/>认知健康管理伴侣</p>
        
        <div className="space-y-4 w-full max-w-xs">
          <button onClick={() => setUserRole('parent')} className="w-full bg-blue-600 text-white p-5 rounded-2xl font-bold text-lg flex items-center justify-between shadow-blue-200 shadow-xl active:scale-95 transition-transform">
            <span>我是父母</span>
            <ChevronRight />
          </button>
          <button onClick={() => setUserRole('child')} className="w-full bg-white text-slate-700 p-5 rounded-2xl font-bold text-lg flex items-center justify-between shadow-sm border border-slate-100 active:scale-95 transition-transform">
            <span>我是子女</span>
            <ChevronRight />
          </button>
        </div>
      </div>
    );
  }

  // 生成日报文本
  const generateReport = () => {
    const date = new Date().toLocaleDateString();
    const finishedTasks = tasks.filter(t => t.completed).length;
    const report = `【脑力守护日报 ${date}】\n👤 用户：老爸/老妈\n✅ 完成任务：${finishedTasks}/${tasks.length}\n🧮 速算得分：${gameScores.math}\n🧠 记忆得分：${gameScores.memory}\n🌟 状态：精神饱满！\n\n(来自：脑力守护者App)`;
    navigator.clipboard.writeText(report);
    alert('日报已复制！请粘贴发送到微信群。');
  };

  const handleGameFinish = (gameId, score) => {
    setGameScores(prev => ({ ...prev, [gameId]: Math.max(prev[gameId], score) })); // 保留最高分
    setActiveGame(null);
    // 模拟增加脑力分
    setHistory(prev => [...prev.slice(1), Math.min(100, prev[prev.length-1] + 2)]);
  };

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen font-sans pb-24">
      {/* 顶部栏 */}
      <div className="bg-white p-6 pt-8 pb-4 rounded-b-[32px] shadow-sm mb-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">{userRole === 'parent' ? '早安，长辈' : '爸妈的健康数据'}</h1>
            <p className="text-sm text-slate-500">{new Date().toLocaleDateString()} | 这里的每一天都很重要</p>
          </div>
          <div className="bg-slate-100 p-2 rounded-full" onClick={() => setUserRole(null)}>
            <RefreshCw size={20} className="text-slate-600" />
          </div>
        </div>
        
        {/* 核心数据卡片 */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 text-white shadow-lg shadow-blue-200">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="text-blue-100 text-sm font-medium mb-1">今日脑力指数</div>
              <div className="text-4xl font-bold tracking-tight">
                {Math.round((gameScores.math + gameScores.memory)/2 + 60)}
              </div>
            </div>
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <Activity className="text-white" />
            </div>
          </div>
          <div className="flex gap-2 text-sm bg-black/10 p-3 rounded-xl">
            <CheckCircle2 size={16} className="text-emerald-300" />
            <span>已完成 {tasks.filter(t=>t.completed).length} 项日常打卡</span>
          </div>
        </div>
      </div>

      {/* 游戏区域 */}
      {activeTab === 'games' && (
        <div className="px-6 animate-in slide-in-from-right">
          <h2 className="font-bold text-xl text-slate-800 mb-4 flex items-center gap-2">
            <Zap className="text-yellow-500 fill-yellow-500" /> 每日训练
          </h2>
          <div className="grid grid-cols-1 gap-4">
            <div onClick={() => setActiveGame('math')} className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 active:scale-95 transition-transform">
              <div className="bg-orange-100 w-16 h-16 rounded-2xl flex items-center justify-center text-orange-600">
                <Calculator size={32} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-slate-800">快速心算</h3>
                <p className="text-sm text-slate-500">锻炼前额叶 | 最高分: {gameScores.math}</p>
              </div>
              <button className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-bold">开始</button>
            </div>

            <div onClick={() => setActiveGame('memory')} className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 active:scale-95 transition-transform">
              <div className="bg-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center text-purple-600">
                <Grid3X3 size={32} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-slate-800">图像记忆</h3>
                <p className="text-sm text-slate-500">锻炼海马体 | 最高分: {gameScores.memory}</p>
              </div>
              <button className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-bold">开始</button>
            </div>
          </div>
          
          <button onClick={generateReport} className="w-full mt-8 bg-emerald-500 text-white p-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-200 active:scale-95 transition-all">
            <Share2 /> 生成今日战报 (发给子女)
          </button>
        </div>
      )}

      {/* 任务区域 (首页) */}
      {activeTab === 'home' && (
        <div className="px-6 animate-in slide-in-from-left">
          <h2 className="font-bold text-xl text-slate-800 mb-4">生活干预清单</h2>
          <div className="space-y-3">
            {tasks.map(task => (
              <div 
                key={task.id} 
                onClick={() => setTasks(tasks.map(t => t.id === task.id ? {...t, completed: !t.completed} : t))}
                className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${task.completed ? 'bg-slate-100 border-transparent opacity-60' : 'bg-white border-slate-200 shadow-sm'}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-xl ${task.completed ? 'bg-slate-200' : 'bg-blue-50 text-blue-600'}`}>
                    {task.icon}
                  </div>
                  <div>
                    <h4 className={`font-bold ${task.completed ? 'line-through text-slate-500' : 'text-slate-800'}`}>{task.title}</h4>
                    <p className="text-xs text-slate-500">{task.desc}</p>
                  </div>
                </div>
                {task.completed && <CheckCircle2 className="text-emerald-500" />}
              </div>
            ))}
          </div>

          <div className="mt-8 bg-white p-6 rounded-3xl border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-4">脑力波动 (最近5次)</h3>
            <div className="flex items-end justify-between h-32 gap-2">
              {history.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-blue-100 rounded-t-lg relative group transition-all hover:bg-blue-300" style={{height: `${h}%`}}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">{h}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 底部导航 */}
      <div className="fixed bottom-0 w-full max-w-md bg-white border-t border-slate-100 p-4 pb-6 flex justify-around text-xs font-bold text-slate-400">
        <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-blue-600' : ''}`}>
          <Calendar size={24} strokeWidth={activeTab === 'home' ? 3 : 2}/>
          首页
        </button>
        <button onClick={() => setActiveTab('games')} className={`flex flex-col items-center gap-1 ${activeTab === 'games' ? 'text-blue-600' : ''}`}>
          <Brain size={24} strokeWidth={activeTab === 'games' ? 3 : 2}/>
          训练
        </button>
        <button className="flex flex-col items-center gap-1">
          <User size={24} />
          我的
        </button>
      </div>

      {/* 游戏弹窗 */}
      {activeGame === 'math' && <MathGame onClose={() => setActiveGame(null)} onFinish={(s) => handleGameFinish('math', s)} />}
      {activeGame === 'memory' && <MemoryGame onClose={() => setActiveGame(null)} onFinish={(s) => handleGameFinish('memory', s)} />}
    </div>
  );
};

export default App;
