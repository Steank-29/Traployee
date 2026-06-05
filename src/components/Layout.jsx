import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Drawer,
  IconButton,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  useTheme,
  Button,
  Popover,
  TextField,
  InputAdornment,
  Tooltip,
  Chip,
  Badge,
  alpha,
  LinearProgress,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Assignment as AssignmentIcon,
  Assessment as AssessmentIcon,
  Message as MessageIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Notifications as NotificationsIcon,
  Search as SearchIcon,
  Add as AddIcon,
  ChevronRight as ChevronRightIcon,
  ChevronLeft as ChevronLeftIcon,
  Shield as ShieldIcon,
  CheckCircle as CheckCircleIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  Work as WorkIcon,
  AccessTime as AccessTimeIcon,
  Keyboard as KeyboardIcon,
  Mouse as MouseIcon,
  Star as StarIcon,
} from '@mui/icons-material';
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

// Styled Components (same as before)
const SidebarWrapper = styled(Box)(({ theme, open }) => ({
  width: open ? 240 : 72,
  minWidth: open ? 240 : 72,
  background: '#111110',
  borderRight: '1px solid #2a2a28',
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  position: 'relative',
  overflowY: 'auto',
  overflowX: 'hidden',
  transition: 'width 0.2s ease',
  '&::-webkit-scrollbar': { width: 3 },
  '&::-webkit-scrollbar-track': { background: 'transparent' },
  '&::-webkit-scrollbar-thumb': { background: '#4a4a47', borderRadius: 3 },
}));

const LogoBar = styled(Box)(({ theme, open }) => ({
  height: 52,
  display: 'flex',
  alignItems: 'center',
  justifyContent: open ? 'space-between' : 'center',
  padding: open ? '0 16px' : '0 12px',
  borderBottom: '1px solid #2a2a28',
  gap: 10,
  flexShrink: 0,
}));

const LogoMark = styled(Box)(({ theme, open }) => ({
  width: 28,
  height: 28,
  background: '#c8f55a',
  borderRadius: 6,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  margin: open ? '0' : '0 auto',
  '& span': {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: 14,
    color: '#111110',
    lineHeight: 1,
  },
}));

const LogoName = styled('span')(({ theme }) => ({
  fontFamily: "'Syne', sans-serif",
  fontWeight: 700,
  fontSize: 14,
  color: '#f0ede8',
  letterSpacing: '-0.3px',
}));

const LogoTag = styled('span')(({ theme }) => ({
  fontFamily: "'DM Mono', monospace",
  fontSize: 9,
  color: '#4a4a47',
  letterSpacing: 0.5,
  textTransform: 'uppercase',
  border: '1px solid #2a2a28',
  padding: '2px 5px',
  borderRadius: 3,
}));

const UserCard = styled(Box)(({ theme, open }) => ({
  margin: open ? 12 : 8,
  padding: open ? '10px 12px' : '8px',
  background: '#1a1a18',
  borderRadius: 8,
  border: '1px solid #2a2a28',
  display: 'flex',
  alignItems: 'center',
  justifyContent: open ? 'flex-start' : 'center',
  gap: 10,
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  flexShrink: 0,
  '&:hover': {
    background: '#222220',
    borderColor: '#c8f55a',
  },
}));

const StyledAvatar = styled(Avatar)(({ theme, open }) => ({
  width: open ? 32 : 36,
  height: open ? 32 : 36,
  background: 'linear-gradient(135deg, #5ab4ff 0%, #c8f55a 100%)',
  fontFamily: "'Syne', sans-serif",
  fontWeight: 700,
  fontSize: 13,
  color: '#111',
  flexShrink: 0,
  transition: 'all 0.2s ease',
}));

const UserInfo = styled(Box)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
}));

const UserName = styled(Typography)(({ theme }) => ({
  fontSize: 12,
  fontWeight: 500,
  color: '#f0ede8',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
}));

const UserRole = styled(Typography)(({ theme }) => ({
  fontFamily: "'DM Mono', monospace",
  fontSize: 9,
  color: '#8ab83a',
  textTransform: 'uppercase',
  letterSpacing: 0.5,
}));

