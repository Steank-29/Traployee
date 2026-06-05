import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Grid,
  Tooltip,
  Snackbar,
  Alert,
  CircularProgress,
  InputAdornment,
  TablePagination,
  TableSortLabel,
  Fade,
  Grow,
  Divider,
  Stack,
  Badge,
  Avatar,
  Modal,
  Backdrop,
  FormControl,
  InputLabel,
  Select,
  ImageList,
  ImageListItem,
  ImageListItemBar,
} from '@mui/material';
import {
  Refresh as RefreshIcon,
  Search as SearchIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Visibility as VisibilityIcon,
  Assignment as AssignmentIcon,
  Schedule as ScheduleIcon,
  Close as CloseIcon,
  Person as PersonIcon,
  Badge as BadgeIcon,
  Download as DownloadIcon,
  AttachFile as AttachFileIcon,
  Reply as ReplyIcon,
  Send as SendIcon,
  TrendingUp as TrendingUpIcon,
  Business as BusinessIcon,
  Pending as PendingIcon,
  GetApp as GetAppIcon,
  Keyboard as KeyboardIcon,
  Mouse as MouseIcon,
  Analytics as AnalyticsIcon,
  Timeline as TimelineIcon,
  CameraAlt as CameraAltIcon,
  ZoomIn as ZoomInIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { styled, alpha } from '@mui/material/styles';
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

const GlassTable = styled(TableContainer)(({ theme }) => ({
  background: 'rgba(26, 26, 24, 0.8)',
  backdropFilter: 'blur(10px)',
  border: '1px solid #2a2a28',
  borderRadius: 16,
  overflow: 'hidden',
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  borderBottom: '1px solid #2a2a28',
  color: '#f0ede8',
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 500,
  padding: theme.spacing(1.5),
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  transition: 'all 0.2s ease',
  '&:hover': {
    background: 'rgba(200, 245, 90, 0.05)',
  },
}));

const PremiumTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    background: '#111110',
    transition: 'all 0.2s ease',
    '& fieldset': { borderColor: '#2a2a28', borderWidth: 1 },
    '&:hover fieldset': { borderColor: '#c8f55a' },
    '&.Mui-focused fieldset': { borderColor: '#c8f55a', borderWidth: 2 },
  },
  '& .MuiInputLabel-root': { color: '#888882', '&.Mui-focused': { color: '#c8f55a' } },
  '& .MuiOutlinedInput-input': { color: '#f0ede8' },
}));

const InfoRow = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'flex-start',
  gap: theme.spacing(2),
  padding: theme.spacing(1.5),
  background: '#111110',
  borderRadius: 12,
  border: '1px solid #2a2a28',
  marginBottom: theme.spacing(1.5),
}));

const InfoLabel = styled(Typography)(({ theme }) => ({
  fontSize: 12,
  color: '#888882',
  fontFamily: "'DM Mono', monospace",
  minWidth: 100,
}));

const InfoValue = styled(Typography)(({ theme }) => ({
  fontSize: 14,
  color: '#f0ede8',
  fontWeight: 500,
  wordBreak: 'break-word',
  flex: 1,
}));

const Reports = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState('dueDate');
  const [order, setOrder] = useState('asc');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [filterStatus, setFilterStatus] = useState('all');
  const [openReplyDialog, setOpenReplyDialog] = useState(false);
  const [openViewDialog, setOpenViewDialog] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [openAnalyticsDialog, setOpenAnalyticsDialog] = useState(false);
  const [selectedAnalytics, setSelectedAnalytics] = useState(null);
  const [sessionAnalytics, setSessionAnalytics] = useState([]);
  const [screenshots, setScreenshots] = useState([]);
  const [openImageViewer, setOpenImageViewer] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [globalStats, setGlobalStats] = useState({
    totalKeystrokes: 0,
    totalMouseClicks: 0,
    totalMouseMovements: 0,
    totalSessions: 0,
    totalScreenshots: 0,
  });
  
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  useEffect(() => {
    fetchAssignments();
    fetchGlobalAnalytics();
  }, []);

  const fetchGlobalAnalytics = async () => {
    try {
      const response = await api.get('/auth/analytics/summary');
      if (response.data) {
        setGlobalStats({
          totalKeystrokes: response.data.totalKeystrokes || 0,
          totalMouseClicks: response.data.totalMouseClicks || 0,
          totalMouseMovements: response.data.totalMouseMovements || 0,
          totalSessions: response.data.totalSessions || 0,
          totalScreenshots: response.data.totalScreenshots || 0,
        });
      }
    } catch (error) {
      console.error('Error fetching global analytics:', error);
    }
  };

  const fetchAssignments = async () => {
    setLoading(true);
    try {
      const response = await api.get('/auth/assignments');
      const assignmentsData = response.data || [];
      setAssignments(assignmentsData);
      calculateStats(assignmentsData);
    } catch (error) {
      console.error('Error fetching assignments:', error);
    } finally {
      setLoading(false);
    }
  };

