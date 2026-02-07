import React, { useContext, useState, useEffect } from "react";
import withAuth from "../utils/withAuth";
import { useNavigate } from "react-router-dom";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  TextField,
  Box,
  Snackbar,
  Alert,
  CircularProgress,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemText,
  Switch,
} from "@mui/material";

import {
  VideoCall as VideoCallIcon,
  Restore as RestoreIcon,
  Logout as LogoutIcon,
  ContentCopy as ContentCopyIcon,
  Add as AddIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
} from "@mui/icons-material";

import { ThemeProvider, createTheme } from "@mui/material/styles";
import { AuthContext } from "../contexts/AuthContext";

function HomeComponent() {
  const navigate = useNavigate();
  const { addToUserHistory, getHistoryOfUser } = useContext(AuthContext);

  const [meetingCode, setMeetingCode] = useState("");
  const [recentMeetings, setRecentMeetings] = useState([]);
  const [loading, setLoading] = useState(false);

  const [darkMode, setDarkMode] = useState(false);

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState("success");

  // 🌙 Theme
  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
    },
  });

  // 🔹 Fetch recent meetings with participant count
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const history = await getHistoryOfUser();
        setRecentMeetings(history?.slice(0, 5) || []);
      } catch {}
    };
    fetchHistory();
  }, []);

  // 🔹 Join meeting
  const handleJoinVideoCall = async (code = meetingCode) => {
    if (!code.trim()) {
      setSeverity("error");
      setMessage("Please enter meeting code");
      setOpen(true);
      return;
    }

    try {
      setLoading(true);
      await addToUserHistory(code);
      navigate(`/${code}`);
    } catch {
      setSeverity("error");
      setMessage("Unable to join meeting");
      setOpen(true);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Create meeting
  const handleCreateMeeting = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setMeetingCode(code);
    setSeverity("success");
    setMessage("New meeting created");
    setOpen(true);
  };

  // 🔹 Copy code
  const handleCopy = () => {
    navigator.clipboard.writeText(meetingCode);
    setSeverity("success");
    setMessage("Meeting code copied");
    setOpen(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/auth");
  };

  return (
    <ThemeProvider theme={theme}>
      {/* 🔹 NAVBAR */}
      <AppBar position="static">
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <VideoCallIcon />
            <Typography variant="h6">Apna Video Call</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <IconButton color="inherit" onClick={() => navigate("/history")}>
              <RestoreIcon />
            </IconButton>

            {/* 🌙 DARK MODE TOGGLE */}
            <IconButton color="inherit">
              {darkMode ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>
            <Switch checked={darkMode} onChange={() => setDarkMode(!darkMode)} />

            <Button color="inherit" startIcon={<LogoutIcon />} onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* 🔹 MAIN */}
      <Box
        sx={{
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 2,
        }}
      >
        <Paper sx={{ p: 4, maxWidth: 1000, width: "100%", borderRadius: 3 }}>
          <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 4 }}>
            {/* LEFT */}
            <Box sx={{ flex: 1 }}>
              <Typography variant="h4" fontWeight="bold">
                Start or Join a Meeting
              </Typography>

              <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
                <TextField
                  fullWidth
                  label="Meeting Code"
                  value={meetingCode}
                  onChange={(e) => setMeetingCode(e.target.value)}
                />
                <IconButton onClick={handleCopy} disabled={!meetingCode}>
                  <ContentCopyIcon />
                </IconButton>
              </Box>

              <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
                <Button
                  variant="contained"
                  onClick={() => handleJoinVideoCall()}
                  disabled={loading}
                >
                  {loading ? <CircularProgress size={22} /> : "Join"}
                </Button>

                <Button variant="outlined" startIcon={<AddIcon />} onClick={handleCreateMeeting}>
                  Create
                </Button>
              </Box>
            </Box>

            {/* RIGHT – RECENT + PARTICIPANTS */}
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6">Recent Meetings</Typography>
              <Divider sx={{ mb: 1 }} />

              <List>
                {recentMeetings.length === 0 && (
                  <Typography color="text.secondary">No recent meetings</Typography>
                )}

                {recentMeetings.map((m, i) => (
                  <ListItem
                    key={i}
                    secondaryAction={
                      <Button size="small" onClick={() => handleJoinVideoCall(m.meetingCode)}>
                        Join
                      </Button>
                    }
                  >
                    <ListItemText
                      primary={m.meetingCode}
                      secondary={`Participants: ${m.participantsCount || 1}`}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Box>
        </Paper>
      </Box>

      {/* 🔔 SNACKBAR */}
      <Snackbar open={open} autoHideDuration={4000} onClose={() => setOpen(false)}>
        <Alert severity={severity} sx={{ width: "100%" }}>
          {message}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}

export default withAuth(HomeComponent);