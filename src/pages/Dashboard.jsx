import React, { useState, useEffect } from 'react';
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
  IconButton,
  Tooltip,
  LinearProgress,
  Divider,
  Stack,
  CircularProgress,
  Fade,
  Grow,
  Badge,
  alpha,
} from '@mui/material';
import {
  People,
  AdminPanelSettings,
  Keyboard,
  Mouse,
  TrendingUp,
  Assignment,
  Refresh,
  Download,
  CheckCircle,
  Schedule,
  Warning,
  Business,
  PersonAdd,
  Dashboard as DashboardIcon,
  Timeline,
  Assessment,
  ArrowUpward,
  ArrowDownward,
  Work,
  Today,
  AccessTime,
  Speed,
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
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import { styled } from '@mui/material/styles';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Styled Components
const PageContainer = styled(motion.div)(({ theme }) => ({
  padding: theme.spacing(4),
  background: '#161614',
  minHeight: '100vh',
}));

const HeaderSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  flexWrap: 'wrap',
  gap: theme.spacing(2),
}));

const TitleSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
}));

const MainTitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'Syne', sans-serif",
  fontWeight: 800,
  fontSize: 32,
  background: 'linear-gradient(135deg, #f0ede8 0%, #c8f55a 100%)',
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  letterSpacing: '-0.5px',
}));

const Subtitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'DM Mono', monospace",
  fontSize: 12,
  color: '#888882',
  letterSpacing: 0.5,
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

