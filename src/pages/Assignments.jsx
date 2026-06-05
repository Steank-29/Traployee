import React, { useState, useEffect } from 'react';
import {
  Box,
  ImageList,
  ImageListItem,
  ImageListItemBar,
  Dialog as ImageDialog,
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
  Backdrop,
  Divider,
  Stack,
  Badge,
  Fab,
  Modal,
  FormControl,
  InputLabel,
  Select,
  DialogContentText,
  Avatar,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Refresh as RefreshIcon,
  Search as SearchIcon,
  Assignment as AssignmentIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Pending as PendingIcon,
  Visibility as VisibilityIcon,
  PeopleAlt as PeopleAltIcon,
  TrendingUp as TrendingUpIcon,
  Close as CloseIcon,
  Update as UpdateIcon,
  CalendarToday as CalendarIcon,
  Person as PersonIcon,
  Warning as WarningIcon,
  Schedule as ScheduleIcon,
  Receipt as ReceiptIcon,
  Business as BusinessIcon,
  Badge as BadgeIcon,
  Image as ImageIcon,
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

const FloatingButton = styled(Fab)(({ theme }) => ({
  position: 'fixed',
  bottom: theme.spacing(4),
  right: theme.spacing(4),
  background: 'linear-gradient(135deg, #c8f55a 0%, #a8d540 100%)',
  color: '#111',
  width: 56,
  height: 56,
  boxShadow: '0 4px 20px rgba(200, 245, 90, 0.3)',
  '&:hover': {
    transform: 'scale(1.1)',
    boxShadow: '0 6px 24px rgba(200, 245, 90, 0.4)',
  },
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  zIndex: 1000,
}));

const DeleteDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    background: 'linear-gradient(135deg, #1a1a18 0%, #121210 100%)',
    border: '1px solid #ff5a5a',
    borderRadius: 24,
    boxShadow: '0 24px 48px rgba(255, 90, 90, 0.2)',
  },
}));

const PremiumTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    background: '#111110',
    transition: 'all 0.2s ease',
    '& fieldset': {
      borderColor: '#2a2a28',
      borderWidth: 1,
    },
    '&:hover fieldset': {
      borderColor: '#c8f55a',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#c8f55a',
      borderWidth: 2,
    },
  },
  '& .MuiInputLabel-root': {
    color: '#888882',
    '&.Mui-focused': {
      color: '#c8f55a',
    },
  },
  '& .MuiOutlinedInput-input': {
    color: '#f0ede8',
  },
}));

const StatusChip = styled(Chip)(({ theme, status }) => {
  const statusConfig = {
    'pending': { bg: '#ffb34020', color: '#ffb340' },
    'in_progress': { bg: '#5ab4ff20', color: '#5ab4ff' },
    'completed': { bg: '#5adf8c20', color: '#5adf8c' },
    'canceled': { bg: '#ff5a5a20', color: '#ff5a5a' },
    'not_finished': { bg: '#a877ff20', color: '#a877ff' },
    'received': { bg: '#c8f55a20', color: '#c8f55a' },
  };
  const config = statusConfig[status] || statusConfig.pending;
  return {
    background: config.bg,
    color: config.color,
    fontWeight: 600,
    fontFamily: "'DM Mono', monospace",
    fontSize: 11,
    height: 28,
  };
});

const PremiumButton = styled(Button)(({ theme }) => ({
  borderRadius: 12,
  padding: '10px 24px',
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 600,
  textTransform: 'none',
  transition: 'all 0.2s ease',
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
  minWidth: 120,
}));

const InfoValue = styled(Typography)(({ theme }) => ({
  fontSize: 14,
  color: '#f0ede8',
  fontWeight: 500,
  wordBreak: 'break-word',
  flex: 1,
}));

const Assignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [assignmentToDelete, setAssignmentToDelete] = useState(null);
  const [editingAssignment, setEditingAssignment] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState('dueDate');
  const [order, setOrder] = useState('asc');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [filterStatus, setFilterStatus] = useState('all');
  const [openViewModal, setOpenViewModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [openStatusDialog, setOpenStatusDialog] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [screenshots, setScreenshots] = useState([]);
  const [openImageViewer, setOpenImageViewer] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const [assignmentForm, setAssignmentForm] = useState({
    id: '',
    title: '',
    description: '',
    employeeId: '',
    employeeName: '',
    dueDate: '',
    status: 'pending',
  });

  const statusOptions = [
    { value: 'pending', label: 'Pending', color: '#ffb340' },
    { value: 'in_progress', label: 'In Progress', color: '#5ab4ff' },
    { value: 'completed', label: 'Completed', color: '#5adf8c' },
    { value: 'canceled', label: 'Canceled', color: '#ff5a5a' },
    { value: 'not_finished', label: 'Not Finished', color: '#a877ff' },
    { value: 'received', label: 'Received', color: '#c8f55a' },
  ];

  useEffect(() => {
    fetchAssignments();
    fetchEmployees();
  }, []);

  const fetchAssignments = async () => {
    setLoading(true);
    try {
      const response = await api.get('/auth/assignments');
      setAssignments(response.data || []);
    } catch (error) {
      console.error('Error fetching assignments:', error);
      showSnackbar('Failed to load assignments', 'error');
      setAssignments([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await api.get('/auth/employees');
      setEmployees(response.data || []);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const fetchEmployeeScreenshots = async (employeeId) => {
  try {
    const response = await api.get(`/auth/screenshots/employee/${employeeId}`);
    setScreenshots(response.data || []);
  } catch (error) {
    console.error('Error fetching screenshots:', error);
    // Mock screenshots for demo
    setScreenshots([
      { id: 1, filename: 'screenshot_1.png', filepath: '/path/to/screenshot1.png', screenshotTime: new Date().toISOString() },
      { id: 2, filename: 'screenshot_2.png', filepath: '/path/to/screenshot2.png', screenshotTime: new Date().toISOString() },
    ]);
  }
};

// Add this function to view image
const handleViewImage = (imageUrl) => {
  setSelectedImage(imageUrl);
  setOpenImageViewer(true);
};

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleOpenDialog = (assignment = null) => {
    if (assignment) {
      setEditingAssignment(assignment);
      setAssignmentForm({
        id: assignment.id,
        title: assignment.title,
        description: assignment.description || '',
        employeeId: assignment.employeeId,
        employeeName: assignment.employeeName,
        dueDate: assignment.dueDate,
        status: assignment.status,
      });
    } else {
      setEditingAssignment(null);
      setAssignmentForm({
        id: `ASS${String(assignments.length + 1).padStart(3, '0')}`,
        title: '',
        description: '',
        employeeId: '',
        employeeName: '',
        dueDate: '',
        status: 'pending',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingAssignment(null);
  };

  const handleSaveAssignment = async () => {
    if (!assignmentForm.title || !assignmentForm.employeeId || !assignmentForm.dueDate) {
      showSnackbar('Please fill in all required fields (Title, Employee, Due Date)', 'error');
      return;
    }

    const selectedEmployee = employees.find(emp => emp.id === assignmentForm.employeeId);
    const assignmentData = {
      ...assignmentForm,
      employeeName: selectedEmployee?.name || '',
    };

    try {
      if (editingAssignment) {
        await api.put(`/auth/assignments/${editingAssignment.id}`, assignmentData);
        showSnackbar('Assignment updated successfully');
      } else {
        await api.post('/auth/assignments', assignmentData);
        showSnackbar('Assignment created successfully');
      }
      handleCloseDialog();
      fetchAssignments();
    } catch (error) {
      console.error('Error saving assignment:', error);
      showSnackbar(error.response?.data?.message || 'Failed to save assignment', 'error');
    }
  };

  const handleDeleteClick = (assignment) => {
    setAssignmentToDelete(assignment);
    setOpenDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
    if (assignmentToDelete) {
      try {
        await api.delete(`/auth/assignments/${assignmentToDelete.id}`);
        showSnackbar('Assignment deleted successfully');
        setOpenDeleteDialog(false);
        setAssignmentToDelete(null);
        await fetchAssignments();
      } catch (error) {
        console.error('Delete error:', error);
        showSnackbar('Failed to delete assignment', 'error');
        setOpenDeleteDialog(false);
        setAssignmentToDelete(null);
      }
    }
  };

  const handleOpenStatusDialog = (assignment) => {
    setSelectedAssignment(assignment);
    setNewStatus(assignment.status);
    setOpenStatusDialog(true);
  };

  const handleStatusChange = async () => {
    if (selectedAssignment && newStatus) {
      try {
        await api.put(`/auth/assignments/${selectedAssignment.id}/status`, { status: newStatus });
        showSnackbar(`Assignment status updated to ${newStatus}`);
        setOpenStatusDialog(false);
        setSelectedAssignment(null);
        await fetchAssignments();
      } catch (error) {
        console.error('Status update error:', error);
        showSnackbar('Failed to update status', 'error');
      }
    }
  };

  const handleViewAssignment = (assignment) => {
    setSelectedAssignment(assignment);
    setOpenViewModal(true);
  };

  const handleSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const filteredAssignments = assignments.filter((ass) => {
    const matchesSearch = 
      ass.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ass.employeeName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ass.id?.toLowerCase().includes(searchTerm);
    
    const matchesStatus = filterStatus === 'all' || ass.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const sortedAssignments = [...filteredAssignments].sort((a, b) => {
    let aValue = a[orderBy];
    let bValue = b[orderBy];
    if (order === 'asc') return aValue > bValue ? 1 : -1;
    return aValue < bValue ? 1 : -1;
  });

  const paginatedAssignments = sortedAssignments.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const stats = {
    total: assignments.length,
    pending: assignments.filter(a => a.status === 'pending').length,
    inProgress: assignments.filter(a => a.status === 'in_progress').length,
    completed: assignments.filter(a => a.status === 'completed' || a.status === 'received').length,
  };

  const statCards = [
    { title: 'Total Assignments', value: stats.total, icon: <AssignmentIcon sx={{ fontSize: 32 }} />, color: '#c8f55a', trend: '+12%' },
    { title: 'In Progress', value: stats.inProgress, icon: <PendingIcon sx={{ fontSize: 32 }} />, color: '#5ab4ff', trend: '+5%' },
    { title: 'Pending', value: stats.pending, icon: <ScheduleIcon sx={{ fontSize: 32 }} />, color: '#ffb340', trend: '+3%' },
    { title: 'Completed', value: stats.completed, icon: <CheckCircleIcon sx={{ fontSize: 32 }} />, color: '#5adf8c', trend: '+8%' },
  ];

  const formatValue = (value) => {
    return value && value !== '' ? value : 'N/A';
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
      {/* Header Section */}
      <HeaderSection>
        <TitleSection>
          <MainTitle>
            Assignment Management
            <Badge badgeContent={stats.total} sx={{ ml: 2, '& .MuiBadge-badge': { bgcolor: '#c8f55a', color: '#111', fontSize: 14 } }} />
          </MainTitle>
          <Subtitle>Manage employee assignments • Track progress • Update status</Subtitle>
        </TitleSection>
        <Stack direction="row" spacing={2}>
          <PremiumButton
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
            sx={{ background: 'linear-gradient(135deg, #c8f55a, #a8d540)', color: '#111' }}
          >
            New Assignment
          </PremiumButton>
        </Stack>
      </HeaderSection>

      {/* Stats Cards */}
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

      {/* Filters and Search */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
        <Paper sx={{ p: 2, bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 3, width: '50%' }}>
          <Grid container spacing={2} alignItems="center">
            <Grid>
              <PremiumTextField
                fullWidth
                placeholder="Search by title, employee, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{ '& .MuiOutlinedInput-root': { height: 46 }, width: "300px" }}
                InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: '#4a4a47' }} /></InputAdornment> }}
              />
            </Grid>
            <Grid>
              <Stack direction="row" spacing={1} alignItems="center">
                <FormControl fullWidth size="small">
                  <Select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    sx={{ borderRadius: 2, height: 46, width: 180, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#2a2a28' }, '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#c8f55a' }, color: '#f0ede8' }}
                  >
                    <MenuItem value="all">All Status</MenuItem>
                    {statusOptions.map(opt => (<MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>))}
                  </Select>
                </FormControl>
                <Tooltip title="Refresh">
                  <IconButton onClick={fetchAssignments} sx={{ background: 'linear-gradient(135deg, #c8f55a, #a8d540)', color: '#111', width: 44, height: 44, '&:hover': { opacity: 0.88, transform: 'scale(1.05)' }, transition: 'all 0.2s ease' }}>
                    <RefreshIcon />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Grid>
          </Grid>
        </Paper>
      </Box>

      {/* Assignments Table */}
      <GlassTable>
        <Table>
          <TableHead>
            <StyledTableRow sx={{ bgcolor: '#111110' }}>
              <StyledTableCell><TableSortLabel active={orderBy === 'id'} direction={order} onClick={() => handleSort('id')} sx={{ color: '#f0ede8', fontWeight: 600 }}>ID</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'title'} direction={order} onClick={() => handleSort('title')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Title</TableSortLabel></StyledTableCell>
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
                    <PremiumButton variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenDialog()} sx={{ background: '#c8f55a', color: '#111' }}>Create your first assignment</PremiumButton>
                  </Box>
                </StyledTableCell>
              </StyledTableRow>
            ) : (
              paginatedAssignments.map((assignment, index) => (
                <Grow in key={assignment.id} timeout={300 + index * 50}>
                  <StyledTableRow>
                    <StyledTableCell><Chip label={`#${assignment.id}`} size="small" sx={{ bgcolor: '#2a2a28', color: '#c8f55a', fontFamily: "'DM Mono', monospace" }} /></StyledTableCell>
                    <StyledTableCell><Typography fontWeight={500} color="#f0ede8">{assignment.title}</Typography></StyledTableCell>
                    <StyledTableCell><Typography color="#f0ede8">{assignment.employeeName}</Typography></StyledTableCell>
                    <StyledTableCell><Box display="flex" alignItems="center" gap={1}><CalendarIcon sx={{ fontSize: 14, color: '#4a4a47' }} /><Typography color="#888882">{assignment.dueDate}</Typography></Box></StyledTableCell>
                    <StyledTableCell><StatusChip label={assignment.status?.replace('_', ' ').toUpperCase()} status={assignment.status} /></StyledTableCell>
                    <StyledTableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <Tooltip title="View Details"><IconButton size="small" onClick={() => handleViewAssignment(assignment)} sx={{ color: '#5ab4ff' }}><VisibilityIcon fontSize="small" /></IconButton></Tooltip>
                        <Tooltip title="Change Status"><IconButton size="small" onClick={() => handleOpenStatusDialog(assignment)} sx={{ color: '#c8f55a' }}><UpdateIcon fontSize="small" /></IconButton></Tooltip>
                        <Tooltip title="Edit"><IconButton size="small" onClick={() => handleOpenDialog(assignment)} sx={{ color: '#5adf8c' }}><EditIcon fontSize="small" /></IconButton></Tooltip>
                        <Tooltip title="Delete"><IconButton size="small" onClick={() => handleDeleteClick(assignment)} sx={{ color: '#ff5a5a' }}><DeleteIcon fontSize="small" /></IconButton></Tooltip>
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

      {/* Floating Action Button */}
      <FloatingButton onClick={() => handleOpenDialog()}><AddIcon /></FloatingButton>

      {/* Assignment Form Modal */}
      <Modal open={openDialog} onClose={handleCloseDialog} closeAfterTransition BackdropComponent={Backdrop} BackdropProps={{ timeout: 500 }}>
        <Fade in={openDialog}>
          <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '90%', maxWidth: 700, bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 4, boxShadow: '0 24px 48px rgba(0, 0, 0, 0.5)', maxHeight: '85vh', overflow: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
            <Box sx={{ p: 6, background: "black", borderBottom: '1px solid #2a2a28', position: 'sticky', top: 0, zIndex: 1 }}>
              <Box display="flex" justifyContent="center" alignItems="center">
                <Box textAlign="center">
                  <Typography variant="h4" sx={{ textTransform: "uppercase", textDecoration: "underline", textDecorationColor: "#c8f55a", textDecorationThickness: "2px", textUnderlineOffset: "12px" }} fontWeight="bold" color="#f0ede8" fontFamily="'Syne', sans-serif">
                    {editingAssignment ? 'EDIT ASSIGNMENT' : 'NEW ASSIGNMENT'}
                  </Typography>
                  <Typography variant="caption" color="#888882" sx={{ display: 'block', mt: 2 }}>
                    {editingAssignment ? 'Update assignment information' : 'Fill in the details to create a new assignment'}
                  </Typography>
                </Box>
              </Box>
            </Box>
            <Box sx={{ p: 3 }}>
              <InfoRow><InfoLabel>Assignment ID</InfoLabel><InfoValue><PremiumTextField fullWidth value={assignmentForm.id} disabled size="small" /></InfoValue></InfoRow>
              <InfoRow><InfoLabel>Title *</InfoLabel><InfoValue><PremiumTextField fullWidth value={assignmentForm.title} onChange={(e) => setAssignmentForm({ ...assignmentForm, title: e.target.value })} required placeholder="e.g., Complete Q1 Report" size="small" /></InfoValue></InfoRow>
              <InfoRow><InfoLabel>Description</InfoLabel><InfoValue><PremiumTextField fullWidth multiline rows={3} value={assignmentForm.description} onChange={(e) => setAssignmentForm({ ...assignmentForm, description: e.target.value })} placeholder="Detailed description of the assignment..." size="small" /></InfoValue></InfoRow>
              <InfoRow><InfoLabel>Assign to *</InfoLabel><InfoValue><FormControl fullWidth><Select value={assignmentForm.employeeId} onChange={(e) => setAssignmentForm({ ...assignmentForm, employeeId: e.target.value })} sx={{ borderRadius: 2, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#2a2a28' }, color: '#f0ede8', bgcolor: '#111110', height: 40 }}><MenuItem value="">Select Employee</MenuItem>{employees.map(emp => (<MenuItem key={emp.id} value={emp.id}>{emp.name} ({emp.department})</MenuItem>))}</Select></FormControl></InfoValue></InfoRow>
              <InfoRow><InfoLabel>Due Date *</InfoLabel><InfoValue><PremiumTextField fullWidth type="date" value={assignmentForm.dueDate} onChange={(e) => setAssignmentForm({ ...assignmentForm, dueDate: e.target.value })} InputLabelProps={{ shrink: true }} size="small" /></InfoValue></InfoRow>
            </Box>
            <DialogActions sx={{ p: 3, borderTop: '1px solid #2a2a28', gap: 2 }}><Button onClick={handleCloseDialog} sx={{ color: '#888882' }}>Cancel</Button><Button variant="contained" onClick={handleSaveAssignment} sx={{ background: '#c8f55a', color: '#111' }}>{editingAssignment ? 'Update' : 'Create'}</Button></DialogActions>
          </Box>
        </Fade>
      </Modal>

      {/* View Assignment Modal */}
      <Modal open={openViewModal} onClose={() => setOpenViewModal(false)} closeAfterTransition BackdropComponent={Backdrop}>
        <Fade in={openViewModal}>
          <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '90%', maxWidth: 700, bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 4, boxShadow: 24, maxHeight: '85vh', overflow: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
            {selectedAssignment && (
              <>
                <Box sx={{ p: 6, background: "black", borderBottom: '1px solid #2a2a28', position: 'sticky', top: 0, zIndex: 1 }}>
                  <Box display="flex" justifyContent="center" alignItems="center">
                    <Typography variant="h4" sx={{ textTransform: "uppercase", textDecoration: "underline", textDecorationColor: "#c8f55a", textDecorationThickness: "2px", textUnderlineOffset: "12px" }} fontWeight="bold" color="#f0ede8" fontFamily="'Syne', sans-serif">{selectedAssignment.title}</Typography>
                  </Box>
                </Box>
                <Box sx={{ p: 3 }}>
                  <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 3 }}>
                    <Chip icon={<BadgeIcon />} label={`ID: ${formatValue(selectedAssignment.id)}`} size="small" sx={{ bgcolor: '#2a2a28', color: '#c8f55a' }} />
                    <Chip icon={<PersonIcon />} label={formatValue(selectedAssignment.employeeName)} size="small" sx={{ bgcolor: '#2a2a28', color: '#5ab4ff' }} />
                    <Chip icon={<CalendarIcon />} label={`Due: ${formatValue(selectedAssignment.dueDate)}`} size="small" sx={{ bgcolor: '#2a2a28', color: '#ffb340' }} />
                    <StatusChip label={selectedAssignment.status?.toUpperCase()} status={selectedAssignment.status} />
                  </Stack>
                  <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />
                  <Typography variant="subtitle2" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace">DESCRIPTION</Typography>
                  <InfoRow><InfoValue>{selectedAssignment.description || 'No description provided.'}</InfoValue></InfoRow>
                </Box>
              </>
            )}
          </Box>
        </Fade>
      </Modal>

      {/* Status Change Dialog */}
      <Dialog open={openStatusDialog} onClose={() => setOpenStatusDialog(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 4 } }}>
        <DialogTitle sx={{ bgcolor: '#000000', borderBottom: '1px solid #2a2a28' }}><Typography variant="h6" fontWeight={700} color="#f0ede8">Update Assignment Status</Typography></DialogTitle>
        <DialogContent sx={{ p: 3 , bgcolor:"#292929" }}>
          <Typography variant="body2" color="#888882" sx={{mb:2, mt:2}} mb={2}>Assignment: <strong style={{ color: '#c8f55a' }}>{selectedAssignment?.title}</strong></Typography>
          <FormControl fullWidth><InputLabel sx={{ color: '#888882' }}>New Status</InputLabel>
            <Select value={newStatus} onChange={(e) => setNewStatus(e.target.value)} label="New Status" sx={{ borderRadius: 2, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#ffffff' }, color: '#f0ede8',  }}>
              {statusOptions.map(opt => (<MenuItem sx={{bgcolor:"transparent"}} key={opt.value} value={opt.value}><Box display="flex" alignItems="center" gap={1}><Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: opt.color }} />{opt.label}</Box></MenuItem>))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid #2a2a28', gap: 2, bgcolor:"black"  }}><Button onClick={() => setOpenStatusDialog(false)} sx={{ color: '#888882' }}>Cancel</Button><Button variant="contained" onClick={handleStatusChange} sx={{ background: '#c8f55a', color: '#111' }}>Update Status</Button></DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <DeleteDialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ p: 3, bgcolor: '#111110', borderBottom: '1px solid #ff5a5a' }}><Box display="flex" alignItems="center" gap={1}><DeleteIcon sx={{ color: '#ff5a5a' }} /><Typography variant="h6" fontWeight={700} color="#f0ede8">Delete Assignment</Typography></Box></DialogTitle>
        <DialogContent sx={{ p: 3 }}><DialogContentText sx={{ color: '#888882', textAlign: 'center', py: 2 }}>Are you sure you want to delete assignment <strong style={{ color: '#ff5a5a' }}>"{assignmentToDelete?.title}"</strong>?<br /><span style={{ fontSize: 12 }}>This action cannot be undone.</span></DialogContentText></DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid #2a2a28', gap: 2 }}><Button onClick={() => setOpenDeleteDialog(false)} sx={{ color: '#888882' }}>Cancel</Button><Button variant="contained" onClick={handleDeleteConfirm} sx={{ background: '#ff5a5a', color: '#fff' }}>Delete</Button></DialogActions>
      </DeleteDialog>

      {/* Snackbar */}
      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ bgcolor: '#1a1a18', color: '#f0ede8', border: `1px solid ${snackbar.severity === 'success' ? '#c8f55a' : '#ff5a5a'}`, '& .MuiAlert-icon': { color: snackbar.severity === 'success' ? '#c8f55a' : '#ff5a5a' } }}>{snackbar.message}</Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default Assignments;