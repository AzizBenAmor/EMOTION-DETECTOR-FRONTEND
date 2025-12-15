// import { useEffect, useState } from "react";
// import { getActiveSessions } from "./api/api";
// import SessionControls from "./components/SessionControls";
// import ActiveSessions from "./components/ActiveSessions";
// import EmotionStream from "./components/EmotionStream";

// export default function App() {
//   const [sessions, setSessions] = useState([]);
//   const [currentSession, setCurrentSession] = useState(null);

//   const loadSessions = async () => {
//     const res = await getActiveSessions();
//     setSessions(res.sessions || []);
//     setCurrentSession(res.current_session_id);
//   };

//   useEffect(() => {
//     loadSessions();
//   }, []);

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Emotion Analytics Dashboard</h2>

//       <SessionControls
//         currentSession={currentSession}
//         onRefresh={loadSessions}
//       />

//       <ActiveSessions
//         sessions={sessions}
//         current={currentSession}
//       />

//       <EmotionStream />
//     </div>
//   );
// }
import React, { useState } from 'react';
import { PieChart, Pie, BarChart, Bar, LineChart, Line, AreaChart, Area, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Users, Activity, Clock, Target, Award, AlertCircle, Calendar, Download } from 'lucide-react';

const EMOTION_COLORS = {
  Happy: '#10b981',
  Sad: '#3b82f6',
  Angry: '#ef4444',
  Fear: '#8b5cf6',
  Surprise: '#f59e0b',
  Disgust: '#84cc16',
  Neutral: '#6b7280'
};

// Fake Data Generation
const generateEmotionData = () => [
  { name: 'Happy', value: 3245, color: EMOTION_COLORS.Happy },
  { name: 'Neutral', value: 1820, color: EMOTION_COLORS.Neutral },
  { name: 'Surprise', value: 980, color: EMOTION_COLORS.Surprise },
  { name: 'Sad', value: 450, color: EMOTION_COLORS.Sad },
  { name: 'Angry', value: 320, color: EMOTION_COLORS.Angry },
  { name: 'Fear', value: 185, color: EMOTION_COLORS.Fear },
  { name: 'Disgust', value: 100, color: EMOTION_COLORS.Disgust }
];

const generateTimelineData = () => {
  const hours = ['00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'];
  return hours.map(hour => ({
    time: hour,
    Happy: Math.floor(Math.random() * 300 + 200),
    Sad: Math.floor(Math.random() * 100 + 20),
    Angry: Math.floor(Math.random() * 80 + 10),
    Neutral: Math.floor(Math.random() * 150 + 50),
    Surprise: Math.floor(Math.random() * 100 + 30)
  }));
};

const generateWeeklyData = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map(day => ({
    day,
    satisfaction: Math.floor(Math.random() * 15 + 70),
    sessions: Math.floor(Math.random() * 300 + 100),
    avgEmotions: Math.floor(Math.random() * 50 + 30)
  }));
};

const generateTopGames = () => [
  { name: 'Space Adventure', sessions: 1234, satisfaction: 87, avgTime: '24m', trend: '+12%' },
  { name: 'Puzzle Master', sessions: 987, satisfaction: 92, avgTime: '18m', trend: '+8%' },
  { name: 'Racing Elite', sessions: 856, satisfaction: 78, avgTime: '15m', trend: '-3%' },
  { name: 'Strategy Wars', sessions: 743, satisfaction: 85, avgTime: '32m', trend: '+15%' },
  { name: 'Action Hero', sessions: 621, satisfaction: 73, avgTime: '12m', trend: '-5%' }
];

const generateRecentSessions = () => [
  { id: 'S001', user: 'player_alpha', game: 'Space Adventure', satisfaction: 95, emotions: 145, duration: '28m', status: 'completed' },
  { id: 'S002', user: 'gamer_pro', game: 'Puzzle Master', satisfaction: 88, emotions: 98, duration: '22m', status: 'completed' },
  { id: 'S003', user: 'test_user_42', game: 'Racing Elite', satisfaction: 72, emotions: 67, duration: '14m', status: 'completed' },
  { id: 'S004', user: 'player_beta', game: 'Strategy Wars', satisfaction: 91, emotions: 203, duration: '35m', status: 'active' },
  { id: 'S005', user: 'casual_gamer', game: 'Action Hero', satisfaction: 68, emotions: 54, duration: '11m', status: 'completed' }
];

