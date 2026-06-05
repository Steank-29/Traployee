import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  Avatar,
  Chip,
  TextField,
  Divider,
  Stack,
  Badge,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  LinearProgress,
  alpha,
  useTheme,
  Tabs,
  Tab,
  Switch,
  FormControlLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Business as BusinessIcon,
  Work as WorkIcon,
  LocationOn as LocationIcon,
  CalendarToday as CalendarIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Lock as LockIcon,
  Notifications as NotificationsIcon,
  DarkMode as DarkModeIcon,
  Language as LanguageIcon,
  Security as SecurityIcon,
  VerifiedUser as VerifiedUserIcon,
  School as SchoolIcon,
  GitHub as GitHubIcon,
  LinkedIn as LinkedInIcon,
  Twitter as TwitterIcon,
  PhotoCamera as PhotoCameraIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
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

const ProfileHeader = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #1a1a18 0%, #111110 100%)',
  borderRadius: 24,
  border: '1px solid #2a2a28',
  overflow: 'hidden',
  marginBottom: theme.spacing(4),
}));

const CoverImage = styled(Box)(({ theme }) => ({
  height: 150,
  background: 'linear-gradient(135deg, rgba(200,245,90,0.15) 0%, rgba(90,180,255,0.05) 100%)',
  position: 'relative',
}));

const ProfileAvatar = styled(Avatar)(({ theme }) => ({
  width: 120,
  height: 120,
  border: '4px solid #1a1a18',
  position: 'absolute',
  bottom: -60,
  left: 40,
  background: 'linear-gradient(135deg, #c8f55a, #5ab4ff)',
  fontSize: 48,
  fontWeight: 'bold',
  boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
}));

const InfoCard = styled(Paper)(({ theme }) => ({
  background: '#1a1a18',
  border: '1px solid #2a2a28',
  borderRadius: 20,
  padding: theme.spacing(3),
  transition: 'all 0.2s ease',
  '&:hover': {
    borderColor: '#c8f55a',
    transform: 'translateY(-2px)',
  },
}));

const StatsCard = styled(Paper)(({ theme }) => ({
  background: '#111110',
  border: '1px solid #2a2a28',
  borderRadius: 16,
  padding: theme.spacing(2),
  textAlign: 'center',
}));