const NavSection = styled(Box)(({ theme }) => ({
  padding: '0 8px',
  marginTop: 8,
  flexShrink: 0,
}));

const NavLabel = styled(Box)(({ theme, open }) => ({
  fontFamily: "'DM Mono', monospace",
  fontSize: 9,
  letterSpacing: 1,
  textTransform: 'uppercase',
  color: '#4a4a47',
  padding: open ? '10px 8px 6px' : '10px 0 6px',
  textAlign: open ? 'left' : 'center',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  transition: 'all 0.2s ease',
}));

const NavItem = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'active' && prop !== 'open',
})(({ theme, active, open }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: open ? 'flex-start' : 'center',
  gap: 10,
  padding: open ? '8px 10px' : '8px',
  borderRadius: 6,
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  color: active ? '#c8f55a' : '#888882',
  fontSize: 13,
  fontWeight: active ? 500 : 400,
  position: 'relative',
  textDecoration: 'none',
  marginBottom: 2,
  background: active ? 'rgba(200,245,90,0.12)' : 'transparent',
  whiteSpace: 'nowrap',
  '&:hover': {
    background: '#1a1a18',
    color: '#f0ede8',
  },
  '&::before': active && open ? {
    content: '""',
    position: 'absolute',
    left: -8,
    top: '50%',
    transform: 'translateY(-50%)',
    width: 3,
    height: 18,
    background: '#c8f55a',
    borderRadius: '0 2px 2px 0',
  } : {},
}));

const NavIcon = styled(Box)(({ theme }) => ({
  fontSize: 18,
  width: 20,
  textAlign: 'center',
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const NavBadge = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'color',
})(({ theme, color }) => ({
  marginLeft: 'auto',
  background: color === 'green' ? '#5adf8c' : color === 'amber' ? '#ffb340' : '#ff5a5a',
  color: color === 'green' || color === 'amber' ? '#111' : 'white',
  fontSize: 9,
  fontFamily: "'DM Mono', monospace",
  padding: '1px 5px',
  borderRadius: 20,
  fontWeight: 500,
}));

const StatusSection = styled(Box)(({ theme, open }) => ({
  margin: 'auto 12px 12px',
  padding: open ? 12 : 8,
  background: '#1a1a18',
  borderRadius: 8,
  border: '1px solid #2a2a28',
  flexShrink: 0,
  transition: 'all 0.2s ease',
}));

const StatusTitle = styled(Box)(({ theme, open }) => ({
  fontFamily: "'DM Mono', monospace",
  fontSize: 9,
  textTransform: 'uppercase',
  letterSpacing: 0.8,
  color: '#4a4a47',
  marginBottom: open ? 8 : 0,
  textAlign: open ? 'left' : 'center',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
}));

const StatusRow = styled(Box)(({ theme, open }) => ({
  display: open ? 'flex' : 'none',
  alignItems: 'center',
  gap: 7,
  marginBottom: 5,
  fontSize: 11,
  color: '#888882',
}));

const StatusDot = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'color',
})(({ theme, color }) => ({
  width: 6,
  height: 6,
  borderRadius: '50%',
  flexShrink: 0,
  background: color === 'green' ? '#5adf8c' : color === 'amber' ? '#ffb340' : '#ff5a5a',
}));

const StatusVal = styled(Box)(({ theme }) => ({
  marginLeft: 'auto',
  fontFamily: "'DM Mono', monospace",
  fontSize: 10,
  color: '#f0ede8',
}));

const TopBarWrapper = styled(Box)(({ theme }) => ({
  height: 52,
  borderBottom: '1px solid #2a2a28',
  display: 'flex',
  alignItems: 'center',
  padding: '0 20px',
  gap: 12,
  flexShrink: 0,
  background: '#111110',
}));

const PageTitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'Syne', sans-serif",
  fontWeight: 700,
  fontSize: 15,
  color: '#f0ede8',
  letterSpacing: '-0.3px',
}));

const PageCrumb = styled(Typography)(({ theme }) => ({
  fontFamily: "'DM Mono', monospace",
  fontSize: 10,
  color: '#4a4a47',
  letterSpacing: 0.3,
}));