const fetchEmployeeAnalytics = async (employeeId, employeeName) => {
  setLoading(true);
  try {
    const response = await api.get(`/auth/analytics/employee/${employeeId}`);
    setSelectedAnalytics({
      ...response.data,
      employeeName: employeeName,
      employeeId: employeeId,
    });
    
    const sessionsResponse = await api.get(`/auth/sessions/employee/${employeeId}`);
    setSessionAnalytics(sessionsResponse.data || []);
    
    // Fetch screenshots - make sure we get the actual filenames
    const screenshotsResponse = await api.get(`/auth/screenshots/employee/${employeeId}`);
    
    // If no screenshots in DB, try to list files from the directory
    let screenshotList = screenshotsResponse.data || [];
    if (screenshotList.length === 0) {
      // Try to get screenshots directly from the workflow folder
      try {
        const dirResponse = await api.get(`/auth/screenshots/list/${employeeId}`);
        screenshotList = dirResponse.data || [];
      } catch (err) {
        console.log('No screenshots found in directory');
      }
    }
    
    setScreenshots(screenshotList);
    setOpenAnalyticsDialog(true);
  } catch (error) {
    console.error('Error fetching analytics:', error);
    showSnackbar('Could not load analytics data', 'error');
  } finally {
    setLoading(false);
  }
};

  const calculateStats = (data) => {
    const total = data.length;
    const pending = data.filter(s => s.status === 'pending').length;
    const inProgress = data.filter(s => s.status === 'in_progress').length;
    const completed = data.filter(s => s.status === 'completed' || s.status === 'received').length;
    
    setStats({
      total,
      pending,
      inProgress,
      completed,
    });
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleOpenViewDialog = (assignment) => {
    setSelectedAssignment(assignment);
    setOpenViewDialog(true);
  };

  const handleOpenReplyDialog = (assignment) => {
    setSelectedAssignment(assignment);
    setReplyText('');
    setOpenReplyDialog(true);
  };

  const handleSendReply = async () => {
    if (!replyText.trim()) {
      showSnackbar('Please enter a reply message', 'error');
      return;
    }

    try {
      await api.post(`/auth/assignments/${selectedAssignment.id}/admin-reply`, { 
        reply: replyText,
        status: 'approved'
      });
      showSnackbar('Feedback sent successfully');
      setOpenReplyDialog(false);
      fetchAssignments();
    } catch (error) {
      console.error('Reply error:', error);
      showSnackbar('Failed to send feedback', 'error');
    }
  };

  const handleViewImage = (imageUrl) => {
    setSelectedImage(imageUrl);
    setOpenImageViewer(true);
  };

  const handleSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return '#ffb340';
      case 'in_progress': return '#5ab4ff';
      case 'completed': return '#5adf8c';
      case 'received': return '#c8f55a';
      case 'canceled': return '#ff5a5a';
      default: return '#888882';
    }
  };

  const filteredAssignments = assignments.filter((assignment) => {
    const matchesSearch = 
      assignment.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.employeeName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.id?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || assignment.status === filterStatus;
    
    const matchesDate = (!dateRange.start || new Date(assignment.createdAt) >= new Date(dateRange.start)) &&
                        (!dateRange.end || new Date(assignment.createdAt) <= new Date(dateRange.end));
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const sortedAssignments = [...filteredAssignments].sort((a, b) => {
    let aVal = a[orderBy];
    let bVal = b[orderBy];
    if (order === 'asc') return aVal > bVal ? 1 : -1;
    return aVal < bVal ? 1 : -1;
  });

  const paginatedAssignments = sortedAssignments.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const statCards = [
    { title: 'Total Assignments', value: stats.total, icon: <AssignmentIcon sx={{ fontSize: 32 }} />, color: '#c8f55a', trend: '+12%' },
    { title: 'In Progress', value: stats.inProgress, icon: <PendingIcon sx={{ fontSize: 32 }} />, color: '#5ab4ff', trend: '+5%' },
    { title: 'Pending', value: stats.pending, icon: <ScheduleIcon sx={{ fontSize: 32 }} />, color: '#ffb340', trend: '+3%' },
    { title: 'Completed', value: stats.completed, icon: <CheckCircleIcon sx={{ fontSize: 32 }} />, color: '#5adf8c', trend: '+8%' },
  ];

  const globalStatCards = [
    { title: 'Total Keystrokes', value: globalStats.totalKeystrokes.toLocaleString(), icon: <KeyboardIcon sx={{ fontSize: 32 }} />, color: '#ffb340' },
    { title: 'Mouse Clicks', value: globalStats.totalMouseClicks.toLocaleString(), icon: <MouseIcon sx={{ fontSize: 32 }} />, color: '#5ab4ff' },
    { title: 'Total Sessions', value: globalStats.totalSessions, icon: <TimelineIcon sx={{ fontSize: 32 }} />, color: '#c8f55a' },
    { title: 'Screenshots', value: globalStats.totalScreenshots, icon: <CameraAltIcon sx={{ fontSize: 32 }} />, color: '#a877ff' },
  ];

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleString();
  };

  const formatDuration = (ms) => {
    if (!ms) return '0h';
    const hours = Math.floor(ms / 3600000);
    const minutes = Math.floor((ms % 3600000) / 60000);
    return `${hours}h ${minutes}m`;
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
            Reports & Analytics
            <Badge badgeContent={stats.pending} sx={{ ml: 2, '& .MuiBadge-badge': { bgcolor: '#ffb340', color: '#111', fontSize: 14 } }} />
          </MainTitle>
          <Subtitle>Track employee performance, assignment progress, and system analytics</Subtitle>
        </TitleSection>
        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={() => { fetchAssignments(); fetchGlobalAnalytics(); }}
            sx={{ borderColor: '#2a2a28', color: '#f0ede8' }}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={<GetAppIcon />}
            sx={{ background: 'linear-gradient(135deg, #c8f55a, #a8d540)', color: '#111' }}
          >
            Export Report
          </Button>
        </Stack>
      </HeaderSection>

      {/* Global Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4, width: '100%' }}>
        {globalStatCards.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index} sx={{ flexBasis: '22%', maxWidth: '22%' }}>
            <StatCard whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} sx={{ height: '100%' }}>
              <Box sx={{ position: 'relative', width: '100%' }}>
                <Box sx={{ position: 'absolute', top: -8, right: -8, bgcolor: alpha(stat.color, 0.15), borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color }}>
                  {stat.icon}
                </Box>
                <Box>
                  <Typography variant="body2" color="#888882" gutterBottom>{stat.title}</Typography>
                  <Typography variant="h3" fontWeight="bold" color="#f0ede8" sx={{ mt: 1 }}>{stat.value}</Typography>
                </Box>
              </Box>
            </StatCard>
          </Grid>
        ))}
      </Grid>

      {/* Assignment Stats Cards */}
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
                    <TrendingUpIcon sx={{ fontSize: 14, color: '#5adf8c' }} />
                    <Typography variant="caption" color="#5adf8c">{stat.trend}</Typography>
                    <Typography variant="caption" color="#888882">vs last month</Typography>
                  </Box>
                </Box>
              </Box>
            </StatCard>
          </Grid>
        ))}
      </Grid>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3, bgcolor: '#1a1a18', border: '4px solid #c8f55a', borderRadius: 3, width: '65%', ml:20 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={5}>
            <PremiumTextField
              fullWidth
              placeholder="Search by title, employee, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ '& .MuiOutlinedInput-root': { height: 46 } }}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: '#4a4a47' }} /></InputAdornment> }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: '#888882' }}>Status</InputLabel>
              <Select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                label="Status"
                sx={{ borderRadius: 2, height: 46, color: '#f0ede8' }}
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="in_progress">In Progress</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
                <MenuItem value="received">Received</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={4}>
            <Stack direction="row" spacing={1}>
              <PremiumTextField
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                InputLabelProps={{ shrink: true }}
                sx={{ flex: 1 }}
              />
              <PremiumTextField
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                InputLabelProps={{ shrink: true }}
                sx={{ flex: 1 }}
              />
            </Stack>
          </Grid>
        </Grid>
      </Paper>

      {/* Assignments Table */}
      <GlassTable>
        <Table>
          <TableHead>
            <StyledTableRow sx={{ bgcolor: '#111110' }}>
              <StyledTableCell><TableSortLabel active={orderBy === 'id'} direction={order} onClick={() => handleSort('id')} sx={{ color: '#f0ede8', fontWeight: 600 }}>ID</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'title'} direction={order} onClick={() => handleSort('title')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Assignment</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'employeeName'} direction={order} onClick={() => handleSort('employeeName')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Employee</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'dueDate'} direction={order} onClick={() => handleSort('dueDate')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Due Date</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'status'} direction={order} onClick={() => handleSort('status')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Status</TableSortLabel></StyledTableCell>
              <StyledTableCell align="center">Actions</StyledTableCell>
            </StyledTableRow>
          </TableHead>
          <TableBody>
            {paginatedAssignments.length === 0 ? (
              <StyledTableRow>
                <StyledTableCell colSpan={6} align="center" sx={{ py: 8 }}>
                  <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
                    <AssignmentIcon sx={{ fontSize: 64, color: '#4a4a47' }} />
                    <Typography color="#888882">No assignments found</Typography>
                  </Box>
                </StyledTableCell>
              </StyledTableRow>
            ) : (
              paginatedAssignments.map((assignment, index) => (
                <Grow in key={assignment.id} timeout={300 + index * 50}>
                  <StyledTableRow>
                    <StyledTableCell><Chip label={`#${assignment.id}`} size="small" sx={{ bgcolor: '#2a2a28', color: '#c8f55a', fontFamily: "'DM Mono', monospace" }} /></StyledTableCell>
                    <StyledTableCell><Typography fontWeight={500} color="#f0ede8">{assignment.title}</Typography></StyledTableCell>
                    <StyledTableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Avatar sx={{ width: 28, height: 28, bgcolor: alpha('#c8f55a', 0.2), color: '#c8f55a' }}>
                          <PersonIcon sx={{ fontSize: 14 }} />
                        </Avatar>
                        <Typography color="#f0ede8">{assignment.employeeName}</Typography>
                      </Box>
                    </StyledTableCell>
                    <StyledTableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <ScheduleIcon sx={{ fontSize: 14, color: '#4a4a47' }} />
                        <Typography color="#888882">{assignment.dueDate}</Typography>
                      </Box>
                    </StyledTableCell>
                    <StyledTableCell>
                      <Chip 
                        label={assignment.status?.toUpperCase()} 
                        size="small" 
                        sx={{ bgcolor: alpha(getStatusColor(assignment.status), 0.15), color: getStatusColor(assignment.status) }}
                      />
                    </StyledTableCell>
                    <StyledTableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <Tooltip title="View Details">
                          <IconButton size="small" onClick={() => handleOpenViewDialog(assignment)} sx={{ color: '#5ab4ff' }}>
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="View Employee Analytics">
                          <IconButton size="small" onClick={() => fetchEmployeeAnalytics(assignment.employeeId, assignment.employeeName)} sx={{ color: '#a877ff' }}>
                            <AnalyticsIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Send Feedback">
                          <IconButton size="small" onClick={() => handleOpenReplyDialog(assignment)} sx={{ color: '#c8f55a' }}>
                            <ReplyIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </StyledTableCell>
                  </StyledTableRow>
                </Grow>
              ))
            )}
          </TableBody>
        </Table>
        <TablePagination rowsPerPageOptions={[5, 10, 25, 50]} component="div" count={filteredAssignments.length} rowsPerPage={rowsPerPage} page={page} onPageChange={(e, p) => setPage(p)} onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }} sx={{ color: '#f0ede8', borderTop: '1px solid #2a2a28', '& .MuiTablePagination-selectIcon': { color: '#888882' }, '& .MuiIconButton-root': { color: '#888882' } }} />
      </GlassTable>

      {/* View Assignment Modal */}
      <Modal
        open={openViewDialog}
        onClose={() => setOpenViewDialog(false)}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{ timeout: 500 }}
      >
        <Fade in={openViewDialog}>
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '90%',
              maxWidth: 700,
              bgcolor: '#1a1a18',
              border: '1px solid #2a2a28',
              borderRadius: 4,
              boxShadow: '0 24px 48px rgba(0, 0, 0, 0.5)',
              maxHeight: '85vh',
              overflow: 'auto',
              scrollbarWidth: 'none',
              '&::-webkit-scrollbar': { display: 'none' },
            }}
          >
            {selectedAssignment && (
              <>
                <Box sx={{ 
                  p: 4, 
                  background: "black",
                  borderBottom: '1px solid #2a2a28',
                  position: 'sticky',
                  top: 0,
                  zIndex: 1,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <Typography 
                    variant="h4" 
                    sx={{
                      textTransform: "uppercase",
                      textDecoration: "underline",
                      textDecorationColor: "#c8f55a",
                      textDecorationThickness: "2px",
                      textUnderlineOffset: "12px",
                    }} 
                    fontWeight="bold" 
                    color="#f0ede8" 
                    fontFamily="'Syne', sans-serif"
                  >
                    Assignment Details
                  </Typography>
                  <IconButton onClick={() => setOpenViewDialog(false)} sx={{ color: '#888882' }}>
                    <CloseIcon />
                  </IconButton>
                </Box>

                <Box sx={{ p: 3 }}>
                  <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 3 }}>
                    <Chip icon={<BadgeIcon />} label={`ID: ${selectedAssignment.id}`} size="small" sx={{ bgcolor: '#2a2a28', color: '#c8f55a', fontFamily: "'DM Mono', monospace" }} />
                    <Chip icon={<PersonIcon />} label={`Employee: ${selectedAssignment.employeeName}`} size="small" sx={{ bgcolor: '#2a2a28', color: '#5ab4ff' }} />
                    <Chip icon={<ScheduleIcon />} label={`Due: ${selectedAssignment.dueDate}`} size="small" sx={{ bgcolor: '#2a2a28', color: '#ffb340' }} />
                    <Chip label={selectedAssignment.status?.toUpperCase()} size="small" sx={{ bgcolor: alpha(getStatusColor(selectedAssignment.status), 0.15), color: getStatusColor(selectedAssignment.status) }} />
                  </Stack>

                  <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />

                  <Typography variant="subtitle2" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace">
                    DESCRIPTION
                  </Typography>
                  <InfoRow>
                    <InfoValue>{selectedAssignment.description || 'No description provided.'}</InfoValue>
                  </InfoRow>

                  {selectedAssignment.submittedFile && (
                    <>
                      <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />
                      <Typography variant="subtitle2" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace">
                        SUBMITTED FILE
                      </Typography>
                      <InfoRow>
                        <InfoValue>
                          <Button 
                            variant="outlined" 
                            startIcon={<AttachFileIcon />}
                            sx={{ borderColor: '#2a2a28', color: '#c8f55a' }}
                          >
                            {selectedAssignment.submittedFile}
                          </Button>
                        </InfoValue>
                      </InfoRow>
                    </>
                  )}

                  {selectedAssignment.adminReply && (
                    <>
                      <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />
                      <Typography variant="subtitle2" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace">
                        ADMIN FEEDBACK
                      </Typography>
                      <InfoRow>
                        <InfoValue>{selectedAssignment.adminReply}</InfoValue>
                      </InfoRow>
                    </>
                  )}
                </Box>
              </>
            )}
          </Box>
        </Fade>
      </Modal>

      {/* Employee Analytics Dialog with Screenshots */}
      <Dialog
        open={openAnalyticsDialog}
        onClose={() => setOpenAnalyticsDialog(false)}
        maxWidth="lg"
        fullWidth
        PaperProps={{ sx: { bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 4 } }}
      >
        <DialogTitle sx={{ bgcolor: '#111110', borderBottom: '1px solid #2a2a28', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h5" fontWeight={700} color="#f0ede8" fontFamily="'Syne', sans-serif">
            Employee Analytics: {selectedAnalytics?.employeeName}
          </Typography>
          <IconButton onClick={() => setOpenAnalyticsDialog(false)} sx={{ color: '#888882' }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 3 , bgcolor: '#1a1a18', borderRadius: 0, border: '1px solid #2a2a28' }}>

          <Typography variant="h6" fontWeight="bold" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace" sx={{mt: 2 , mb: 2, fontSize: 20}}>
            Session History
          </Typography>
          <TableContainer component={Paper} sx={{ bgcolor: '#111110', borderRadius: 2, border: '1px solid #2a2a28', mb: 3 }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: '#2a2a28' }}>
                  <TableCell sx={{ color: '#c8f55a', fontWeight: 600 }}>Session ID</TableCell>
                  <TableCell sx={{ color: '#c8f55a', fontWeight: 600 }}>Start Time</TableCell>
                  <TableCell sx={{ color: '#c8f55a', fontWeight: 600 }}>End Time</TableCell>
                  <TableCell sx={{ color: '#c8f55a', fontWeight: 600 }}>Duration</TableCell>
                  <TableCell sx={{ color: '#c8f55a', fontWeight: 600 }}>Keystrokes</TableCell>
                  <TableCell sx={{ color: '#c8f55a', fontWeight: 600 }}>Mouse Clicks</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {(selectedAnalytics?.sessions || sessionAnalytics).map((session, idx) => (
                  <TableRow key={idx} sx={{ '&:hover': { bgcolor: '#2a2a28' } }}>
                    <TableCell sx={{ color: '#888882', fontFamily: "'DM Mono', monospace", fontSize: 12 }}>{session.sessionId?.substring(0, 20)}...</TableCell>
                    <TableCell sx={{ color: '#f0ede8' }}>{formatDate(session.startTime)}</TableCell>
                    <TableCell sx={{ color: '#f0ede8' }}>{formatDate(session.endTime)}</TableCell>
                    <TableCell sx={{ color: '#5adf8c', fontWeight: 500 }}>{formatDuration(session.activeTime)}</TableCell>
                    <TableCell sx={{ color: '#ffb340', fontWeight: 500 }}>{session.totalKeystrokes?.toLocaleString() || 0}</TableCell>
                    <TableCell sx={{ color: '#5ab4ff', fontWeight: 500 }}>{session.totalMouseClicks?.toLocaleString() || 0}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Screenshots Gallery */}
          {screenshots.length > 0 && (
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" fontWeight="bold" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace" sx={{ fontSize: 20 }}>
                📸 Screenshots Gallery ({screenshots.length})
              </Typography>
              <ImageList cols={3} gap={16} sx={{ mb: 2 }}>
                {screenshots.map((screenshot, idx) => (
                  <ImageListItem key={idx} sx={{ cursor: 'pointer' }}>
                    <Box
                      sx={{
                        position: 'relative',
                        borderRadius: 2,
                        overflow: 'hidden',
                        border: '1px solid #2a2a28',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          transform: 'scale(1.02)',
                          borderColor: '#c8f55a',
                          '& .overlay': {
                            opacity: 1,
                          },
                        },
                      }}
                    >
                      <img
                        src={`/api/auth/screenshots/download/${screenshot.filename}`}
                        alt={`Screenshot ${idx + 1}`}
                        style={{
                          width: '100%',
                          height: 160,
                          objectFit: 'cover',
                          backgroundColor: '#111110',
                        }}
                        onError={(e) => {
                          e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="160" viewBox="0 0 200 160"%3E%3Crect width="200" height="160" fill="%231a1a18"/%3E%3Ctext x="100" y="80" text-anchor="middle" fill="%23888882" font-size="12"%3E📸 No Preview%3C/text%3E%3C/svg%3E';
                        }}
                      />
                      <Box
                        className="overlay"
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          bgcolor: 'rgba(0,0,0,0.7)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          opacity: 0,
                          transition: 'opacity 0.2s ease',
                        }}
                      >
                        <Tooltip title="View Full Screen">
                          <IconButton
                            onClick={() => handleViewImage(`/api/auth/screenshots/download/${screenshot.filename}`)}
                            sx={{ bgcolor: '#c8f55a', color: '#111', '&:hover': { bgcolor: '#c8f55a', opacity: 0.9 } }}
                          >
                            <ZoomInIcon />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Box>
                    <ImageListItemBar
                      title={screenshot.filename}
                      subtitle={new Date(screenshot.screenshotTime).toLocaleString()}
                      sx={{
                        '& .MuiImageListItemBar-title': {
                          fontSize: 11,
                          fontFamily: "'DM Mono', monospace",
                          color: '#c8f55a',
                        },
                        '& .MuiImageListItemBar-subtitle': {
                          fontSize: 10,
                          color: '#888882',
                        },
                      }}
                    />
                  </ImageListItem>
                ))}
              </ImageList>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid #2a2a28', gap: 2, bgcolor: '#111110' }}>
          <Button variant="contained" onClick={() => setOpenAnalyticsDialog(false)} sx={{ background: '#c8f55a', color: '#111' }}>Close Analytics</Button>
        </DialogActions>
      </Dialog>

      {/* Full Screen Image Viewer */}
      <Dialog
        open={openImageViewer}
        onClose={() => setOpenImageViewer(false)}
        maxWidth="xl"
        PaperProps={{
          sx: {
            bgcolor: 'transparent',
            boxShadow: 'none',
            maxWidth: '90vw',
            maxHeight: '90vh',
          },
        }}
      >
        <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
          <IconButton
            onClick={() => setOpenImageViewer(false)}
            sx={{
              position: 'absolute',
              top: -40,
              right: -40,
              color: '#fff',
              bgcolor: 'rgba(0,0,0,0.5)',
              '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' },
            }}
          >
            <CloseIcon />
          </IconButton>
          <img
            src={selectedImage}
            alt="Full Screen Screenshot"
            style={{
              maxWidth: '100%',
              maxHeight: '85vh',
              objectFit: 'contain',
              borderRadius: 8,
              border: '2px solid #c8f55a',
            }}
            onError={(e) => {
              e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"%3E%3Crect width="400" height="300" fill="%231a1a18"/%3E%3Ctext x="200" y="150" text-anchor="middle" fill="%23888882" font-size="16"%3E🖼️ Screenshot Preview Unavailable%3C/text%3E%3C/svg%3E';
            }}
          />
        </Box>
      </Dialog>

      {/* Reply Dialog */}
      <Dialog
        open={openReplyDialog}
        onClose={() => setOpenReplyDialog(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 4 } }}
      >
        <DialogTitle sx={{ bgcolor: '#111110', borderBottom: '1px solid #2a2a28', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" fontWeight={700} color="#f0ede8">Send Feedback</Typography>
          <IconButton onClick={() => setOpenReplyDialog(false)} sx={{ color: '#888882' }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 3, bgcolor: '#111110', borderRadius: 0, border: '1px solid #2a2a28' }}>
          <Box sx={{ mb: 3, p: 2, bgcolor: '#111110', borderRadius: 0, border: 'none' }}>
            <Typography variant="body2" color="#888882" sx={{mt: 2 }}>
              <strong style={{ color: '#c8f55a', marginTop: 2 }}>Assignment:</strong> {selectedAssignment?.title}<br />
              <strong style={{ color: '#5ab4ff', marginTop: 2 }}>Employee:</strong> {selectedAssignment?.employeeName}
            </Typography>
          </Box>
          
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel sx={{ color: '#888882' }}>Action</InputLabel>
            <Select
              defaultValue="approved"
              label="Action"
              sx={{ borderRadius: 2, color: '#f0ede8', bgcolor: '#111110' }}
            >
              <MenuItem value="approved">✅ Approve Assignment</MenuItem>
              <MenuItem value="rejected">❌ Reject - Request Changes</MenuItem>
            </Select>
          </FormControl>
          
          <PremiumTextField
            fullWidth
            multiline
            rows={5}
            label="Feedback Message"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Provide detailed feedback on the assignment..."
            autoFocus
          />
        </DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid #2a2a28', gap: 2, bgcolor:'#111110' }}>
          <Button onClick={() => setOpenReplyDialog(false)} sx={{ color: '#888882' }}>Cancel</Button>
          <Button variant="contained" onClick={handleSendReply} startIcon={<SendIcon />} sx={{ background: '#c8f55a', color: '#111' }}>
            Send Feedback
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ bgcolor: '#1a1a18', color: '#f0ede8', border: `1px solid ${snackbar.severity === 'success' ? '#c8f55a' : '#ff5a5a'}`, '& .MuiAlert-icon': { color: snackbar.severity === 'success' ? '#c8f55a' : '#ff5a5a' } }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default Reports;