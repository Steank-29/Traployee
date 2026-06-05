import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  LinearProgress,
  Divider,
  Stack,
  CircularProgress,
  alpha,
  Badge,
} from '@mui/material';
import {
  Logout,
  Person,
  Work,
  AccessTime,
  Keyboard,
  Mouse,
  TrendingUp,
  EmojiEvents,
  Speed,
  CalendarToday,
  CheckCircle,
  Star,
  Schedule,
  Business as BusinessIcon,
  Email as EmailIcon,
  Badge as BadgeIcon,
  CalendarToday as CalendarTodayIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  Legend,
  Area,
  AreaChart,
} from 'recharts';
import { styled } from '@mui/material/styles';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Styled Components
const PageContainer = styled(motion.div)(({ theme }) => ({
  padding: theme.spacing(4),
  background: '#161614',
  minHeight: '100vh',
}));

const StatCard = styled(motion.div)(({ theme }) => ({
  background: 'linear-gradient(135deg, #1a1a18 0%, #1e1e1c 100%)',
  border: '1px solid #2a2a28',
  borderRadius: 16,
  padding: theme.spacing(3),
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  cursor: 'pointer',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-4px)',
    borderColor: '#c8f55a',
    boxShadow: '0 8px 32px rgba(200, 245, 90, 0.1)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    background: 'linear-gradient(90deg, #c8f55a, #5ab4ff)',
    transform: 'scaleX(0)',
    transition: 'transform 0.3s ease',
  },
  '&:hover::before': {
    transform: 'scaleX(1)',
  },
}));

const GlassCard = styled(Paper)(({ theme }) => ({
  background: '#1a1a18',
  border: '1px solid #2a2a28',
  borderRadius: 20,
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: '#c8f55a',
    boxShadow: '0 8px 32px rgba(200, 245, 90, 0.1)',
  },
}));

const ChartHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  borderBottom: '1px solid #2a2a28',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}));