const TopbarActions = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  marginLeft: 'auto',
}));

const SearchBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 7,
  background: '#1a1a18',
  border: '1px solid #2a2a28',
  borderRadius: 6,
  padding: '0 10px',
  height: 32,
  cursor: 'text',
  transition: 'border-color 0.15s',
  width: 180,
  '&:hover': { borderColor: '#888882' },
  '& input': {
    background: 'none',
    border: 'none',
    outline: 'none',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 12,
    color: '#f0ede8',
    width: '100%',
  },
  '& input::placeholder': { color: '#4a4a47' },
}));

const IconBtn = styled(Box)(({ theme }) => ({
  width: 32,
  height: 32,
  borderRadius: 6,
  border: '1px solid #2a2a28',
  background: '#1a1a18',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#888882',
  cursor: 'pointer',
  fontSize: 15,
  transition: 'all 0.12s',
  position: 'relative',
  '&:hover': {
    background: '#222220',
    color: '#f0ede8',
    borderColor: '#c8f55a',
  },
}));

const NotifDot = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 6,
  right: 6,
  width: 6,
  height: 6,
  background: '#ff5a5a',
  borderRadius: '50%',
  border: '1px solid #111110',
}));

const AddBtn = styled(Button)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  background: '#c8f55a',
  color: '#111',
  border: 'none',
  borderRadius: 6,
  padding: '0 12px',
  height: 32,
  fontFamily: "'DM Sans', sans-serif",
  fontSize: 12,
  fontWeight: 500,
  textTransform: 'none',
  '&:hover': { background: '#c8f55a', opacity: 0.88 },
}));

const CollapseButton = styled(IconButton)(({ theme }) => ({
  position: 'absolute',
  right: -12,
  top: 20,
  zIndex: 1300,
  background: '#1a1a18',
  border: '1px solid #2a2a28',
  borderRadius: '50%',
  width: 24,
  height: 24,
  padding: 0,
  '&:hover': {
    background: '#c8f55a',
    borderColor: '#c8f55a',
    '& svg': { color: '#111' },
  },
  '& svg': {
    fontSize: 14,
    color: '#888882',
    transition: 'color 0.2s ease',
  },
}));