function App() {
  const [selectedPeriod, setSelectedPeriod] = useState('today');
  const [selectedMetric, setSelectedMetric] = useState('satisfaction');

  const emotionData = generateEmotionData();
  const timelineData = generateTimelineData();
  const weeklyData = generateWeeklyData();
  const topGames = generateTopGames();
  const recentSessions = generateRecentSessions();

  // Calculate statistics
  const totalEmotions = emotionData.reduce((sum, item) => sum + item.value, 0);
  const positiveEmotions = emotionData.filter(e => ['Happy', 'Surprise', 'Neutral'].includes(e.name))
    .reduce((sum, item) => sum + item.value, 0);
  const satisfactionRate = ((positiveEmotions / totalEmotions) * 100).toFixed(1);
  const totalSessions = 4256;
  const activeSessions = 127;
  const avgSessionTime = '21m 34s';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Emotion Analytics Dashboard
              </h1>
              <p className="text-gray-400">Real-time insights • Last updated: 2 minutes ago</p>
            </div>
            <div className="flex gap-2">
              <select 
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2 bg-gray-800 rounded-lg border border-gray-700 focus:border-purple-500 focus:outline-none"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
              <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-medium flex items-center gap-2 transition-all">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-green-500/20 to-green-600/10 backdrop-blur-sm rounded-xl p-6 border border-green-500/30">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <Award className="w-6 h-6 text-green-400" />
              </div>
              <span className="text-green-400 text-sm font-medium flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                +8.2%
              </span>
            </div>
            <div className="text-3xl font-bold mb-1">{satisfactionRate}%</div>
            <div className="text-gray-400 text-sm">User Satisfaction</div>
          </div>

          <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-sm rounded-xl p-6 border border-blue-500/30">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
              <span className="text-blue-400 text-sm font-medium flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                +12.4%
              </span>
            </div>
            <div className="text-3xl font-bold mb-1">{totalSessions.toLocaleString()}</div>
            <div className="text-gray-400 text-sm">Total Sessions</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Activity className="w-6 h-6 text-purple-400" />
              </div>
              <span className="text-purple-400 text-sm font-medium">{activeSessions} active</span>
            </div>
            <div className="text-3xl font-bold mb-1">{totalEmotions.toLocaleString()}</div>
            <div className="text-gray-400 text-sm">Emotions Detected</div>
          </div>

          <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 backdrop-blur-sm rounded-xl p-6 border border-orange-500/30">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 bg-orange-500/20 rounded-lg">
                <Clock className="w-6 h-6 text-orange-400" />
              </div>
              <span className="text-orange-400 text-sm font-medium flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                +3.1%
              </span>
            </div>
            <div className="text-3xl font-bold mb-1">{avgSessionTime}</div>
            <div className="text-gray-400 text-sm">Avg Session Time</div>
          </div>
        </div>

        {/* Main Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Emotion Distribution */}
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Emotion Distribution</h2>
              <div className="px-3 py-1 bg-purple-500/20 rounded-full text-sm text-purple-400">
                {totalEmotions.toLocaleString()} total
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={emotionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {emotionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Emotion Legend */}
            <div className="grid grid-cols-2 gap-2 mt-4">
              {emotionData.map((emotion) => (
                <div key={emotion.name} className="flex items-center gap-2 p-2 bg-gray-700/30 rounded-lg">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: emotion.color }}
                  ></div>
                  <span className="text-sm">{emotion.name}</span>
                  <span className="text-sm text-gray-400 ml-auto">{emotion.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Satisfaction Gauge */}
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">User Satisfaction</h2>
              <span className="text-green-400 text-sm flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                Excellent
              </span>
            </div>
            
            <div className="flex items-center justify-center py-8">
              <div className="relative">
                <svg className="transform -rotate-90" width="280" height="280">
                  <circle
                    cx="140"
                    cy="140"
                    r="120"
                    stroke="#374151"
                    strokeWidth="20"
                    fill="none"
                  />
                  <circle
                    cx="140"
                    cy="140"
                    r="120"
                    stroke="url(#gradient)"
                    strokeWidth="20"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 120}`}
                    strokeDashoffset={`${2 * Math.PI * 120 * (1 - satisfactionRate / 100)}`}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="50%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-5xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                    {satisfactionRate}%
                  </div>
                  <div className="text-gray-400 mt-2">Satisfied Users</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                <div className="text-2xl font-bold text-green-400">
                  {((positiveEmotions / totalEmotions) * 100).toFixed(0)}%
                </div>
                <div className="text-xs text-gray-400 mt-1">Positive</div>
              </div>
              <div className="text-center p-3 bg-gray-500/10 rounded-lg border border-gray-500/20">
                <div className="text-2xl font-bold text-gray-400">
                  {((emotionData.find(e => e.name === 'Neutral')?.value / totalEmotions) * 100).toFixed(0)}%
                </div>
                <div className="text-xs text-gray-400 mt-1">Neutral</div>
              </div>
              <div className="text-center p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                <div className="text-2xl font-bold text-red-400">
                  {(((totalEmotions - positiveEmotions) / totalEmotions) * 100).toFixed(0)}%
                </div>
                <div className="text-xs text-gray-400 mt-1">Negative</div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Chart */}
        <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Emotion Timeline - 24 Hours</h2>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-purple-500 rounded-lg text-sm">Stacked</button>
              <button className="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm">Line</button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={timelineData}>
              <defs>
                <linearGradient id="colorHappy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={EMOTION_COLORS.Happy} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={EMOTION_COLORS.Happy} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorSad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={EMOTION_COLORS.Sad} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={EMOTION_COLORS.Sad} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorSurprise" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={EMOTION_COLORS.Surprise} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={EMOTION_COLORS.Surprise} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#fff' }}
              />
              <Legend />
              <Area type="monotone" dataKey="Happy" stackId="1" stroke={EMOTION_COLORS.Happy} fillOpacity={1} fill="url(#colorHappy)" />
              <Area type="monotone" dataKey="Surprise" stackId="1" stroke={EMOTION_COLORS.Surprise} fillOpacity={1} fill="url(#colorSurprise)" />
              <Area type="monotone" dataKey="Neutral" stackId="1" stroke={EMOTION_COLORS.Neutral} fill={EMOTION_COLORS.Neutral} />
              <Area type="monotone" dataKey="Sad" stackId="1" stroke={EMOTION_COLORS.Sad} fillOpacity={1} fill="url(#colorSad)" />
              <Area type="monotone" dataKey="Angry" stackId="1" stroke={EMOTION_COLORS.Angry} fill={EMOTION_COLORS.Angry} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Bottom Section - Games and Sessions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Top Games */}
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Target className="w-5 h-5 text-purple-400" />
                Top Games by Satisfaction
              </h2>
            </div>
            <div className="space-y-3">
              {topGames.map((game, index) => (
                <div key={game.name} className="p-4 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-semibold">{game.name}</div>
                        <div className="text-xs text-gray-400">{game.sessions} sessions • {game.avgTime}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-2xl font-bold ${
                        game.satisfaction >= 85 ? 'text-green-400' :
                        game.satisfaction >= 75 ? 'text-yellow-400' : 'text-red-400'
                      }`}>
                        {game.satisfaction}%
                      </div>
                      <div className={`text-xs flex items-center gap-1 justify-end ${
                        game.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {game.trend.startsWith('+') ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {game.trend}
                      </div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-600 rounded-full h-2 mt-2">
                    <div 
                      className={`h-2 rounded-full ${
                        game.satisfaction >= 85 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                        game.satisfaction >= 75 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' : 
                        'bg-gradient-to-r from-red-500 to-rose-500'
                      }`}
                      style={{ width: `${game.satisfaction}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Sessions */}
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-400" />
                Recent Sessions
              </h2>
              <span className="text-sm text-gray-400">{activeSessions} active now</span>
            </div>
            <div className="space-y-3">
              {recentSessions.map((session) => (
                <div key={session.id} className="p-4 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="font-semibold flex items-center gap-2">
                        {session.user}
                        {session.status === 'active' && (
                          <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full flex items-center gap-1">
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                            Live
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-gray-400">{session.game}</div>
                    </div>
                    <div className="text-right">
                      <div className={`text-lg font-bold ${
                        session.satisfaction >= 85 ? 'text-green-400' :
                        session.satisfaction >= 70 ? 'text-yellow-400' : 'text-red-400'
                      }`}>
                        {session.satisfaction}%
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{session.emotions} emotions</span>
                    <span>{session.duration}</span>
                    <span className="font-mono text-gray-500">{session.id}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly Trend */}
        <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-orange-400" />
              Weekly Satisfaction Trend
            </h2>
            <div className="flex gap-2">
              {['satisfaction', 'sessions', 'avgEmotions'].map(metric => (
                <button
                  key={metric}
                  onClick={() => setSelectedMetric(metric)}
                  className={`px-3 py-1 rounded-lg text-sm transition-all ${
                    selectedMetric === metric 
                      ? 'bg-purple-500 text-white' 
                      : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                  }`}
                >
                  {metric === 'satisfaction' ? 'Satisfaction' : 
                   metric === 'sessions' ? 'Sessions' : 'Avg Emotions'}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="day" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#fff' }}
              />
              <Bar 
                dataKey={selectedMetric} 
                fill="url(#barGradient)" 
                radius={[8, 8, 0, 0]}
              />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Footer Stats */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-gray-800/30 rounded-lg p-4 text-center border border-gray-700/50">
            <div className="text-2xl font-bold text-purple-400">{(positiveEmotions / totalEmotions * 100).toFixed(0)}%</div>
            <div className="text-xs text-gray-400 mt-1">Positive Rate</div>
          </div>
          <div className="bg-gray-800/30 rounded-lg p-4 text-center border border-gray-700/50">
            <div className="text-2xl font-bold text-blue-400">3.2m</div>
            <div className="text-xs text-gray-400 mt-1">Total Play Time</div>
          </div>
          <div className="bg-gray-800/30 rounded-lg p-4 text-center border border-gray-700/50">
            <div className="text-2xl font-bold text-green-400">2,847</div>
            <div className="text-xs text-gray-400 mt-1">Active Users</div>
          </div>
          <div className="bg-gray-800/30 rounded-lg p-4 text-center border border-gray-700/50">
            <div className="text-2xl font-bold text-orange-400">98.3%</div>
            <div className="text-xs text-gray-400 mt-1">Uptime</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;