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
  LinearProgress,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Refresh as RefreshIcon,
  Search as SearchIcon,
  Send as SendIcon,
  Email as EmailIcon,
  AttachFile as AttachFileIcon,
  Close as CloseIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Visibility as VisibilityIcon,
  PeopleAlt as PeopleAltIcon,
  TrendingUp as TrendingUpIcon,
  Reply as ReplyIcon,
  Markunread as MarkunreadIcon,
  MarkEmailRead as MarkEmailReadIcon,
  Schedule as ScheduleIcon,
  InsertDriveFile as FileIcon,
  PictureAsPdf as PdfIcon,
  Description as DocIcon,
  Image as ImageIcon,
  Download as DownloadIcon,
  FilterList as FilterListIcon,
  Badge as BadgeIcon,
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
    'sent': { bg: '#5adf8c20', color: '#5adf8c' },
    'delivered': { bg: '#5ab4ff20', color: '#5ab4ff' },
    'read': { bg: '#c8f55a20', color: '#c8f55a' },
    'replied': { bg: '#a877ff20', color: '#a877ff' },
    'pending': { bg: '#ffb34020', color: '#ffb340' },
  };
  const config = statusConfig[status] || statusConfig.sent;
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

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [openViewDialog, setOpenViewDialog] = useState(false);
  const [openReplyDialog, setOpenReplyDialog] = useState(false);
  const [messageToDelete, setMessageToDelete] = useState(null);
  const [editingMessage, setEditingMessage] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState('sentDate');
  const [order, setOrder] = useState('desc');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileName, setFileName] = useState('');

  const [messageForm, setMessageForm] = useState({
    id: '',
    employeeId: '',
    employeeName: '',
    title: '',
    subject: '',
    content: '',
    attachment: '',
    attachmentType: '',
    replyByDate: '',
    sentDate: '',
    status: 'sent',
    isRead: false,
  });

  const statusOptions = [
    { value: 'sent', label: 'Sent', color: '#5adf8c' },
    { value: 'delivered', label: 'Delivered', color: '#5ab4ff' },
    { value: 'read', label: 'Read', color: '#c8f55a' },
    { value: 'replied', label: 'Replied', color: '#a877ff' },
    { value: 'pending', label: 'Pending', color: '#ffb340' },
  ];

  useEffect(() => {
    fetchMessages();
    fetchEmployees();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const response = await api.get('/auth/messages');
      setMessages(response.data || []);
    } catch (error) {
      console.error('Error fetching messages:', error);
      // Mock data for demo
      
      setMessages(mockMessages);
      showSnackbar('Using demo data. Backend not connected.', 'info');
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
      const mockEmployees = [
        { id: 'EMP001', name: 'John Doe', department: 'Engineering' },
        { id: 'EMP002', name: 'Jane Smith', department: 'Sales' },
        { id: 'EMP003', name: 'Mike Johnson', department: 'Marketing' },
      ];
      setEmployees(mockEmployees);
    }
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

const handleFileChange = (event) => {
  const file = event.target.files[0];
  if (file) {
    setSelectedFile(file);  // Store the actual file object
    setFileName(file.name);
    const fileType = file.name.split('.').pop().toLowerCase();
    let attachmentType = 'other';
    if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(fileType)) attachmentType = 'image';
    else if (fileType === 'pdf') attachmentType = 'pdf';
    else if (['doc', 'docx'].includes(fileType)) attachmentType = 'doc';
    else if (['xls', 'xlsx'].includes(fileType)) attachmentType = 'excel';
    else if (['html', 'htm'].includes(fileType)) attachmentType = 'html';
    
    // Only store the name in form, not the file
    setMessageForm({ ...messageForm, attachment: file.name, attachmentType });
  }
};

  const handleOpenDialog = (message = null) => {
    setSelectedFile(null);  // Clear any previous file
    setFileName('');        // Clear filename
    if (message) {
      setEditingMessage(message);
      setMessageForm({
        id: message.id,
        employeeId: message.employeeId,
        employeeName: message.employeeName,
        title: message.title,
        subject: message.subject,
        content: message.content,
        attachment: message.attachment,
        attachmentType: message.attachmentType,
        replyByDate: message.replyByDate,
        sentDate: message.sentDate,
        status: message.status,
        isRead: message.isRead,
      });
    } else {
      setEditingMessage(null);
      setMessageForm({
        id: `MSG${String(messages.length + 1).padStart(3, '0')}`,
        employeeId: '',
        employeeName: '',
        title: '',
        subject: '',
        content: '',
        attachment: '',
        attachmentType: '',
        replyByDate: '',
        sentDate: new Date().toISOString().split('T')[0],
        status: 'sent',
        isRead: false,
      });
      setSelectedFile(null);
      setFileName('');
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingMessage(null);
    setSelectedFile(null);
    setFileName('');
  };

const handleSaveMessage = async () => {
  if (!messageForm.employeeId || !messageForm.title || !messageForm.subject || !messageForm.content) {
    showSnackbar('Please fill in all required fields (Employee, Title, Subject, Content)', 'error');
    return;
  }

  const selectedEmployee = employees.find(emp => emp.id === messageForm.employeeId);
  
  // Create FormData to send both JSON and file
  const formData = new FormData();
  
  // Prepare message data as JSON
  const messageData = {
    id: messageForm.id,
    employeeId: messageForm.employeeId,
    employeeName: selectedEmployee?.name || '',
    title: messageForm.title,
    subject: messageForm.subject,
    content: messageForm.content,
    attachment: messageForm.attachment,
    attachmentType: messageForm.attachmentType,
    replyByDate: messageForm.replyByDate,
    sentDate: messageForm.sentDate,
    status: messageForm.status,
    isRead: messageForm.isRead,
  };
  
  // Add message as JSON blob
  formData.append('message', new Blob([JSON.stringify(messageData)], { type: 'application/json' }));
  
  // Add file if selected
  if (selectedFile) {
    formData.append('file', selectedFile);
  }

  try {
    if (editingMessage) {
      // CHANGE THIS URL - add /upload
      await api.put(`/auth/messages/upload/${editingMessage.id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      showSnackbar('Message updated successfully');
    } else {
      // CHANGE THIS URL - add /upload
      await api.post('/auth/messages/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      showSnackbar('Message sent successfully');
    }
    handleCloseDialog();
    fetchMessages();
  } catch (error) {
    console.error('Error saving message:', error);
    showSnackbar(error.response?.data?.message || 'Failed to save message', 'error');
  }
};

  const handleDeleteClick = (message) => {
    setMessageToDelete(message);
    setOpenDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
    if (messageToDelete) {
      try {
        await api.delete(`/auth/messages/${messageToDelete.id}`);
        showSnackbar('Message deleted successfully');
        fetchMessages();
      } catch (error) {
        console.error('Delete error:', error);
        const updated = messages.filter(m => m.id !== messageToDelete.id);
        setMessages(updated);
        showSnackbar('Message deleted (Demo Mode)', 'success');
      } finally {
        setOpenDeleteDialog(false);
        setMessageToDelete(null);
      }
    }
  };

  const handleViewMessage = (message) => {
    setSelectedMessage(message);
    setOpenViewDialog(true);
    // Mark as read
    if (!message.isRead) {
      const updated = messages.map(m => 
        m.id === message.id ? { ...m, isRead: true, status: 'read' } : m
      );
      setMessages(updated);
    }
  };

  const handleOpenReplyDialog = (message) => {
    setSelectedMessage(message);
    setReplyText('');
    setOpenReplyDialog(true);
  };

  const handleSendReply = async () => {
    if (!replyText.trim()) {
      showSnackbar('Please enter a reply message', 'error');
      return;
    }

    try {
      await api.post(`/auth/messages/${selectedMessage.id}/reply`, { reply: replyText });
      showSnackbar('Reply sent successfully');
      setOpenReplyDialog(false);
      fetchMessages();
    } catch (error) {
      console.error('Reply error:', error);
      const updated = messages.map(m => 
        m.id === selectedMessage.id ? { ...m, status: 'replied' } : m
      );
      setMessages(updated);
      showSnackbar('Reply sent (Demo Mode)', 'success');
      setOpenReplyDialog(false);
    }
  };

  const handleSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const getFileIcon = (type) => {
    switch(type) {
      case 'pdf': return <PdfIcon sx={{ fontSize: 16 }} />;
      case 'doc': return <DocIcon sx={{ fontSize: 16 }} />;
      case 'image': return <ImageIcon sx={{ fontSize: 16 }} />;
      case 'excel': return <FileIcon sx={{ fontSize: 16 }} />;
      default: return <AttachFileIcon sx={{ fontSize: 16 }} />;
    }
  };

  const filteredMessages = messages.filter((msg) => {
    const matchesSearch = 
      msg.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.employeeName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.id?.toLowerCase().includes(searchTerm);
    
    const matchesStatus = filterStatus === 'all' || msg.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const sortedMessages = [...filteredMessages].sort((a, b) => {
    let aVal = a[orderBy];
    let bVal = b[orderBy];
    if (order === 'asc') return aVal > bVal ? 1 : -1;
    return aVal < bVal ? 1 : -1;
  });

  const paginatedMessages = sortedMessages.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const stats = {
    total: messages.length,
    sent: messages.filter(m => m.status === 'sent').length,
    delivered: messages.filter(m => m.status === 'delivered').length,
    read: messages.filter(m => m.status === 'read').length,
    replied: messages.filter(m => m.status === 'replied').length,
    pending: messages.filter(m => m.status === 'pending').length,
    unread: messages.filter(m => !m.isRead).length,
  };

  const statCards = [
    { title: 'Total Messages', value: stats.total, icon: <EmailIcon sx={{ fontSize: 32 }} />, color: '#c8f55a', trend: '+12%' },
    { title: 'Unread', value: stats.unread, icon: <MarkunreadIcon sx={{ fontSize: 32 }} />, color: '#ffb340', trend: '+3%' },
    { title: 'Replied', value: stats.replied, icon: <ReplyIcon sx={{ fontSize: 32 }} />, color: '#a877ff', trend: '+8%' },
    { title: 'Read', value: stats.read, icon: <MarkEmailReadIcon sx={{ fontSize: 32 }} />, color: '#5adf8c', trend: '+15%' },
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
            Messages
            <Badge badgeContent={stats.unread} sx={{ ml: 2, '& .MuiBadge-badge': { bgcolor: '#ffb340', color: '#111', fontSize: 14 } }} />
          </MainTitle>
          <Subtitle>Send and manage messages to employees • Track replies • {stats.unread} unread messages</Subtitle>
        </TitleSection>
        <Stack direction="row" spacing={2}>
          <PremiumButton
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
            sx={{ background: 'linear-gradient(135deg, #c8f55a, #a8d540)', color: '#111' }}
          >
            New Message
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
                    <Typography variant="caption" color="#888882">vs last week</Typography>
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
                placeholder="Search by title, employee, subject, or ID..."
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
                  <IconButton onClick={fetchMessages} sx={{ background: 'linear-gradient(135deg, #c8f55a, #a8d540)', color: '#111', width: 44, height: 44, '&:hover': { opacity: 0.88, transform: 'scale(1.05)' }, transition: 'all 0.2s ease' }}>
                    <RefreshIcon />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Grid>
          </Grid>
        </Paper>
      </Box>

      {/* Messages Table */}
      <GlassTable>
        <Table>
          <TableHead>
            <StyledTableRow sx={{ bgcolor: '#111110' }}>
              <StyledTableCell><TableSortLabel active={orderBy === 'id'} direction={order} onClick={() => handleSort('id')} sx={{ color: '#f0ede8', fontWeight: 600 }}>ID</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'employeeName'} direction={order} onClick={() => handleSort('employeeName')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Employee</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'title'} direction={order} onClick={() => handleSort('title')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Title</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'subject'} direction={order} onClick={() => handleSort('subject')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Subject</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'sentDate'} direction={order} onClick={() => handleSort('sentDate')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Sent Date</TableSortLabel></StyledTableCell>
              <StyledTableCell><TableSortLabel active={orderBy === 'status'} direction={order} onClick={() => handleSort('status')} sx={{ color: '#f0ede8', fontWeight: 600 }}>Status</TableSortLabel></StyledTableCell>
              <StyledTableCell align="center">Actions</StyledTableCell>
            </StyledTableRow>
          </TableHead>
          <TableBody>
            {paginatedMessages.length === 0 ? (
              <StyledTableRow>
                <StyledTableCell colSpan={7} align="center" sx={{ py: 8 }}>
                  <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
                    <EmailIcon sx={{ fontSize: 64, color: '#4a4a47' }} />
                    <Typography color="#888882">No messages found</Typography>
                    <PremiumButton variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenDialog()} sx={{ background: '#c8f55a', color: '#111' }}>Send your first message</PremiumButton>
                  </Box>
                </StyledTableCell>
              </StyledTableRow>
            ) : (
              paginatedMessages.map((message, index) => (
                <Grow in key={message.id} timeout={300 + index * 50}>
                  <StyledTableRow sx={{ opacity: message.isRead ? 0.7 : 1 }}>
                    <StyledTableCell><Chip label={`#${message.id}`} size="small" sx={{ bgcolor: '#2a2a28', color: '#c8f55a', fontFamily: "'DM Mono', monospace" }} /></StyledTableCell>
                    <StyledTableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Avatar sx={{ width: 28, height: 28, bgcolor: alpha('#c8f55a', 0.2), color: '#c8f55a', fontSize: 12 }}><PersonIcon sx={{ fontSize: 14 }} /></Avatar>
                        <Typography color="#f0ede8">{message.employeeName}</Typography>
                        {!message.isRead && <Chip label="New" size="small" sx={{ bgcolor: '#ffb340', color: '#111', height: 20, fontSize: 9 }} />}
                      </Box>
                    </StyledTableCell>
                    <StyledTableCell><Typography fontWeight={!message.isRead ? 600 : 400} color="#f0ede8">{message.title}</Typography></StyledTableCell>
                    <StyledTableCell><Typography variant="body2" color="#888882" noWrap sx={{ maxWidth: 200 }}>{message.subject}</Typography></StyledTableCell>
                    <StyledTableCell><Box display="flex" alignItems="center" gap={1}><CalendarIcon sx={{ fontSize: 14, color: '#4a4a47' }} /><Typography color="#888882">{message.sentDate}</Typography></Box></StyledTableCell>
                    <StyledTableCell><StatusChip label={message.status?.toUpperCase()} status={message.status} /></StyledTableCell>
                    <StyledTableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <Tooltip title="View Details"><IconButton size="small" onClick={() => handleViewMessage(message)} sx={{ color: '#5ab4ff' }}><VisibilityIcon fontSize="small" /></IconButton></Tooltip>
                        <Tooltip title="Reply"><IconButton size="small" onClick={() => handleOpenReplyDialog(message)} sx={{ color: '#c8f55a' }}><ReplyIcon fontSize="small" /></IconButton></Tooltip>
                        <Tooltip title="Edit"><IconButton size="small" onClick={() => handleOpenDialog(message)} sx={{ color: '#5adf8c' }}><EditIcon fontSize="small" /></IconButton></Tooltip>
                        <Tooltip title="Delete"><IconButton size="small" onClick={() => handleDeleteClick(message)} sx={{ color: '#ff5a5a' }}><DeleteIcon fontSize="small" /></IconButton></Tooltip>
                      </Stack>
                    </StyledTableCell>
                  </StyledTableRow>
                </Grow>
              ))
            )}
          </TableBody>
        </Table>
        <TablePagination rowsPerPageOptions={[5, 10, 25, 50]} component="div" count={filteredMessages.length} rowsPerPage={rowsPerPage} page={page} onPageChange={(e, p) => setPage(p)} onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }} sx={{ color: '#f0ede8', borderTop: '1px solid #2a2a28', '& .MuiTablePagination-selectIcon': { color: '#888882' }, '& .MuiIconButton-root': { color: '#888882' } }} />
      </GlassTable>

      {/* Floating Action Button */}
      <FloatingButton onClick={() => handleOpenDialog()}><AddIcon /></FloatingButton>

      {/* Message Form Modal */}
      <Modal open={openDialog} onClose={handleCloseDialog} closeAfterTransition BackdropComponent={Backdrop} BackdropProps={{ timeout: 500 }}>
        <Fade in={openDialog}>
          <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '90%', maxWidth: 700, bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 4, boxShadow: '0 24px 48px rgba(0, 0, 0, 0.5)', maxHeight: '85vh', overflow: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
            <Box sx={{ p: 6, background: "black", borderBottom: '1px solid #2a2a28', position: 'sticky', top: 0, zIndex: 1 }}>
              <Box display="flex" justifyContent="center" alignItems="center">
                <Box textAlign="center">
                  <Typography variant="h4" sx={{ textTransform: "uppercase", textDecoration: "underline", textDecorationColor: "#c8f55a", textDecorationThickness: "2px", textUnderlineOffset: "12px" }} fontWeight="bold" color="#f0ede8" fontFamily="'Syne', sans-serif">
                    {editingMessage ? 'EDIT MESSAGE' : 'NEW MESSAGE'}
                  </Typography>
                  <Typography variant="caption" color="#888882" sx={{ display: 'block', mt: 2 }}>
                    {editingMessage ? 'Update message information' : 'Compose a new message to an employee'}
                  </Typography>
                </Box>
              </Box>
            </Box>
            <Box sx={{ p: 3 }}>
              <InfoRow><InfoLabel>Message ID</InfoLabel><InfoValue><PremiumTextField fullWidth value={messageForm.id} disabled size="small" /></InfoValue></InfoRow>
              <InfoRow><InfoLabel>Select Employee *</InfoLabel><InfoValue><FormControl fullWidth><Select value={messageForm.employeeId} onChange={(e) => setMessageForm({ ...messageForm, employeeId: e.target.value })} sx={{ borderRadius: 2, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#2a2a28' }, color: '#f0ede8', bgcolor: '#111110', height: 40 }}><MenuItem value="">Select Employee</MenuItem>{employees.map(emp => (<MenuItem key={emp.id} value={emp.id}>{emp.name} ({emp.department})</MenuItem>))}</Select></FormControl></InfoValue></InfoRow>
              <InfoRow><InfoLabel>Title *</InfoLabel><InfoValue><PremiumTextField fullWidth value={messageForm.title} onChange={(e) => setMessageForm({ ...messageForm, title: e.target.value })} required placeholder="e.g., Project Update" size="small" /></InfoValue></InfoRow>
              <InfoRow><InfoLabel>Subject *</InfoLabel><InfoValue><PremiumTextField fullWidth value={messageForm.subject} onChange={(e) => setMessageForm({ ...messageForm, subject: e.target.value })} required placeholder="Brief subject line" size="small" /></InfoValue></InfoRow>
              <InfoRow><InfoLabel>Content *</InfoLabel><InfoValue><PremiumTextField fullWidth multiline rows={4} value={messageForm.content} onChange={(e) => setMessageForm({ ...messageForm, content: e.target.value })} required placeholder="Write your message here..." size="small" /></InfoValue></InfoRow>
              <InfoRow><InfoLabel>Attachment</InfoLabel><InfoValue><Button component="label" variant="outlined" startIcon={<AttachFileIcon />} sx={{ borderColor: '#2a2a28', color: '#888882' }}><input type="file" hidden onChange={handleFileChange} accept=".pdf,.doc,.docx,.xls,.xlsx,.html,.jpg,.jpeg,.png,.gif" />{fileName || 'Choose File'}</Button>{fileName && <Typography variant="caption" color="#888882" sx={{ ml: 1 }}>{getFileIcon(messageForm.attachmentType)} {fileName}</Typography>}</InfoValue></InfoRow>
              <InfoRow><InfoLabel>Reply By Date</InfoLabel><InfoValue><PremiumTextField fullWidth type="date" value={messageForm.replyByDate} onChange={(e) => setMessageForm({ ...messageForm, replyByDate: e.target.value })} InputLabelProps={{ shrink: true }} size="small" /></InfoValue></InfoRow>
            </Box>
            <DialogActions sx={{ p: 3, borderTop: '1px solid #2a2a28', gap: 2 }}><Button onClick={handleCloseDialog} sx={{ color: '#888882' }}>Cancel</Button><Button variant="contained" onClick={handleSaveMessage} sx={{ background: '#c8f55a', color: '#111' }}>{editingMessage ? 'Update' : 'Send'}</Button></DialogActions>
          </Box>
        </Fade>
      </Modal>

      {/* View Message Modal */}
      <Modal open={openViewDialog} onClose={() => setOpenViewDialog(false)} closeAfterTransition BackdropComponent={Backdrop}>
        <Fade in={openViewDialog}>
          <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '90%', maxWidth: 700, bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 4, boxShadow: 24, maxHeight: '85vh', overflow: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
            {selectedMessage && (
              <>
                <Box sx={{ p: 6, background: "black", borderBottom: '1px solid #2a2a28', position: 'sticky', top: 0, zIndex: 1 }}>
                  <Typography variant="h4" sx={{ textTransform: "uppercase", textDecoration: "underline", textDecorationColor: "#c8f55a", textDecorationThickness: "2px", textUnderlineOffset: "12px" }} fontWeight="bold" color="#f0ede8" fontFamily="'Syne', sans-serif" textAlign="center">{selectedMessage.title}</Typography>
                </Box>
                <Box sx={{ p: 3 }}>
                  <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 3 }}>
                    <Chip icon={<BadgeIcon />} label={`ID: ${formatValue(selectedMessage.id)}`} size="small" sx={{ bgcolor: '#2a2a28', color: '#c8f55a' }} />
                    <Chip icon={<PersonIcon />} label={formatValue(selectedMessage.employeeName)} size="small" sx={{ bgcolor: '#2a2a28', color: '#5ab4ff' }} />
                    <Chip icon={<CalendarIcon />} label={`Sent: ${formatValue(selectedMessage.sentDate)}`} size="small" sx={{ bgcolor: '#2a2a28', color: '#ffb340' }} />
                    <Chip icon={<ScheduleIcon />} label={`Reply By: ${formatValue(selectedMessage.replyByDate)}`} size="small" sx={{ bgcolor: '#2a2a28', color: '#a877ff' }} />
                    <StatusChip label={selectedMessage.status?.toUpperCase()} status={selectedMessage.status} />
                  </Stack>
                  <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />
                  <Typography variant="subtitle2" color="#c8f55a" mb={1} fontFamily="'DM Mono', monospace">SUBJECT</Typography>
                  <InfoRow><InfoValue>{formatValue(selectedMessage.subject)}</InfoValue></InfoRow>
                  <Typography variant="subtitle2" color="#c8f55a" mb={1} mt={2} fontFamily="'DM Mono', monospace">MESSAGE</Typography>
                  <InfoRow><InfoValue sx={{ whiteSpace: 'pre-wrap' }}>{formatValue(selectedMessage.content)}</InfoValue></InfoRow>
                  {selectedMessage.attachment && (<><Divider sx={{ my: 3, borderColor: '#2a2a28' }} /><Typography variant="subtitle2" color="#c8f55a" mb={1} fontFamily="'DM Mono', monospace">ATTACHMENT</Typography><InfoRow><InfoValue><Chip icon={getFileIcon(selectedMessage.attachmentType)} label={selectedMessage.attachment} size="small" sx={{ bgcolor: '#2a2a28', color: '#c8f55a' }} /></InfoValue></InfoRow></>)}
                </Box>
              </>
            )}
          </Box>
        </Fade>
      </Modal>

      {/* Reply Dialog */}
      <Dialog open={openReplyDialog} onClose={() => setOpenReplyDialog(false)} maxWidth="md" fullWidth PaperProps={{ sx: { bgcolor: '#1a1a18', border: '1px solid #2a2a28', borderRadius: 4 } }}>
        <DialogTitle sx={{ bgcolor: '#111110', borderBottom: '1px solid #2a2a28' }}><Typography variant="h6" fontWeight={700} color="#f0ede8">Reply to Message</Typography></DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          <Typography variant="body2" color="#888882" mb={2}>Replying to: <strong style={{ color: '#c8f55a' }}>{selectedMessage?.title}</strong> from <strong style={{ color: '#5ab4ff' }}>{selectedMessage?.employeeName}</strong></Typography>
          <PremiumTextField fullWidth multiline rows={4} label="Your Reply" value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder="Type your reply here..." />
        </DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid #2a2a28', gap: 2 }}><Button onClick={() => setOpenReplyDialog(false)} sx={{ color: '#888882' }}>Cancel</Button><Button variant="contained" onClick={handleSendReply} startIcon={<SendIcon />} sx={{ background: '#c8f55a', color: '#111' }}>Send Reply</Button></DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <DeleteDialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ p: 3, bgcolor: '#111110', borderBottom: '1px solid #ff5a5a' }}><Box display="flex" alignItems="center" gap={1}><DeleteIcon sx={{ color: '#ff5a5a' }} /><Typography variant="h6" fontWeight={700} color="#f0ede8">Delete Message</Typography></Box></DialogTitle>
        <DialogContent sx={{ p: 3 }}><DialogContentText sx={{ color: '#888882', textAlign: 'center', py: 2 }}>Are you sure you want to delete message <strong style={{ color: '#ff5a5a' }}>"{messageToDelete?.title}"</strong>?<br /><span style={{ fontSize: 12 }}>This action cannot be undone.</span></DialogContentText></DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid #2a2a28', gap: 2 }}><Button onClick={() => setOpenDeleteDialog(false)} sx={{ color: '#888882' }}>Cancel</Button><Button variant="contained" onClick={handleDeleteConfirm} sx={{ background: '#ff5a5a', color: '#fff' }}>Delete</Button></DialogActions>
      </DeleteDialog>

      {/* Snackbar */}
      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ bgcolor: '#1a1a18', color: '#f0ede8', border: `1px solid ${snackbar.severity === 'success' ? '#c8f55a' : '#ff5a5a'}`, '& .MuiAlert-icon': { color: snackbar.severity === 'success' ? '#c8f55a' : '#ff5a5a' } }}>{snackbar.message}</Alert>
      </Snackbar>
    </PageContainer>
  );
};

// Missing icon imports
import PersonIcon from '@mui/icons-material/Person';
import CalendarIcon from '@mui/icons-material/CalendarToday';

export default Messages;