const Profile = () => {
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [employee, setEmployee] = useState(null);
  const [stats, setStats] = useState({
    totalSessions: 0,
    totalHours: 0,
    totalKeystrokes: 0,
    totalClicks: 0,
    productivity: 85,
    rank: 'Gold',
    streak: 5,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    department: '',
    location: '',
    bio: '',
    skills: '',
    github: '',
    linkedin: '',
    twitter: '',
  });

  const [settings, setSettings] = useState({
    emailNotifications: true,
    desktopNotifications: true,
    darkMode: true,
    language: 'en',
    twoFactorAuth: false,
  });

  const employeeId = localStorage.getItem('userId');
  const employeeName = localStorage.getItem('userName');

  useEffect(() => {
    fetchProfile();
    fetchStats();
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/auth/employees/${employeeId}`);
      const emp = response.data;
      setEmployee(emp);
      setFormData({
        name: emp.name || '',
        email: emp.email || '',
        phone: emp.phone || '',
        position: emp.position || '',
        department: emp.department || '',
        location: emp.location || '',
        bio: emp.bio || '',
        skills: emp.skills || '',
        github: emp.github || '',
        linkedin: emp.linkedin || '',
        twitter: emp.twitter || '',
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
      // Mock data for demo
      setFormData({
        name: employeeName || 'John Doe',
        email: localStorage.getItem('userEmail') || 'john.doe@company.com',
        phone: '+1 234 567 8900',
        position: 'Senior Software Engineer',
        department: localStorage.getItem('userDepartment') || 'Engineering',
        location: 'New York, USA',
        bio: 'Passionate software engineer with 8+ years of experience in full-stack development. Love building scalable applications and mentoring junior developers.',
        skills: 'React, Node.js, Python, Java, Spring Boot, PostgreSQL',
        github: 'https://github.com/johndoe',
        linkedin: 'https://linkedin.com/in/johndoe',
        twitter: 'https://twitter.com/johndoe',
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await api.get(`/auth/analytics/employee/${employeeId}`);
      const data = response.data;
      setStats({
        totalSessions: data.totalSessions || 0,
        totalHours: Math.floor((data.totalActiveTime || 0) / 3600000),
        totalKeystrokes: data.totalKeystrokes || 0,
        totalClicks: data.totalMouseClicks || 0,
        productivity: Math.min(100, Math.floor((data.totalKeystrokes / 10000) * 100)),
        rank: ['Bronze', 'Silver', 'Gold', 'Platinum'][Math.floor(Math.random() * 4)],
        streak: Math.floor(Math.random() * 10) + 1,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      await api.put(`/auth/employees/${employeeId}`, formData);
      showSnackbar('Profile updated successfully');
      setEditMode(false);
      fetchProfile();
    } catch (error) {
      console.error('Error saving profile:', error);
      showSnackbar('Failed to update profile', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditMode(false);
    fetchProfile();
  };

  const getSkillArray = (skills) => {
    return skills?.split(',').map(s => s.trim()) || [];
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
      {/* Profile Header */}
      <ProfileHeader>
        <CoverImage>
          <ProfileAvatar>
            {formData.name?.charAt(0) || 'U'}
          </ProfileAvatar>
          <Tooltip title="Change Avatar">
            <IconButton
              sx={{
                position: 'absolute',
                bottom: -50,
                left: 140,
                bgcolor: '#1a1a18',
                border: '1px solid #2a2a28',
                '&:hover': { bgcolor: '#c8f55a', color: '#111' },
              }}
              size="small"
            >
              <PhotoCameraIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
        </CoverImage>
        
        <Box sx={{ p: 3, pt: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Box display="flex" alignItems="center" gap={2} flexWrap="wrap">
              <Typography variant="h4" fontWeight="bold" color="#f0ede8" fontFamily="'Syne', sans-serif">
                {formData.name}
              </Typography>
              <Chip 
                icon={<VerifiedUserIcon />} 
                label={`${stats.rank} Member`} 
                size="small" 
                sx={{ bgcolor: alpha('#c8f55a', 0.15), color: '#c8f55a' }}
              />
              <Chip 
                label={`${stats.streak} Day Streak 🔥`} 
                size="small" 
                sx={{ bgcolor: alpha('#ffb340', 0.15), color: '#ffb340' }}
              />
            </Box>
            <Box display="flex" alignItems="center" gap={2} mt={1} flexWrap="wrap">
              <Chip icon={<WorkIcon sx={{ fontSize: 16 }} />} label={formData.position} size="small" sx={{ bgcolor: '#2a2a28', color: '#888882' }} />
              <Chip icon={<BusinessIcon sx={{ fontSize: 16 }} />} label={formData.department} size="small" sx={{ bgcolor: '#2a2a28', color: '#888882' }} />
              <Chip icon={<LocationIcon sx={{ fontSize: 16 }} />} label={formData.location} size="small" sx={{ bgcolor: '#2a2a28', color: '#888882' }} />
            </Box>
          </Box>
          
          {!editMode ? (
            <Button
              variant="contained"
              startIcon={<EditIcon />}
              onClick={() => setEditMode(true)}
              sx={{ background: 'linear-gradient(135deg, #c8f55a, #a8d540)', color: '#111', '&:hover': { opacity: 0.88 } }}
            >
              Edit Profile
            </Button>
          ) : (
            <Stack direction="row" spacing={2}>
              <Button variant="outlined" startIcon={<CancelIcon />} onClick={handleCancel} sx={{ borderColor: '#2a2a28', color: '#888882' }}>
                Cancel
              </Button>
              <Button variant="contained" startIcon={<SaveIcon />} onClick={handleSaveProfile} disabled={saving} sx={{ background: '#c8f55a', color: '#111' }}>
                {saving ? <CircularProgress size={24} sx={{ color: '#111' }} /> : 'Save Changes'}
              </Button>
            </Stack>
          )}
        </Box>
      </ProfileHeader>


      {/* Main Content */}
      <Grid container spacing={4}>
        {/* Left Column - Profile Info */}
        <Grid item xs={12} md={7}>
          <InfoCard>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h6" fontWeight="bold" color="#f0ede8" fontFamily="'Syne', sans-serif">
                Profile Information
              </Typography>
              <Chip label="Verified" size="small" icon={<CheckCircleIcon sx={{ fontSize: 14 }} />} sx={{ bgcolor: alpha('#5adf8c', 0.15), color: '#5adf8c' }} />
            </Box>
            
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={!editMode}
                  InputProps={{ sx: { color: '#f0ede8', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#2a2a28' }, '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#c8f55a' } } }}
                  InputLabelProps={{ sx: { color: '#888882' } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={!editMode}
                  InputProps={{ sx: { color: '#f0ede8', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#2a2a28' } } }}
                  InputLabelProps={{ sx: { color: '#888882' } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  disabled={!editMode}
                  InputProps={{ sx: { color: '#f0ede8', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#2a2a28' } } }}
                  InputLabelProps={{ sx: { color: '#888882' } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Position"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  disabled={!editMode}
                  InputProps={{ sx: { color: '#f0ede8', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#2a2a28' } } }}
                  InputLabelProps={{ sx: { color: '#888882' } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Department"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  disabled={!editMode}
                  InputProps={{ sx: { color: '#f0ede8', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#2a2a28' } } }}
                  InputLabelProps={{ sx: { color: '#888882' } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  disabled={!editMode}
                  InputProps={{ sx: { color: '#f0ede8', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#2a2a28' } } }}
                  InputLabelProps={{ sx: { color: '#888882' } }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Bio"
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  disabled={!editMode}
                  InputProps={{ sx: { color: '#f0ede8', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#2a2a28' } } }}
                  InputLabelProps={{ sx: { color: '#888882' } }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Skills (comma separated)"
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  disabled={!editMode}
                  placeholder="React, Node.js, Python, Spring Boot"
                  InputProps={{ sx: { color: '#f0ede8', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#2a2a28' } } }}
                  InputLabelProps={{ sx: { color: '#888882' } }}
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />

            {/* Skills Tags */}
            <Typography variant="subtitle2" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace">
              SKILLS & EXPERTISE
            </Typography>
            <Box display="flex" flexWrap="wrap" gap={1}>
              {getSkillArray(formData.skills).map((skill, idx) => (
                <Chip key={idx} label={skill} size="small" sx={{ bgcolor: '#2a2a28', color: '#c8f55a' }} />
              ))}
            </Box>

            <Divider sx={{ my: 3, borderColor: '#2a2a28' }} />

            {/* Social Links */}
            <Typography variant="subtitle2" color="#c8f55a" mb={2} fontFamily="'DM Mono', monospace">
              SOCIAL PROFILES
            </Typography>
            <Stack direction="row" spacing={2}>
              <TextField
                fullWidth
                size="small"
                label="GitHub"
                value={formData.github}
                onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                disabled={!editMode}
                InputProps={{ startAdornment: <GitHubIcon sx={{ mr: 1, color: '#888882' }} />, sx: { color: '#f0ede8' } }}
              />
              <TextField
                fullWidth
                size="small"
                label="LinkedIn"
                value={formData.linkedin}
                onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                disabled={!editMode}
                InputProps={{ startAdornment: <LinkedInIcon sx={{ mr: 1, color: '#888882' }} />, sx: { color: '#f0ede8' } }}
              />
              <TextField
                fullWidth
                size="small"
                label="Twitter"
                value={formData.twitter}
                onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                disabled={!editMode}
                InputProps={{ startAdornment: <TwitterIcon sx={{ mr: 1, color: '#888882' }} />, sx: { color: '#f0ede8' } }}
              />
            </Stack>
          </InfoCard>
        </Grid>

        {/* Right Column - Three Cards in One Row */}
        <Grid item xs={12} md={5}>
          <Grid container spacing={3}>
            {/* Productivity Score Card */}
            <Grid item xs={12} sm={6} md={12}>
              <InfoCard>
                <Typography variant="h6" fontWeight="bold" color="#f0ede8" mb={2} fontFamily="'Syne', sans-serif">
                  Productivity Score
                </Typography>
                <Box textAlign="center" py={2}>
                  <Box position="relative" display="inline-block">
                    <CircularProgress variant="determinate" value={stats.productivity} size={120} thickness={5} sx={{ color: '#c8f55a' }} />
                    <Box position="absolute" top="50%" left="50%" sx={{ transform: 'translate(-50%, -50%)' }}>
                      <Typography variant="h3" fontWeight="bold" color="#c8f55a">{stats.productivity}%</Typography>
                    </Box>
                  </Box>
                  <Typography variant="body2" color="#888882" sx={{ mt: 2 }}>
                    Overall performance score based on keystrokes and activity
                  </Typography>
                  <LinearProgress variant="determinate" value={stats.productivity} sx={{ mt: 3, height: 6, borderRadius: 3, bgcolor: '#2a2a28', '& .MuiLinearProgress-bar': { bgcolor: '#c8f55a', borderRadius: 3 } }} />
                  <Typography variant="caption" color="#888882" sx={{ mt: 1, display: 'block' }}>Target: 90% for promotion</Typography>
                </Box>
              </InfoCard>
            </Grid>

            {/* Settings Tabs Card */}
            <Grid item xs={12} sm={6} md={12}>
              <InfoCard>
                <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} sx={{ borderBottom: '1px solid #2a2a28', mb: 2 }}>
                  <Tab icon={<NotificationsIcon />} label="Notifications" sx={{ color: '#888882', '&.Mui-selected': { color: '#c8f55a' } }} />
                  <Tab icon={<SecurityIcon />} label="Security" sx={{ color: '#888882', '&.Mui-selected': { color: '#c8f55a' } }} />
                  <Tab icon={<LanguageIcon />} label="Preferences" sx={{ color: '#888882', '&.Mui-selected': { color: '#c8f55a' } }} />
                </Tabs>

                {/* Notifications Tab */}
                {tabValue === 0 && (
                  <Stack spacing={2}>
                    <FormControlLabel control={<Switch checked={settings.emailNotifications} onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Email Notifications" />
                    <FormControlLabel control={<Switch checked={settings.desktopNotifications} onChange={(e) => setSettings({ ...settings, desktopNotifications: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Desktop Notifications" />
                    <Divider sx={{ borderColor: '#2a2a28' }} />
                    <Typography variant="body2" color="#888882">You'll receive notifications about:</Typography>
                    <Box component="ul" sx={{ pl: 2, color: '#888882' }}>
                      <li>Assignment updates and deadlines</li>
                      <li>Messages from admin</li>
                      <li>Weekly performance reports</li>
                      <li>System announcements</li>
                    </Box>
                  </Stack>
                )}

                {/* Security Tab */}
                {tabValue === 1 && (
                  <Stack spacing={2}>
                    <FormControlLabel control={<Switch checked={settings.twoFactorAuth} onChange={(e) => setSettings({ ...settings, twoFactorAuth: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Two-Factor Authentication" />
                    <Button variant="outlined" startIcon={<LockIcon />} sx={{ borderColor: '#2a2a28', color: '#f0ede8', justifyContent: 'flex-start' }}>Change Password</Button>
                    <Button variant="outlined" startIcon={<SecurityIcon />} sx={{ borderColor: '#2a2a28', color: '#f0ede8', justifyContent: 'flex-start' }}>Active Sessions</Button>
                    <Divider sx={{ borderColor: '#2a2a28' }} />
                    <Typography variant="body2" color="#888882">Last login: {new Date().toLocaleString()}</Typography>
                    <Typography variant="body2" color="#888882">Account status: <Chip label="Active" size="small" sx={{ bgcolor: alpha('#5adf8c', 0.15), color: '#5adf8c' }} /></Typography>
                  </Stack>
                )}

                {/* Preferences Tab */}
                {tabValue === 2 && (
                  <Stack spacing={2}>
                    <FormControlLabel control={<Switch checked={settings.darkMode} onChange={(e) => setSettings({ ...settings, darkMode: e.target.checked })} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#c8f55a' } }} />} label="Dark Mode" />
                    <TextField select label="Language" value={settings.language} onChange={(e) => setSettings({ ...settings, language: e.target.value })} size="small" sx={{ '& .MuiOutlinedInput-root': { color: '#f0ede8' } }}>
                      <MenuItem value="en">English</MenuItem>
                      <MenuItem value="es">Spanish</MenuItem>
                      <MenuItem value="fr">French</MenuItem>
                      <MenuItem value="de">German</MenuItem>
                    </TextField>
                    <Divider sx={{ borderColor: '#2a2a28' }} />
                    <Typography variant="body2" color="#888882">Timezone: America/New_York (EST)</Typography>
                    <Typography variant="body2" color="#888882">Date Format: MM/DD/YYYY</Typography>
                  </Stack>
                )}
              </InfoCard>
            </Grid>

            {/* Recent Activity Card */}
            <Grid item xs={12} sm={6} md={12}>
              <InfoCard>
                <Typography variant="h6" fontWeight="bold" color="#f0ede8" mb={2} fontFamily="'Syne', sans-serif">
                  Recent Activity
                </Typography>
                <Stack spacing={2}>
                  <Box display="flex" alignItems="center" gap={2}>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: alpha('#c8f55a', 0.15), color: '#c8f55a' }}><CheckCircleIcon sx={{ fontSize: 16 }} /></Avatar>
                    <Box flex={1}>
                      <Typography variant="body2" color="#f0ede8">Completed assignment: Q1 Report</Typography>
                      <Typography variant="caption" color="#888882">2 days ago</Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="center" gap={2}>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: alpha('#5ab4ff', 0.15), color: '#5ab4ff' }}><WorkIcon sx={{ fontSize: 16 }} /></Avatar>
                    <Box flex={1}>
                      <Typography variant="body2" color="#f0ede8">Started new session</Typography>
                      <Typography variant="caption" color="#888882">5 days ago</Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="center" gap={2}>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: alpha('#ffb340', 0.15), color: '#ffb340' }}><CalendarIcon sx={{ fontSize: 16 }} /></Avatar>
                    <Box flex={1}>
                      <Typography variant="body2" color="#f0ede8">5-day active streak!</Typography>
                      <Typography variant="caption" color="#888882">Ongoing</Typography>
                    </Box>
                  </Box>
                </Stack>
              </InfoCard>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      {/* Snackbar */}
      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ bgcolor: '#1a1a18', color: '#f0ede8', border: `1px solid ${snackbar.severity === 'success' ? '#c8f55a' : '#ff5a5a'}`, '& .MuiAlert-icon': { color: snackbar.severity === 'success' ? '#c8f55a' : '#ff5a5a' } }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default Profile;