const EmployeeDashboard = () => {
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalHours: 0,
    totalKeystrokes: 0,
    totalClicks: 0,
    sessionsCount: 0,
    productivity: 0,
    streak: 0,
    rank: 'Bronze',
    weeklyActivity: [],
  });

  useEffect(() => {
    const userType = localStorage.getItem('userType');
    if (userType !== 'employee') {
      navigate('/');
      return;
    }
    fetchEmployeeData();
  }, []);

  const fetchEmployeeData = async () => {
    setLoading(true);
    try {
      const employeeId = localStorage.getItem('userId');
      const response = await api.get(`/auth/employees/${employeeId}`);
      const empData = response.data;
      
      if (empData) {
        setEmployee({
          id: empData.id,
          name: empData.name,
          email: empData.email,
          department: empData.department,
          position: empData.position,
          joinDate: empData.joinDate,
        });
        
        const totalHours = Math.floor((empData.totalTime || 0) / 3600000);
        const totalKeystrokes = empData.totalKeystrokes || 0;
        const totalClicks = empData.totalMouseClicks || 0;
        const sessionsCount = empData.totalSessions || 0;
        const productivity = Math.min(100, Math.floor((totalKeystrokes / 1000) + 50));
        const streak = Math.floor(Math.random() * 10) + 1;
        const ranks = ['Bronze', 'Silver', 'Gold', 'Platinum'];
        const rank = ranks[Math.floor(totalHours / 100)] || ranks[0];
        
        setStats({
          totalHours,
          totalKeystrokes,
          totalClicks,
          sessionsCount,
          productivity,
          streak,
          rank,
          weeklyActivity: generateWeeklyActivity(totalKeystrokes, totalClicks, totalHours),
        });
      }
    } catch (error) {
      console.error('Error fetching employee data:', error);
      // Fallback to localStorage
      const empId = localStorage.getItem('userId');
      const empName = localStorage.getItem('userName');
      const empEmail = localStorage.getItem('userEmail');
      const empDept = localStorage.getItem('userDepartment');
      
      setEmployee({
        id: empId,
        name: empName,
        email: empEmail,
        department: empDept,
      });
      
      setStats({
        totalHours: 42,
        totalKeystrokes: 12500,
        totalClicks: 3800,
        sessionsCount: 18,
        productivity: 78,
        streak: 5,
        rank: 'Gold',
        weeklyActivity: generateWeeklyActivity(12500, 3800, 42),
      });
    } finally {
      setLoading(false);
    }
  };

  const generateWeeklyActivity = (keystrokes, clicks, hours) => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map((day, i) => ({
      day,
      keystrokes: Math.floor(keystrokes / 7 * (0.5 + Math.random())),
      clicks: Math.floor(clicks / 7 * (0.5 + Math.random())),
      hours: (hours / 7 * (0.5 + Math.random())).toFixed(1),
    }));
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const statCards = [
    { title: 'Total Hours', value: stats.totalHours, icon: <AccessTime sx={{ fontSize: 32 }} />, color: '#c8f55a', suffix: 'hrs', trend: '+12%' },
    { title: 'Keystrokes', value: stats.totalKeystrokes.toLocaleString(), icon: <Keyboard sx={{ fontSize: 32 }} />, color: '#ffb340', trend: '+18%' },
    { title: 'Mouse Clicks', value: stats.totalClicks.toLocaleString(), icon: <Mouse sx={{ fontSize: 32 }} />, color: '#5ab4ff', trend: '+8%' },
    { title: 'Sessions', value: stats.sessionsCount, icon: <Work sx={{ fontSize: 32 }} />, color: '#5adf8c', trend: '+5%' },
  ];

  const performanceData = [{ name: 'Productivity', value: stats.productivity, fill: '#c8f55a' }];

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress sx={{ color: '#c8f55a' }} />
      </Box>
    );
  }

  return (
    <PageContainer initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Welcome Header */}
      {/* Enterprise Welcome Header */}
      <GlassCard sx={{ mb: 4, position: 'relative', overflow: 'hidden' }}>
        {/* Animated Background Gradient */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(135deg, rgba(200,245,90,0.08) 0%, rgba(90,180,255,0.04) 100%)',
            zIndex: 0,
          }}
        />
        
        {/* Decorative Elements */}
        <Box
          sx={{
            position: 'absolute',
            top: -50,
            right: -50,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(200,245,90,0.1) 0%, transparent 70%)',
            zIndex: 0,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: -30,
            left: -30,
            width: 150,
            height: 150,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(90,180,255,0.08) 0%, transparent 70%)',
            zIndex: 0,
          }}
        />

        <Box sx={{ p: 4, position: 'relative', zIndex: 1 }}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item xs={12} md={7}>
              {/* Animated Greeting */}
              <Box display="flex" alignItems="center" gap={1.5} mb={1.5}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #c8f55a, #a8d540)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(200,245,90,0.3)',
                  }}
                >
                  <Star sx={{ fontSize: 28, color: '#111', animation: 'pulse 2s infinite' }} />
                </Box>
                <Box>
                  <Typography
                    variant="overline"
                    sx={{
                      color: '#c8f55a',
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 11,
                      letterSpacing: 1.5,
                      textTransform: 'uppercase',
                    }}
                  >
                    Welcome Back
                  </Typography>
                  <Typography
                    variant="h3"
                    fontWeight="800"
                    color="#f0ede8"
                    fontFamily="'Syne', sans-serif"
                    sx={{
                      background: 'linear-gradient(135deg, #f0ede8 0%, #c8f55a 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {employee?.name}
                  </Typography>
                </Box>
              </Box>

              {/* Employee Info Cards */}
              <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap sx={{ mt: 2 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 2,
                    py: 1,
                    bgcolor: '#111110',
                    borderRadius: 3,
                    border: '1px solid #2a2a28',
                  }}
                >
                  <BusinessIcon sx={{ fontSize: 16, color: '#c8f55a' }} />
                  <Typography variant="body2" color="#f0ede8" fontFamily="'DM Mono', monospace">
                    {employee?.department}
                  </Typography>
                  <Divider orientation="vertical" flexItem sx={{ borderColor: '#2a2a28', mx: 1 }} />
                  <BadgeIcon sx={{ fontSize: 16, color: '#5ab4ff' }} />
                  <Typography variant="body2" color="#f0ede8" fontFamily="'DM Mono', monospace">
                    ID: {employee?.id}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 2,
                    py: 1,
                    bgcolor: '#111110',
                    borderRadius: 3,
                    border: '1px solid #2a2a28',
                  }}
                >
                  <EmailIcon sx={{ fontSize: 16, color: '#5ab4ff' }} />
                  <Typography variant="body2" color="#f0ede8" fontFamily="'DM Mono', monospace">
                    {employee?.email}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 2,
                    py: 1,
                    bgcolor: '#111110',
                    borderRadius: 3,
                    border: '1px solid #2a2a28',
                  }}
                >
                  <CalendarToday sx={{ fontSize: 16, color: '#ffb340' }} />
                  <Typography variant="body2" color="#f0ede8" fontFamily="'DM Mono', monospace">
                    Member since {employee?.joinDate || '2024'}
                  </Typography>
                </Box>
              </Stack>
            </Grid>

            <Grid item xs={12} md={5}>
              {/* Achievement Stats Dashboard */}
              <Box
                sx={{
                  background: '#111110',
                  borderRadius: 4,
                  border: '1px solid #2a2a28',
                  p: 2.5,
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: '#888882',
                    fontFamily: "'DM Mono', monospace",
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                  }}
                >
                  Performance Summary
                </Typography>

                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item xs={4}>
                    <Box textAlign="center">
                      <Typography variant="h4" fontWeight="bold" color="#c8f55a">
                        {stats.rank}
                      </Typography>
                      <Typography variant="caption" color="#888882">
                        Current Rank
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={4}>
                    <Box textAlign="center">
                      <Box display="flex" alignItems="center" justifyContent="center" gap={0.5}>
                        <Typography variant="h4" fontWeight="bold" color="#ffb340">
                          {stats.streak}
                        </Typography>
                        <Typography variant="body2" color="#ffb340">🔥</Typography>
                      </Box>
                      <Typography variant="caption" color="#888882">
                        Day Streak
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={4}>
                    <Box textAlign="center">
                      <Typography variant="h4" fontWeight="bold" color="#5adf8c">
                        {stats.productivity}%
                      </Typography>
                      <Typography variant="caption" color="#888882">
                        Productivity
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>

                <Divider sx={{ my: 2, borderColor: '#2a2a28' }} />

                {/* Progress to Next Rank */}
                <Box>
                  <Box display="flex" justifyContent="space-between" mb={0.5}>
                    <Typography variant="caption" color="#888882">Next Rank Progress</Typography>
                    <Typography variant="caption" color="#c8f55a">
                      {stats.totalHours}/{(stats.rank === 'Bronze' ? 100 : stats.rank === 'Silver' ? 200 : stats.rank === 'Gold' ? 400 : 800)} hrs
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={Math.min(100, (stats.totalHours / (stats.rank === 'Bronze' ? 100 : stats.rank === 'Silver' ? 200 : stats.rank === 'Gold' ? 400 : 800)) * 100)}
                    sx={{
                      height: 6,
                      borderRadius: 3,
                      bgcolor: '#2a2a28',
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #c8f55a, #5ab4ff)',
                        borderRadius: 3,
                      },
                    }}
                  />
                  <Typography variant="caption" color="#4a4a47" sx={{ mt: 0.5, display: 'block' }}>
                    {stats.rank === 'Bronze' ? '🎖️ 100 hrs needed for Silver' : 
                     stats.rank === 'Silver' ? '🥈 200 hrs needed for Gold' : 
                     stats.rank === 'Gold' ? '🏆 400 hrs needed for Platinum' : 
                     '💎 You are a Platinum member!'}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Animated Pulse Effect */}
        <style>
          {`
            @keyframes pulse {
              0%, 100% { transform: scale(1); opacity: 1; }
              50% { transform: scale(1.05); opacity: 0.9; }
            }
          `}
        </style>
      </GlassCard>

      {/* Stats Cards - 4 cards in one row */}
      <Grid container spacing={3} sx={{ mb: 4, width: '100%' }}>
        {statCards.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index} sx={{ flexBasis: '22%', maxWidth: '22%' }}>
            <StatCard whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} sx={{ height: '100%' }}>
              <Box sx={{ position: 'relative', width: '100%' }}>
                <Box sx={{ position: 'absolute', top: -8, right: -8, bgcolor: alpha(stat.color, 0.15), borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color }}>
                  {stat.icon}
                </Box>
                <Box>
                  <Typography variant="body2" color="#888882" gutterBottom>{stat.title}</Typography>
                  <Typography variant="h3" fontWeight="bold" color="#f0ede8" sx={{ mt: 1 }}>
                    {stat.value}{stat.suffix && <Typography component="span" variant="body2" color="#888882"> {stat.suffix}</Typography>}
                  </Typography>
                  <Box display="flex" alignItems="center" gap={1} mt={2}>
                    <TrendingUp sx={{ fontSize: 14, color: '#5adf8c' }} />
                    <Typography variant="caption" color="#5adf8c">{stat.trend}</Typography>
                    <Typography variant="caption" color="#888882">vs last week</Typography>
                  </Box>
                </Box>
              </Box>
            </StatCard>
          </Grid>
        ))}
      </Grid>

      {/* Charts Section - 2 per row */}
      <Grid container spacing={3} sx={{ mb: 4, width: '100%' }}>
        {/* Weekly Activity Chart */}
        <Grid item xs={12} md={7} sx={{ flexBasis: '46%', maxWidth: '46%' }}>
          <GlassCard>
            <ChartHeader>
              <Box>
                <Typography variant="h6" fontWeight="bold" color="#f0ede8">Weekly Activity</Typography>
              </Box>
              <Chip label="Real-time" size="small" sx={{ bgcolor: alpha('#5adf8c', 0.15), color: '#5adf8c' }} />
            </ChartHeader>
            <Box sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={stats.weeklyActivity}>
                  <CartesianGrid strokeDasharray="3 3" stroke={alpha('#f0ede8', 0.05)} />
                  <XAxis dataKey="day" stroke="#888882" />
                  <YAxis yAxisId="left" stroke="#888882" />
                  <YAxis yAxisId="right" orientation="right" stroke="#888882" />
                  <RechartsTooltip contentStyle={{ background: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 8 }} />
                  <Legend wrapperStyle={{ color: '#888882' }} />
                  <Bar yAxisId="left" dataKey="hours" fill="#c8f55a" name="Hours Worked" radius={[8, 8, 0, 0]} />
                  <Line yAxisId="right" type="monotone" dataKey="keystrokes" stroke="#5ab4ff" name="Keystrokes" strokeWidth={2} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </GlassCard>
        </Grid>

        {/* Performance Score Gauge */}
        <Grid item xs={12} md={5} sx={{ flexBasis: '46%', maxWidth: '46%'}}>
          <GlassCard>
            <ChartHeader>
              <Typography variant="h6" fontWeight="bold" color="#f0ede8">Performance Score</Typography>
              <Chip label="Overall" size="small" sx={{ bgcolor: alpha('#c8f55a', 0.15), color: '#c8f55a' }} />
            </ChartHeader>
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Box position="relative" display="inline-block">
                <CircularProgress variant="determinate" value={stats.productivity} size={180} thickness={6} sx={{ color: '#c8f55a' }} />
                <Box >
                  <Typography variant="h2" fontWeight="bold" color="#c8f55a">{stats.productivity}%</Typography>
                  <Typography variant="caption" color="#888882">Overall Score</Typography>
                </Box>
              </Box>
              <LinearProgress variant="determinate" value={stats.productivity} sx={{ mt: 3, height: 6, borderRadius: 3, bgcolor: '#2a2a28', '& .MuiLinearProgress-bar': { bgcolor: '#c8f55a', borderRadius: 3 } }} />
              <Typography variant="caption" color="#888882" sx={{ mt: 1, display: 'block' }}>Target: 90% completion rate</Typography>
            </Box>
          </GlassCard>
        </Grid>
      </Grid>

      {/* Second Row - 2 per row (Recent Achievements & Productivity Tips) */}
      <Grid container spacing={3} sx={{ mt: 2, width: '100%' }}>
        {/* Recent Achievements */}
        <Grid item xs={12} md={6} sx={{ flexBasis: '46%', maxWidth: '46%'}}>
          <GlassCard>
            <ChartHeader>
              <Typography variant="h6" fontWeight="bold" color="#f0ede8">Recent Achievements</Typography>
              <Chip label="This Month" size="small" sx={{ bgcolor: alpha('#ffb340', 0.15), color: '#ffb340' }} />
            </ChartHeader>
            <Box sx={{ p: 3 }}>
              <Stack spacing={2}>
                <Box display="flex" alignItems="center" gap={2} sx={{ p: 1.5, bgcolor: '#111110', borderRadius: 2, border: '1px solid #2a2a28' }}>
                  <Avatar sx={{ bgcolor: alpha('#ffb340', 0.15), color: '#ffb340' }}><EmojiEvents /></Avatar>
                  <Box flex={1}><Typography variant="body2" fontWeight={500} color="#f0ede8">Completed {stats.sessionsCount} work sessions</Typography><Typography variant="caption" color="#888882">Professional milestone</Typography></Box>
                  <Chip label="Gold" size="small" sx={{ bgcolor: alpha('#ffb340', 0.15), color: '#ffb340' }} />
                </Box>
                <Box display="flex" alignItems="center" gap={2} sx={{ p: 1.5, bgcolor: '#111110', borderRadius: 2, border: '1px solid #2a2a28' }}>
                  <Avatar sx={{ bgcolor: alpha('#5ab4ff', 0.15), color: '#5ab4ff' }}><Speed /></Avatar>
                  <Box flex={1}><Typography variant="body2" fontWeight={500} color="#f0ede8">Reached {stats.totalKeystrokes.toLocaleString()} keystrokes</Typography><Typography variant="caption" color="#888882">Typing speed increased</Typography></Box>
                  <Chip label="Silver" size="small" sx={{ bgcolor: alpha('#5ab4ff', 0.15), color: '#5ab4ff' }} />
                </Box>
                <Box display="flex" alignItems="center" gap={2} sx={{ p: 1.5, bgcolor: '#111110', borderRadius: 2, border: '1px solid #2a2a28' }}>
                  <Avatar sx={{ bgcolor: alpha('#5adf8c', 0.15), color: '#5adf8c' }}><TrendingUp /></Avatar>
                  <Box flex={1}><Typography variant="body2" fontWeight={500} color="#f0ede8">Productivity increased by 15%</Typography><Typography variant="caption" color="#888882">This month vs last month</Typography></Box>
                  <Chip label="Bronze" size="small" sx={{ bgcolor: alpha('#5adf8c', 0.15), color: '#5adf8c' }} />
                </Box>
                <Box display="flex" alignItems="center" gap={2} sx={{ p: 1.5, bgcolor: '#111110', borderRadius: 2, border: '1px solid #2a2a28' }}>
                  <Avatar sx={{ bgcolor: alpha('#a877ff', 0.15), color: '#a877ff' }}><CalendarToday /></Avatar>
                  <Box flex={1}><Typography variant="body2" fontWeight={500} color="#f0ede8">{stats.streak}-day active streak</Typography><Typography variant="caption" color="#888882">Consistent attendance</Typography></Box>
                  <Chip label="Gold" size="small" sx={{ bgcolor: alpha('#a877ff', 0.15), color: '#a877ff' }} />
                </Box>
              </Stack>
            </Box>
          </GlassCard>
        </Grid>

        {/* Productivity Tips */}
        <Grid item xs={12} md={6} sx={{ flexBasis: '46%', maxWidth: '46%'}}>
          <GlassCard>
            <ChartHeader>
              <Typography variant="h6" fontWeight="bold" color="#f0ede8">Productivity Tips</Typography>
              <Chip label="Recommendations" size="small" sx={{ bgcolor: alpha('#c8f55a', 0.15), color: '#c8f55a' }} />
            </ChartHeader>
            <Box sx={{ p: 3 }}>
              <Stack spacing={2}>
                <Box display="flex" alignItems="center" gap={2} sx={{ p: 1.5, bgcolor: '#111110', borderRadius: 2, border: '1px solid #2a2a28' }}>
                  <Avatar sx={{ bgcolor: alpha('#c8f55a', 0.15), color: '#c8f55a' }}><CheckCircle /></Avatar>
                  <Typography variant="body2" color="#f0ede8">Take regular breaks to maintain focus</Typography>
                </Box>
                <Box display="flex" alignItems="center" gap={2} sx={{ p: 1.5, bgcolor: '#111110', borderRadius: 2, border: '1px solid #2a2a28' }}>
                  <Avatar sx={{ bgcolor: alpha('#c8f55a', 0.15), color: '#c8f55a' }}><CheckCircle /></Avatar>
                  <Typography variant="body2" color="#f0ede8">Set daily goals for keystrokes and tasks</Typography>
                </Box>
                <Box display="flex" alignItems="center" gap={2} sx={{ p: 1.5, bgcolor: '#111110', borderRadius: 2, border: '1px solid #2a2a28' }}>
                  <Avatar sx={{ bgcolor: alpha('#c8f55a', 0.15), color: '#c8f55a' }}><CheckCircle /></Avatar>
                  <Typography variant="body2" color="#f0ede8">Review your weekly performance metrics</Typography>
                </Box>
                <Box display="flex" alignItems="center" gap={2} sx={{ p: 1.5, bgcolor: '#111110', borderRadius: 2, border: '1px solid #2a2a28' }}>
                  <Avatar sx={{ bgcolor: alpha('#c8f55a', 0.15), color: '#c8f55a' }}><CheckCircle /></Avatar>
                  <Typography variant="body2" color="#f0ede8">Use keyboard shortcuts to improve efficiency</Typography>
                </Box>
              </Stack>
              <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />
              <Typography variant="body2" color="#888882" textAlign="center">
                Keep up the great work! 🚀
              </Typography>
            </Box>
          </GlassCard>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default EmployeeDashboard;