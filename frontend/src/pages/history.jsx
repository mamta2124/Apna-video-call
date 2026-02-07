import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

import {
  Card,
  CardContent,
  Typography,
  IconButton,
  CircularProgress,
  Box,
  TextField,
  Chip,
  Stack,
} from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import HistoryIcon from "@mui/icons-material/History";

export default function History() {
  const { getHistoryOfUser } = useContext(AuthContext);

  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const history = await getHistoryOfUser();
        setMeetings(history || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB");
  };

  const filteredMeetings = meetings.filter((m) =>
    m.meetingCode?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
        p: 2,
      }}
    >
      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 3,
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <HistoryIcon color="primary" />
          <Typography variant="h5" fontWeight="bold">
            Meeting History
          </Typography>
        </Stack>

        <IconButton onClick={() => navigate("/home")}>
          <HomeIcon />
        </IconButton>
      </Box>

      {/* SEARCH */}
      <TextField
        fullWidth
        placeholder="Search by meeting code..."
        variant="outlined"
        sx={{ mb: 3, background: "#fff", borderRadius: 1 }}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* LOADING */}
      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
          <CircularProgress />
        </Box>
      )}

      {/* EMPTY STATE */}
      {!loading && filteredMeetings.length === 0 && (
        <Typography align="center" color="text.secondary" mt={5}>
          No meeting history found.
        </Typography>
      )}

      {/* HISTORY CARDS */}
      {!loading &&
        filteredMeetings.map((e, i) => (
          <Card
            key={i}
            sx={{
              mb: 2,
              borderRadius: 3,
              boxShadow: "0px 8px 20px rgba(0,0,0,0.1)",
              transition: "0.3s",
              "&:hover": {
                transform: "scale(1.02)",
              },
            }}
          >
            <CardContent>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems="center"
                spacing={1}
              >
                <Box>
                  <Typography variant="subtitle1" fontWeight="bold">
                    Code: {e.meetingCode}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    Date: {formatDate(e.date)}
                  </Typography>
                </Box>

                <Chip
                  label={e.status || "Completed"}
                  color={e.status === "ongoing" ? "warning" : "success"}
                />
              </Stack>
            </CardContent>
          </Card>
        ))}
    </Box>
  );
}