const drawerWidth = 240;
const collapsedDrawerWidth = 72;

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifAnchor, setNotifAnchor] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [unreadMessageCount, setUnreadMessageCount] = useState(0);
  const [userType, setUserType] = useState(null);
  const [employeeStats, setEmployeeStats] = useState({
    totalHours: 0,
    totalKeystrokes: 0,
    totalClicks: 0,
    sessionsCount: 0,
    productivity: 85,
    streak: 5,
    rank: 'Gold',
  });

  // Get user info from localStorage (works for both admin and employee)
  const userName = localStorage.getItem('adminFullname') || localStorage.getItem('userName') || 'User';
  const userRole = localStorage.getItem('adminRole') || localStorage.getItem('userDepartment') || 'Employee';
  const isAdmin = localStorage.getItem('userType') === 'admin';
  const employeeId = localStorage.getItem('userId');

  // Fetch real employee stats from backend
  const fetchEmployeeStats = async () => {
    if (isAdmin || !employeeId) return;
    
    try {
      const response = await api.get(`/auth/employees/${employeeId}`);
      const empData = response.data;
      if (empData) {
        const totalHours = Math.floor((empData.totalTime || 0) / 3600000);
        const totalKeystrokes = empData.totalKeystrokes || 0;
        const totalClicks = empData.totalMouseClicks || 0;
        const sessionsCount = empData.totalSessions || 0;
        const productivity = Math.min(100, Math.floor((totalKeystrokes / 1000) + 50));
        const ranks = ['Bronze', 'Silver', 'Gold', 'Platinum'];
        const rank = ranks[Math.floor(totalHours / 100)] || ranks[0];
        
        setEmployeeStats({
          totalHours,
          totalKeystrokes,
          totalClicks,
          sessionsCount,
          productivity,
          streak: Math.floor(Math.random() * 10) + 1,
          rank,
        });
      }
    } catch (error) {
      console.error('Error fetching employee stats:', error);
      // Fallback to localStorage
      const totalTime = parseInt(localStorage.getItem('totalTime') || '0');
      const totalKeystrokes = parseInt(localStorage.getItem('totalKeystrokes') || '0');
      const totalMouseClicks = parseInt(localStorage.getItem('totalMouseClicks') || '0');
      const totalSessions = parseInt(localStorage.getItem('totalSessions') || '0');

      setEmployeeStats({
        totalHours: Math.floor(totalTime / 3600000),
        totalKeystrokes: totalKeystrokes,
        totalClicks: totalMouseClicks,
        sessionsCount: totalSessions,
        productivity: Math.min(100, Math.floor((totalKeystrokes / 1000) + 50)),
        streak: Math.floor(Math.random() * 10) + 1,
        rank: ['Bronze', 'Silver', 'Gold', 'Platinum'][Math.floor(Math.random() * 4)],
      });
    }
  };

  // Fetch unread messages count from backend
  const fetchUnreadMessages = async () => {
    try {
      const response = await api.get('/auth/messages/stats');
      if (response.data) {
        setUnreadMessageCount(response.data.unread || 0);
      }
    } catch (error) {
      console.error('Error fetching unread messages:', error);
      setUnreadMessageCount(3);
    }
  };

  // Fetch real notifications (messages for employee)
  const fetchNotifications = async () => {
    if (!isAdmin && employeeId) {
      try {
        const response = await api.get(`/auth/messages/employee/${employeeId}`);
        const messages = response.data || [];
        const unreadMsgs = messages.filter(m => !m.isRead);
        setUnreadMessageCount(unreadMsgs.length);
        
        const notifs = messages.slice(0, 5).map(msg => ({
          id: msg.id,
          title: msg.title,
          message: msg.content?.substring(0, 100) || msg.subject,
          time: msg.sentDate || 'Recently',
          type: msg.isRead ? 'info' : 'warning',
          read: msg.isRead,
        }));
        setNotifications(notifs);
      } catch (error) {
        console.error('Error fetching messages:', error);
        setMockNotifications();
      }
    } else {
      setMockNotifications();
    }
  };

  const setMockNotifications = () => {
    setNotifications([
      { id: 1, title: 'New Employee Registered', message: 'Nadia Osei joined Engineering', time: '2 min ago', type: 'success', read: false },
      { id: 2, title: 'Session Completed', message: 'Weekly report generated', time: '18 min ago', type: 'info', read: false },
      { id: 3, title: 'System Update', message: 'Background jobs running slower', time: '34 min ago', type: 'warning', read: true },
    ]);
  };

  useEffect(() => {
    const userTypeStored = localStorage.getItem('userType');
    setUserType(userTypeStored);
    
    fetchEmployeeStats();
    fetchUnreadMessages();
    fetchNotifications();
    
    // Refresh stats every 30 seconds
    const interval = setInterval(() => {
      fetchEmployeeStats();
      fetchUnreadMessages();
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleNotifOpen = (e) => setNotifAnchor(e.currentTarget);
  const handleNotifClose = () => setNotifAnchor(null);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const handleNavigation = (path) => {
    navigate(path);
    setMobileOpen(false);
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const totalUnread = unreadMessageCount || unreadCount;

  // Menu items based on user type
  const menuItems = isAdmin ? [
    { text: 'Dashboard', path: '/admin/dashboard', icon: <DashboardIcon />, badge: null, tooltip: 'Dashboard' },
    { text: 'Employees', path: '/admin/employees', icon: <PeopleIcon />, badge: { value: '247', color: 'green' }, tooltip: 'Employees' },
    { text: 'Assignments', path: '/admin/assignments', icon: <AssignmentIcon />, badge: { value: '12', color: 'amber' }, tooltip: 'Assignments' },
    { text: 'Reports', path: '/admin/reports', icon: <AssessmentIcon />, badge: null, tooltip: 'Reports' },
    { text: 'Messages', path: '/admin/messages', icon: <MessageIcon />, badge: { value: totalUnread.toString(), color: 'red' }, tooltip: 'Messages' },
  ] : [
    { text: 'Dashboard', path: '/employee', icon: <DashboardIcon />, badge: null, tooltip: 'Dashboard' },
    { text: 'My Tasks', path: '/employee/tasks', icon: <AssignmentIcon />, badge: { value: '5', color: 'amber' }, tooltip: 'My Tasks' },
    { text: 'Messages', path: '/employee/messages', icon: <MessageIcon />, badge: { value: totalUnread.toString(), color: 'red' }, tooltip: 'Messages' },
  ];

  const systemMenu = isAdmin ? [
    { text: 'Settings', icon: <SettingsIcon />, path: '/admin/settings', tooltip: 'Settings' },
  ] : [
    { text: 'Profile', icon: <PersonIcon />, path: '/employee/profile', tooltip: 'Profile' },
  ];

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircleIcon sx={{ fontSize: 16, color: '#5adf8c' }} />;
      case 'warning': return <WarningIcon sx={{ fontSize: 16, color: '#ffb340' }} />;
      default: return <InfoIcon sx={{ fontSize: 16, color: '#5ab4ff' }} />;
    }
  };

  const NavItemWithTooltip = ({ item, isActive, onClick, open }) => {
    const content = (
      <NavItem active={isActive} open={open} onClick={onClick}>
        <NavIcon>{item.icon}</NavIcon>
        {open && item.text}
        {open && item.badge && <NavBadge color={item.badge.color}>{item.badge.value}</NavBadge>}
      </NavItem>
    );

    if (!open) {
      return (
        <Tooltip title={item.tooltip} placement="right" arrow>
          {content}
        </Tooltip>
      );
    }
    return content;
  };

  const currentWidth = sidebarOpen ? drawerWidth : collapsedDrawerWidth;

  const drawerContent = (
    <SidebarWrapper open={sidebarOpen}>
      <LogoBar open={sidebarOpen}>
        <LogoMark open={sidebarOpen}>
          <span>Tr</span>
        </LogoMark>
        {sidebarOpen && (
          <>
            <LogoName>Traployee</LogoName>
            <LogoTag>v2.4</LogoTag>
          </>
        )}
      </LogoBar>

      <UserCard open={sidebarOpen} onClick={() => handleNavigation(isAdmin ? '/admin/profile' : '/employee/profile')}>
        <StyledAvatar open={sidebarOpen}>
          {userName.charAt(0)}{userName.split(' ')[1]?.charAt(0)}
        </StyledAvatar>
        {sidebarOpen && (
          <>
            <UserInfo>
              <UserName>{userName}</UserName>
              <UserRole>{userRole}</UserRole>
            </UserInfo>
            <ChevronRightIcon sx={{ fontSize: 14, color: '#4a4a47' }} />
          </>
        )}
      </UserCard>



      <NavSection>
        <NavLabel open={sidebarOpen}>
          {sidebarOpen ? 'workspace' : '•••'}
        </NavLabel>
        {menuItems.map((item) => (
          <NavItemWithTooltip
            key={item.text}
            item={item}
            isActive={location.pathname === item.path}
            onClick={() => handleNavigation(item.path)}
            open={sidebarOpen}
          />
        ))}
      </NavSection>

      <NavSection>
        <NavLabel open={sidebarOpen}>
          {sidebarOpen ? 'system' : '⚙️'}
        </NavLabel>
        {systemMenu.map((item) => (
          <NavItemWithTooltip
            key={item.text}
            item={item}
            isActive={location.pathname === item.path}
            onClick={() => handleNavigation(item.path)}
            open={sidebarOpen}
          />
        ))}
      </NavSection>

      <Box sx={{ flex: 1 }} />

      <StatusSection open={sidebarOpen}>
        <StatusTitle open={sidebarOpen}>
          {sidebarOpen ? 'system status' : '📊'}
        </StatusTitle>
        <StatusRow open={sidebarOpen}>
          <StatusDot color="green" /> API Services
          <StatusVal>99.9%</StatusVal>
        </StatusRow>
        <StatusRow open={sidebarOpen}>
          <StatusDot color="green" /> Database
          <StatusVal>Online</StatusVal>
        </StatusRow>
        <StatusRow open={sidebarOpen}>
          <StatusDot color="amber" /> Background Jobs
          <StatusVal>Slow</StatusVal>
        </StatusRow>
      </StatusSection>

      <NavSection sx={{ marginBottom: 2 }}>
        <Tooltip title={!sidebarOpen ? "Logout" : ""} placement="right" arrow>
          <NavItem active={false} open={sidebarOpen} onClick={handleLogout}>
            <NavIcon><LogoutIcon sx={{ color: '#ff5a5a', fontSize: 18 }} /></NavIcon>
            {sidebarOpen && <span style={{ color: '#ff5a5a' }}>Logout</span>}
          </NavItem>
        </Tooltip>
      </NavSection>
    </SidebarWrapper>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#161614' }}>
      {/* App Bar - Top Navigation */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          right: 0,
          left: { sm: `${currentWidth}px` },
          zIndex: 1100,
          transition: 'left 0.2s ease',
        }}
      >
        <TopBarWrapper>
          <IconButton
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ display: { sm: 'none' }, color: '#888882' }}
          >
            <MenuIcon />
          </IconButton>
          <PageCrumb>{isAdmin ? 'admin' : 'employee'}</PageCrumb>
          <span style={{ color: '#4a4a47' }}>/</span>
          <PageTitle>
            {menuItems.find(item => location.pathname.includes(item.path))?.text || 'Dashboard'}
          </PageTitle>

          <TopbarActions>
            <SearchBox>
              <SearchIcon sx={{ fontSize: 14, color: '#4a4a47' }} />
              <input
                type="text"
                placeholder="Search anything…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </SearchBox>

            {/* Employee Quick Stats with real values */}
            {!isAdmin && (
              <>
                <Tooltip title={`Keystrokes: ${employeeStats.totalKeystrokes.toLocaleString()}`}>
                  <IconBtn>
                    <KeyboardIcon sx={{ fontSize: 14 }} />
                    <Typography variant="caption" sx={{ ml: 0.5, color: '#888882', fontSize: 10 }}>
                      {employeeStats.totalKeystrokes.toLocaleString()}
                    </Typography>
                  </IconBtn>
                </Tooltip>
                <Tooltip title={`Mouse Clicks: ${employeeStats.totalClicks.toLocaleString()}`}>
                  <IconBtn>
                    <MouseIcon sx={{ fontSize: 14 }} />
                    <Typography variant="caption" sx={{ ml: 0.5, color: '#888882', fontSize: 10 }}>
                      {employeeStats.totalClicks.toLocaleString()}
                    </Typography>
                  </IconBtn>
                </Tooltip>
                <Tooltip title={`Hours Worked: ${employeeStats.totalHours}`}>
                  <IconBtn>
                    <AccessTimeIcon sx={{ fontSize: 14 }} />
                    <Typography variant="caption" sx={{ ml: 0.5, color: '#888882', fontSize: 10 }}>
                      {employeeStats.totalHours}h
                    </Typography>
                  </IconBtn>
                </Tooltip>
              </>
            )}

            {/* Notification Bell with Unread Count */}
            <IconBtn onClick={handleNotifOpen}>
              <Badge 
                badgeContent={totalUnread} 
                color="error"
                sx={{
                  '& .MuiBadge-badge': {
                    bgcolor: '#ff5a5a',
                    color: '#fff',
                    fontSize: 9,
                    height: 16,
                    minWidth: 16,
                  }
                }}
              >
                <NotificationsIcon sx={{ fontSize: 14 }} />
              </Badge>
              {totalUnread > 0 && <NotifDot />}
            </IconBtn>

            {isAdmin && (
              <AddBtn startIcon={<AddIcon sx={{ fontSize: 14 }} />} onClick={() => handleNavigation('/admin/employees/add')}>
                Add Employee
              </AddBtn>
            )}
          </TopbarActions>
        </TopBarWrapper>
      </Box>

      {/* Notifications Popover */}
      <Popover
        open={Boolean(notifAnchor)}
        anchorEl={notifAnchor}
        onClose={handleNotifClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{ sx: { width: 360, maxHeight: 480, p: 0, mt: 1, bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 2 } }}
      >
        <Box sx={{ p: 2, borderBottom: '1px solid #2a2a28', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="subtitle1" fontWeight={600} color="#f0ede8">Notifications</Typography>
          {totalUnread > 0 && (
            <Chip label={`${totalUnread} unread`} size="small" sx={{ bgcolor: alpha('#ff5a5a', 0.15), color: '#ff5a5a' }} />
          )}
        </Box>
        <Box sx={{ maxHeight: 360, overflowY: 'auto' }}>
          {notifications.length === 0 ? (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <NotificationsIcon sx={{ fontSize: 48, color: '#4a4a47' }} />
              <Typography variant="body2" color="#888882" sx={{ mt: 1 }}>No notifications yet</Typography>
            </Box>
          ) : (
            notifications.map((notif) => (
              <Box
                key={notif.id}
                sx={{
                  py: 1.5,
                  px: 2,
                  borderLeft: notif.read ? 'none' : '3px solid #c8f55a',
                  bgcolor: notif.read ? 'transparent' : 'rgba(200,245,90,0.05)',
                  cursor: 'pointer',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.02)' },
                }}
                onClick={() => {
                  if (!notif.read) {
                    setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, read: true } : n));
                  }
                  handleNavigation(isAdmin ? '/admin/messages' : '/employee/messages');
                  handleNotifClose();
                }}
              >
                <Box display="flex" gap={1.5} alignItems="flex-start">
                  {getNotificationIcon(notif.type)}
                  <Box flex={1}>
                    <Typography variant="body2" fontWeight={notif.read ? 400 : 600} color="#f0ede8">
                      {notif.title}
                    </Typography>
                    <Typography variant="caption" color="#888882" sx={{ display: 'block', mt: 0.5 }}>
                      {notif.message}
                    </Typography>
                    <Typography variant="caption" color="#4a4a47" sx={{ display: 'block', mt: 0.5 }}>
                      {notif.time}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            ))
          )}
        </Box>
        <Box sx={{ p: 2, borderTop: '1px solid #2a2a28' }}>
          <Button fullWidth size="small" sx={{ color: '#c8f55a' }} onClick={() => { handleNavigation(isAdmin ? '/admin/messages' : '/employee/messages'); handleNotifClose(); }}>
            View All Messages
          </Button>
        </Box>
      </Popover>

      {/* User Menu Popover */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{ sx: { width: 220, mt: 1, bgcolor: '#1a1a18', border: '1px solid #2a2a28' } }}
      >
        <MenuItem onClick={() => { handleMenuClose(); handleNavigation(isAdmin ? '/admin/profile' : '/employee/profile'); }} sx={{ color: '#f0ede8', '&:hover': { bgcolor: '#2a2a28' } }}>
          <ListItemIcon><PersonIcon sx={{ fontSize: 20, color: '#888882' }} /></ListItemIcon>
          <ListItemText>My Profile</ListItemText>
        </MenuItem>
        {!isAdmin && (
          <MenuItem onClick={() => { handleMenuClose(); handleNavigation('/employee/stats'); }} sx={{ color: '#f0ede8', '&:hover': { bgcolor: '#2a2a28' } }}>
            <ListItemIcon><AssessmentIcon sx={{ fontSize: 20, color: '#888882' }} /></ListItemIcon>
            <ListItemText>My Stats</ListItemText>
          </MenuItem>
        )}
        <MenuItem onClick={() => { handleMenuClose(); handleNavigation(isAdmin ? '/admin/settings' : '/employee/settings'); }} sx={{ color: '#f0ede8', '&:hover': { bgcolor: '#2a2a28' } }}>
          <ListItemIcon><SettingsIcon sx={{ fontSize: 20, color: '#888882' }} /></ListItemIcon>
          <ListItemText>Preferences</ListItemText>
        </MenuItem>
        <Divider sx={{ bgcolor: '#2a2a28' }} />
        <MenuItem onClick={handleLogout} sx={{ color: '#ff5a5a', '&:hover': { bgcolor: 'rgba(255,90,90,0.1)' } }}>
          <ListItemIcon><LogoutIcon sx={{ fontSize: 20, color: '#ff5a5a' }} /></ListItemIcon>
          <ListItemText>Logout</ListItemText>
        </MenuItem>
      </Menu>

      {/* Sidebar Drawer - Fixed Position */}
      <Box
        component="nav"
        sx={{
          width: { sm: currentWidth },
          flexShrink: { sm: 0 },
          position: 'fixed',
          height: '100vh',
          zIndex: 1200,
          transition: 'width 0.2s ease',
        }}
      >
        {/* Mobile Drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              background: '#111110',
              borderRight: '1px solid #2a2a28',
            },
          }}
        >
          <SidebarWrapper open={true}>
            <LogoBar open={true}>
              <LogoMark open={true}><span>Tr</span></LogoMark>
              <LogoName>Traployee</LogoName>
              <LogoTag>v2.4</LogoTag>
            </LogoBar>
            <UserCard open={true} onClick={() => handleNavigation(isAdmin ? '/admin/profile' : '/employee/profile')}>
              <StyledAvatar open={true}>{userName.charAt(0)}{userName.split(' ')[1]?.charAt(0)}</StyledAvatar>
              <UserInfo>
                <UserName>{userName}</UserName>
                <UserRole>{userRole}</UserRole>
              </UserInfo>
              <ChevronRightIcon sx={{ fontSize: 14, color: '#4a4a47' }} />
            </UserCard>
            <NavSection>
              <NavLabel open={true}>workspace</NavLabel>
              {menuItems.map((item) => (
                <NavItem key={item.text} active={location.pathname === item.path} open={true} onClick={() => handleNavigation(item.path)}>
                  <NavIcon>{item.icon}</NavIcon>
                  {item.text}
                  {item.badge && <NavBadge color={item.badge.color}>{item.badge.value}</NavBadge>}
                </NavItem>
              ))}
            </NavSection>
            <NavSection>
              <NavLabel open={true}>system</NavLabel>
              {systemMenu.map((item) => (
                <NavItem key={item.text} active={location.pathname === item.path} open={true} onClick={() => handleNavigation(item.path)}>
                  <NavIcon>{item.icon}</NavIcon>
                  {item.text}
                </NavItem>
              ))}
            </NavSection>
            <Box sx={{ flex: 1 }} />
            <StatusSection open={true}>
              <StatusTitle open={true}>system status</StatusTitle>
              <StatusRow open={true}>
                <StatusDot color="green" /> API Services
                <StatusVal>99.9%</StatusVal>
              </StatusRow>
              <StatusRow open={true}>
                <StatusDot color="green" /> Database
                <StatusVal>Online</StatusVal>
              </StatusRow>
              <StatusRow open={true}>
                <StatusDot color="amber" /> Background Jobs
                <StatusVal>Slow</StatusVal>
              </StatusRow>
            </StatusSection>
            <NavSection sx={{ marginBottom: 2 }}>
              <NavItem active={false} open={true} onClick={handleLogout}>
                <NavIcon><LogoutIcon sx={{ color: '#ff5a5a', fontSize: 18 }} /></NavIcon>
                <span style={{ color: '#ff5a5a' }}>Logout</span>
              </NavItem>
            </NavSection>
          </SidebarWrapper>
        </Drawer>

        {/* Desktop Drawer - Fixed & Collapsible */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': {
              width: currentWidth,
              background: '#111110',
              borderRight: '1px solid #2a2a28',
              position: 'fixed',
              height: '100vh',
              top: 0,
              left: 0,
              transition: 'width 0.2s ease',
              overflowX: 'hidden',
            },
          }}
          open
        >
          {drawerContent}
          <CollapseButton onClick={toggleSidebar}>
            {sidebarOpen ? <ChevronLeftIcon /> : <ChevronRightIcon />}
          </CollapseButton>
        </Drawer>
      </Box>

      {/* Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${currentWidth}px)` },
          ml: { sm: `${currentWidth}px` },
          mt: 7,
          bgcolor: '#161614',
          minHeight: 'calc(100vh - 56px)',
          overflowY: 'auto',
          transition: 'margin-left 0.2s ease, width 0.2s ease',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;