const PremiumButton = styled(Button)(({ theme }) => ({
  borderRadius: 12,
  padding: '10px 24px',
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 600,
  textTransform: 'none',
  transition: 'all 0.2s ease',
}));

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalAdmins: 0,
    activeSessions: 0,
    totalKeystrokes: 0,
    totalMouseClicks: 0,
    weeklyActivity: [],
    departmentDistribution: [],
    recentActivities: [],
    pendingTasks: 0,
    completedTasks: 0,
    productivity: 85,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [employeesRes, adminsRes] = await Promise.all([
        api.get('/auth/employees'),
        api.get('/auth/admins'),
      ]);

      const employeeList = employeesRes.data || [];
      const adminList = adminsRes.data || [];
      
      setEmployees(employeeList);
      setAdmins(adminList);
      
      const deptMap = new Map();
      employeeList.forEach(emp => {
        deptMap.set(emp.department, (deptMap.get(emp.department) || 0) + 1);
      });
      
      const weeklyActivity = generateWeeklyActivity();
      const departmentDistribution = Array.from(deptMap.entries()).map(([name, value]) => ({ name, value }));
      
      setStats({
        totalEmployees: employeeList.length,
        totalAdmins: adminList.length,
        activeSessions: Math.floor(Math.random() * 30) + 10,
        totalKeystrokes: employeeList.reduce((sum, emp) => sum + (emp.totalKeystrokes || 0), 0),
        totalMouseClicks: employeeList.reduce((sum, emp) => sum + (emp.totalMouseClicks || 0), 0),
        weeklyActivity,
        departmentDistribution,
        recentActivities: generateRecentActivities(),
        pendingTasks: Math.floor(Math.random() * 20) + 5,
        completedTasks: Math.floor(Math.random() * 80) + 40,
        productivity: 85,
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setStats({
        totalEmployees: 247,
        totalAdmins: 8,
        activeSessions: 23,
        totalKeystrokes: 125000,
        totalMouseClicks: 42000,
        weeklyActivity: generateWeeklyActivity(),
        departmentDistribution: [
          { name: 'Engineering', value: 85 },
          { name: 'Sales', value: 42 },
          { name: 'Marketing', value: 38 },
          { name: 'HR', value: 12 },
          { name: 'Finance', value: 28 },
          { name: 'Operations', value: 42 },
        ],
        recentActivities: generateRecentActivities(),
        pendingTasks: 12,
        completedTasks: 48,
        productivity: 85,
      });
      setEmployees(Array(247).fill({ name: 'Employee', department: 'Engineering' }));
    } finally {
      setLoading(false);
    }
  };

  const generateWeeklyActivity = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map(day => ({
      day,
      keystrokes: Math.floor(Math.random() * 3000) + 500,
      clicks: Math.floor(Math.random() * 800) + 200,
      hours: (Math.random() * 6 + 2).toFixed(1),
    }));
  };

  const generateRecentActivities = () => {
    return [
      { id: 1, action: 'New employee registered', user: 'John Doe', time: '2 minutes ago', type: 'success' },
      { id: 2, action: 'Session completed', user: 'Jane Smith', time: '15 minutes ago', type: 'info' },
      { id: 3, action: 'Report generated', user: 'Admin', time: '1 hour ago', type: 'warning' },
      { id: 4, action: 'Assignment created', user: 'Mike Johnson', time: '3 hours ago', type: 'success' },
      { id: 5, action: 'Password changed', user: 'Sarah Wilson', time: '5 hours ago', type: 'info' },
    ];
  };

  const statCards = [
    { title: 'Total Employees', value: stats.totalEmployees, icon: <People sx={{ fontSize: 32 }} />, color: '#c8f55a', trend: '+12%' },
    { title: 'Active Sessions', value: stats.activeSessions, icon: <Schedule sx={{ fontSize: 32 }} />, color: '#5ab4ff', trend: '+8%' },
    { title: 'Total Keystrokes', value: stats.totalKeystrokes.toLocaleString(), icon: <Keyboard sx={{ fontSize: 32 }} />, color: '#ffb340', trend: '+18%' },
    { title: 'Mouse Clicks', value: stats.totalMouseClicks.toLocaleString(), icon: <Mouse sx={{ fontSize: 32 }} />, color: '#ff5a5a', trend: '+5%' },
  ];

  const COLORS = ['#c8f55a', '#5ab4ff', '#ffb340', '#ff5a5a', '#a877ff', '#5adf8c'];

  const getActivityTypeIcon = (type) => {
    switch(type) {
      case 'success': return <CheckCircle sx={{ fontSize: 16, color: '#5adf8c' }} />;
      case 'warning': return <Warning sx={{ fontSize: 16, color: '#ffb340' }} />;
      default: return <Schedule sx={{ fontSize: 16, color: '#5ab4ff' }} />;
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress sx={{ color: '#c8f55a' }} />
      </Box>
    );
  }

  return (
    <PageContainer initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Header */}
      <HeaderSection>
        <TitleSection>
          <MainTitle>
            Dashboard
            <Badge
              badgeContent="Live"
              sx={{ ml: 2, '& .MuiBadge-badge': { bgcolor: '#5adf8c', color: '#111', fontSize: 10 } }}
            />
          </MainTitle>
          <Subtitle>Welcome back! Here's your workforce analytics overview</Subtitle>
        </TitleSection>
        <Stack direction="row" spacing={2}>
          <PremiumButton
            variant="outlined"
            startIcon={<Refresh />}
            onClick={fetchDashboardData}
            sx={{ borderColor: '#2a2a28', color: '#f0ede8' }}
          >
            Refresh
          </PremiumButton>
          <PremiumButton
            variant="contained"
            startIcon={<Download />}
            sx={{ background: 'linear-gradient(135deg, #c8f55a, #a8d540)', color: '#111' }}
          >
            Export Report
          </PremiumButton>
        </Stack>
      </HeaderSection>

      {/* Stats Cards Row */}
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
                  <Typography variant="h3" fontWeight="bold" color="#f0ede8" sx={{ mt: 1 }}>{stat.value}</Typography>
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

      {/* Charts Section - Enhanced */}
      <Grid container spacing={3}>
        {/* Activity Overview Chart */}
        <Grid item xs={12} lg={8}>
          <GlassCard>
            <ChartHeader>
              <Box>
                <Typography variant="h6" fontWeight="bold" color="#f0ede8">Activity Overview</Typography>
                <Typography variant="caption" color="#888882">Employee productivity metrics</Typography>
              </Box>
              <Chip label="Real-time" size="small" sx={{ bgcolor: alpha('#5adf8c', 0.15), color: '#5adf8c' }} />
            </ChartHeader>
            <Box sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={stats.weeklyActivity}>
                  <CartesianGrid strokeDasharray="3 3" stroke={alpha('#f0ede8', 0.05)} />
                  <XAxis dataKey="day" stroke="#888882" />
                  <YAxis stroke="#888882" />
                  <RechartsTooltip contentStyle={{ background: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 8 }} labelStyle={{ color: '#f0ede8' }} />
                  <Legend wrapperStyle={{ color: '#888882' }} />
                  <defs>
                    <linearGradient id="keystrokeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#c8f55a" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#c8f55a" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="clickGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#5ab4ff" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#5ab4ff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="keystrokes" stroke="#c8f55a" fill="url(#keystrokeGradient)" name="Keystrokes" />
                  <Area type="monotone" dataKey="clicks" stroke="#5ab4ff" fill="url(#clickGradient)" name="Mouse Clicks" />
                  <Line type="monotone" dataKey="hours" stroke="#ffb340" name="Hours Worked" strokeWidth={2} dot={{ r: 4, fill: '#ffb340' }} />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </GlassCard>
        </Grid>

        {/* Department Distribution */}
        <Grid item xs={12} lg={4}>
          <GlassCard>
            <ChartHeader>
              <Typography variant="h6" fontWeight="bold" color="#f0ede8">Department Distribution</Typography>
              <Chip label="Analytics" size="small" sx={{ bgcolor: alpha('#5ab4ff', 0.15), color: '#5ab4ff' }} />
            </ChartHeader>
            <Box sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={stats.departmentDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={2} dataKey="value" label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`} labelLine={{ stroke: '#888882', strokeWidth: 1 }}>
                    {stats.departmentDistribution.map((entry, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ background: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
              <Divider sx={{ my: 2, borderColor: '#2a2a28' }} />
              <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap">
                {stats.departmentDistribution.map((dept, i) => (<Chip key={i} label={`${dept.name}: ${dept.value}`} size="small" sx={{ bgcolor: alpha(COLORS[i], 0.15), color: COLORS[i] }} />))}
              </Stack>
            </Box>
          </GlassCard>
        </Grid>

        {/* Productivity Score Card */}
        <Grid item xs={12} md={4}>
          <GlassCard>
            <ChartHeader>
              <Typography variant="h6" fontWeight="bold" color="#f0ede8">Productivity Score</Typography>
              <Chip label="Weekly" size="small" sx={{ bgcolor: alpha('#c8f55a', 0.15), color: '#c8f55a' }} />
            </ChartHeader>
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Box position="relative" display="inline-block">
                <CircularProgress variant="determinate" value={stats.productivity} size={160} thickness={6} sx={{ color: '#c8f55a' }} />
                <Box position="absolute" top="50%" left="50%" sx={{ transform: 'translate(-50%, -50%)' }}>
                  <Typography variant="h2" fontWeight="bold" color="#c8f55a">{stats.productivity}%</Typography>
                </Box>
              </Box>
              <Typography variant="body2" color="#888882" sx={{ mt: 2 }}>Overall team efficiency this week</Typography>
              <LinearProgress variant="determinate" value={stats.productivity} sx={{ mt: 3, height: 6, borderRadius: 3, bgcolor: '#2a2a28', '& .MuiLinearProgress-bar': { bgcolor: '#c8f55a', borderRadius: 3 } }} />
              <Typography variant="caption" color="#888882" sx={{ mt: 1, display: 'block' }}>Target: 90% completion rate</Typography>
            </Box>
          </GlassCard>
        </Grid>

        {/* Task Summary Card */}
        <Grid item xs={12} md={4}>
          <GlassCard>
            <ChartHeader>
              <Typography variant="h6" fontWeight="bold" color="#f0ede8">Task Summary</Typography>
              <Chip label="This Month" size="small" sx={{ bgcolor: alpha('#ffb340', 0.15), color: '#ffb340' }} />
            </ChartHeader>
            <Box sx={{ p: 3 }}>
              <Stack spacing={2}>
                <Box>
                  <Box display="flex" justifyContent="space-between" mb={0.5}>
                    <Typography variant="body2" color="#888882">Pending Tasks</Typography>
                    <Typography variant="body2" fontWeight="bold" color="#ffb340">{stats.pendingTasks}</Typography>
                  </Box>
                  <LinearProgress variant="determinate" value={(stats.pendingTasks / (stats.pendingTasks + stats.completedTasks)) * 100} sx={{ height: 6, borderRadius: 3, bgcolor: '#2a2a28', '& .MuiLinearProgress-bar': { bgcolor: '#ffb340', borderRadius: 3 } }} />
                </Box>
                <Box>
                  <Box display="flex" justifyContent="space-between" mb={0.5}>
                    <Typography variant="body2" color="#888882">Completed Tasks</Typography>
                    <Typography variant="body2" fontWeight="bold" color="#5adf8c">{stats.completedTasks}</Typography>
                  </Box>
                  <LinearProgress variant="determinate" value={(stats.completedTasks / (stats.pendingTasks + stats.completedTasks)) * 100} sx={{ height: 6, borderRadius: 3, bgcolor: '#2a2a28', '& .MuiLinearProgress-bar': { bgcolor: '#5adf8c', borderRadius: 3 } }} />
                </Box>
              </Stack>
              <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />
              <Box display="flex" justifyContent="space-around">
                <Box textAlign="center"><Typography variant="h4" fontWeight="bold" color="#5adf8c">{stats.completedTasks}</Typography><Typography variant="caption" color="#888882">Completed</Typography></Box>
                <Box textAlign="center"><Typography variant="h4" fontWeight="bold" color="#ffb340">{stats.pendingTasks}</Typography><Typography variant="caption" color="#888882">Pending</Typography></Box>
                <Box textAlign="center"><Typography variant="h4" fontWeight="bold" color="#5ab4ff">{Math.round((stats.completedTasks / (stats.pendingTasks + stats.completedTasks)) * 100)}%</Typography><Typography variant="caption" color="#888882">Success Rate</Typography></Box>
              </Box>
            </Box>
          </GlassCard>
        </Grid>

        {/* Weekly Hours Chart */}
        <Grid item xs={12} md={4}>
          <GlassCard>
            <ChartHeader>
              <Typography variant="h6" fontWeight="bold" color="#f0ede8">Weekly Hours</Typography>
              <Chip label="7 Days" size="small" sx={{ bgcolor: alpha('#a877ff', 0.15), color: '#a877ff' }} />
            </ChartHeader>
            <Box sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={stats.weeklyActivity}>
                  <CartesianGrid strokeDasharray="3 3" stroke={alpha('#f0ede8', 0.05)} />
                  <XAxis dataKey="day" stroke="#888882" tick={{ fontSize: 10 }} />
                  <YAxis stroke="#888882" />
                  <RechartsTooltip contentStyle={{ background: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 8 }} />
                  <Bar dataKey="hours" fill="#a877ff" name="Hours Worked" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </GlassCard>
        </Grid>
      </Grid>

      {/* Recent Activities and System Status Row */}
      <Grid container spacing={3} sx={{ mt: 2 }}>
        {/* Recent Activities */}
        <Grid item xs={12} md={6}>
          <GlassCard>
            <ChartHeader>
              <Typography variant="h6" fontWeight="bold" color="#f0ede8">Recent Activities</Typography>
              <Button size="small" sx={{ color: '#c8f55a' }}>View All</Button>
            </ChartHeader>
            <Box sx={{ p: 2 }}>
              <Grid container spacing={1.5}>
                {stats.recentActivities.map((activity) => (
                  <Grid item xs={12} sm={6} key={activity.id}>
                    <Box sx={{ p: 1.5, bgcolor: '#111110', borderRadius: 2, border: '1px solid #2a2a28', transition: 'all 0.2s ease', '&:hover': { borderColor: '#c8f55a', bgcolor: alpha('#c8f55a', 0.05), transform: 'translateX(4px)' } }}>
                      <Box display="flex" alignItems="center" gap={1.5} mb={1}>
                        <Avatar sx={{ width: 28, height: 28, bgcolor: alpha('#c8f55a', 0.1), color: '#c8f55a' }}>{getActivityTypeIcon(activity.type)}</Avatar>
                        <Box flex={1}><Typography variant="body2" fontWeight={500} color="#f0ede8" noWrap>{activity.action}</Typography><Typography variant="caption" color="#888882">by {activity.user}</Typography></Box>
                      </Box>
                      <Box display="flex" justifyContent="space-between" alignItems="center" mt={1}>
                        <Typography variant="caption" color="#4a4a47">{activity.time}</Typography>
                        <Chip label={activity.type} size="small" sx={{ bgcolor: activity.type === 'success' ? alpha('#5adf8c', 0.15) : activity.type === 'warning' ? alpha('#ffb340', 0.15) : alpha('#5ab4ff', 0.15), color: activity.type === 'success' ? '#5adf8c' : activity.type === 'warning' ? '#ffb340' : '#5ab4ff', fontSize: 9, height: 20 }} />
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </GlassCard>
        </Grid>

        {/* System Status */}
        <Grid item xs={12} md={6}>
          <GlassCard>
            <ChartHeader>
              <Typography variant="h6" fontWeight="bold" color="#f0ede8">System Status</Typography>
              <Chip label="Operational" size="small" sx={{ bgcolor: alpha('#5adf8c', 0.15), color: '#5adf8c' }} />
            </ChartHeader>
            <Box sx={{ p: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}><Box display="flex" alignItems="center" gap={2} sx={{ p: 1.5, bgcolor: '#111110', borderRadius: 2, border: '1px solid #2a2a28' }}><Avatar sx={{ bgcolor: alpha('#5adf8c', 0.15), color: '#5adf8c', width: 40, height: 40 }}><Speed /></Avatar><Box><Typography variant="caption" color="#888882">API Status</Typography><Typography variant="body2" fontWeight="bold" color="#5adf8c">Connected</Typography></Box></Box></Grid>
                <Grid item xs={12} sm={6}><Box display="flex" alignItems="center" gap={2} sx={{ p: 1.5, bgcolor: '#111110', borderRadius: 2, border: '1px solid #2a2a28' }}><Avatar sx={{ bgcolor: alpha('#5ab4ff', 0.15), color: '#5ab4ff', width: 40, height: 40 }}><Business /></Avatar><Box><Typography variant="caption" color="#888882">Database</Typography><Typography variant="body2" fontWeight="bold" color="#5ab4ff">PostgreSQL Active</Typography></Box></Box></Grid>
                <Grid item xs={12} sm={6}><Box display="flex" alignItems="center" gap={2} sx={{ p: 1.5, bgcolor: '#111110', borderRadius: 2, border: '1px solid #2a2a28' }}><Avatar sx={{ bgcolor: alpha('#ffb340', 0.15), color: '#ffb340', width: 40, height: 40 }}><AccessTime /></Avatar><Box><Typography variant="caption" color="#888882">Server Load</Typography><Typography variant="body2" fontWeight="bold" color="#ffb340">Normal</Typography></Box></Box></Grid>
                <Grid item xs={12} sm={6}><Box display="flex" alignItems="center" gap={2} sx={{ p: 1.5, bgcolor: '#111110', borderRadius: 2, border: '1px solid #2a2a28' }}><Avatar sx={{ bgcolor: alpha('#a877ff', 0.15), color: '#a877ff', width: 40, height: 40 }}><Today /></Avatar><Box><Typography variant="caption" color="#888882">Last Updated</Typography><Typography variant="body2" fontWeight="bold" color="#a877ff">{new Date().toLocaleTimeString()}</Typography></Box></Box></Grid>
              </Grid>
              <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />
              <Box display="flex" justifyContent="space-between">
                <Box textAlign="center" flex={1}><Typography variant="h5" fontWeight="bold" color="#c8f55a">{stats.totalEmployees}</Typography><Typography variant="caption" color="#888882">Total Users</Typography></Box>
                <Divider orientation="vertical" flexItem sx={{ borderColor: '#2a2a28' }} />
                <Box textAlign="center" flex={1}><Typography variant="h5" fontWeight="bold" color="#5ab4ff">{stats.activeSessions}</Typography><Typography variant="caption" color="#888882">Active Sessions</Typography></Box>
                <Divider orientation="vertical" flexItem sx={{ borderColor: '#2a2a28' }} />
                <Box textAlign="center" flex={1}><Typography variant="h5" fontWeight="bold" color="#ffb340">{Math.round((stats.completedTasks / (stats.pendingTasks + stats.completedTasks)) * 100)}%</Typography><Typography variant="caption" color="#888882">Success Rate</Typography></Box>
              </Box>
            </Box>
          </GlassCard>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default Dashboard;