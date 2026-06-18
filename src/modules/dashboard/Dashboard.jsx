import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Avatar,
  List,
  ListItem,
  ListItemText,
  Divider,
  Chip,
  Button,
  LinearProgress,
} from "@mui/material";

import GroupsIcon from "@mui/icons-material/Groups";
import AssignmentIcon from "@mui/icons-material/Assignment";
import PaymentsIcon from "@mui/icons-material/Payments";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const stats = [
  {
    title: "Total Families",
    value: "248",
    icon: <GroupsIcon />,
    change: "+12%",
    bgColor: "#0F766E",
  },
  {
    title: "Financial Plans",
    value: "112",
    icon: <AssignmentIcon />,
    change: "+8%",
    bgColor: "#0F766E",
  },
  {
    title: "Fees Collected",
    value: "₹2.4L",
    icon: <PaymentsIcon />,
    change: "+15%",
    bgColor: "#C9A227",
  },
  {
    title: "Pending Reviews",
    value: "8",
    icon: <NotificationsActiveIcon />,
    change: "-2%",
    bgColor: "#DC2626",
  },
];

const birthdays = [
  { name: "Rajesh Sharma", role: "Primary Member", date: "Today" },
  { name: "Sunita Patil", role: "Spouse", date: "Tomorrow" },
];

const anniversaries = [
  { family: "Sharma Family", years: "15 Years", date: "Dec 15" },
  { family: "Mehta Family", years: "8 Years", date: "Dec 22" },
];

const premiumsDue = [
  {
    name: "LIC Jeevan Anand",
    amount: "₹15,000",
    daysLeft: 7,
    status: "urgent",
  },
  {
    name: "HDFC Life",
    amount: "₹22,000",
    daysLeft: 15,
    status: "pending",
  },
];

const activities = [
  {
    title: "Financial Plan generated for Sharma Family",
    time: "2 Hours Ago",
    icon: "📊",
  },
  {
    title: "New Family Added - Patil Family",
    time: "Yesterday",
    icon: "👥",
  },
  {
    title: "Birthday Wish sent to Rajesh Sharma",
    time: "Yesterday",
    icon: "🎉",
  },
];

export default function Dashboard() {
  return (
    <Box sx={{ pb: 4 }}>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: "#1F2937",
              fontSize: { xs: "1.75rem", md: "2.125rem" },
            }}
          >
            Good Morning 👋
          </Typography>
          <TrendingUpIcon sx={{ color: "#C9A227", fontSize: 28 }} />
        </Box>
        <Typography
          sx={{
            color: "#6B7280",
            mt: 1,
            fontSize: "0.9375rem",
          }}
        >
          Welcome back to AVS Prosperity CRM • {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        {stats.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.title}>
            <Card
              sx={{
                borderRadius: 2,
                height: "100%",
                border: "1px solid #E5E7EB",
                background: "linear-gradient(135deg, #FFFFFF 0%, #FAF9F6 100%)",
                transition: "all 0.3s ease",
                cursor: "pointer",
                "&:hover": {
                  boxShadow: "0 10px 25px rgba(15, 118, 110, 0.1)",
                  borderColor: "#0F766E",
                  transform: "translateY(-4px)",
                },
              }}
            >
              <CardContent sx={{ pb: 2 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    mb: 2,
                  }}
                >
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      sx={{
                        color: "#6B7280",
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        mb: 0.75,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "1.875rem",
                        fontWeight: 700,
                        color: "#1F2937",
                        mb: 1,
                      }}
                    >
                      {item.value}
                    </Typography>
                    <Chip
                      label={item.change}
                      size="small"
                      sx={{
                        bgcolor:
                          item.change.startsWith("+") && item.title !== "Pending Reviews"
                            ? "#DCFCE7"
                            : "#FEE2E2",
                        color: item.change.startsWith("+") && item.title !== "Pending Reviews" ? "#15803D" : "#DC2626",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        height: 22,
                      }}
                    />
                  </Box>
                  <Avatar
                    sx={{
                      bgcolor: `${item.bgColor}20`,
                      color: item.bgColor,
                      width: 56,
                      height: 56,
                      fontSize: "1.5rem",
                    }}
                  >
                    {item.icon}
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Action Center */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        {/* Birthdays */}
        <Grid item xs={12} md={4}>
          <Card
            sx={{
              borderRadius: 2,
              border: "1px solid #E5E7EB",
              height: "100%",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 10px 25px rgba(15, 118, 110, 0.08)",
                borderColor: "#0F766E",
              },
            }}
          >
            <CardContent>
              <Typography
                sx={{
                  fontSize: "1.0625rem",
                  fontWeight: 600,
                  color: "#1F2937",
                  mb: 2,
                }}
              >
                🎂 Today&apos;s Birthdays
              </Typography>

              <List disablePadding>
                {birthdays.map((person, idx) => (
                  <Box key={person.name}>
                    <ListItem
                      disableGutters
                      sx={{
                        py: 1.5,
                        px: 0,
                        "&:hover": {
                          bgcolor: "#F9FAFB",
                        },
                      }}
                    >
                      <Box sx={{ mr: 1.5 }}>
                        <Avatar
                          sx={{
                            bgcolor: "#FCD34D",
                            color: "#78350F",
                            fontSize: "1rem",
                          }}
                        >
                          {person.name.charAt(0)}
                        </Avatar>
                      </Box>
                      <ListItemText
                        primary={
                          <Typography sx={{ fontWeight: 600, color: "#1F2937", fontSize: "0.9375rem" }}>
                            {person.name}
                          </Typography>
                        }
                        secondary={
                          <Box sx={{ display: "flex", gap: 1, mt: 0.5 }}>
                            <Typography variant="caption" sx={{ color: "#6B7280" }}>
                              {person.role}
                            </Typography>
                            <Chip
                              label={person.date}
                              size="small"
                              sx={{
                                height: 18,
                                fontSize: "0.7rem",
                                bgcolor: "#FEF3C7",
                                color: "#92400E",
                              }}
                            />
                          </Box>
                        }
                      />
                    </ListItem>
                    {idx < birthdays.length - 1 && <Divider />}
                  </Box>
                ))}
              </List>

              <Button
                size="small"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  mt: 1.5,
                  color: "#0F766E",
                  textTransform: "none",
                  "&:hover": { bgcolor: "#F0FDFA" },
                }}
              >
                Send Wishes
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Anniversaries */}
        <Grid item xs={12} md={4}>
          <Card
            sx={{
              borderRadius: 2,
              border: "1px solid #E5E7EB",
              height: "100%",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 10px 25px rgba(15, 118, 110, 0.08)",
                borderColor: "#0F766E",
              },
            }}
          >
            <CardContent>
              <Typography
                sx={{
                  fontSize: "1.0625rem",
                  fontWeight: 600,
                  color: "#1F2937",
                  mb: 2,
                }}
              >
                💐 Anniversaries
              </Typography>

              <List disablePadding>
                {anniversaries.map((item, idx) => (
                  <Box key={item.family}>
                    <ListItem
                      disableGutters
                      sx={{
                        py: 1.5,
                        px: 0,
                        "&:hover": {
                          bgcolor: "#F9FAFB",
                        },
                      }}
                    >
                      <Box sx={{ mr: 1.5 }}>
                        <Avatar
                          sx={{
                            bgcolor: "#F472B6",
                            color: "#FFF",
                            fontSize: "1rem",
                            fontWeight: 700,
                          }}
                        >
                          {item.years.charAt(0)}
                        </Avatar>
                      </Box>
                      <ListItemText
                        primary={
                          <Typography sx={{ fontWeight: 600, color: "#1F2937", fontSize: "0.9375rem" }}>
                            {item.family}
                          </Typography>
                        }
                        secondary={
                          <Box sx={{ display: "flex", gap: 1, mt: 0.5 }}>
                            <Typography variant="caption" sx={{ color: "#6B7280" }}>
                              {item.years}
                            </Typography>
                            <Chip
                              label={item.date}
                              size="small"
                              sx={{
                                height: 18,
                                fontSize: "0.7rem",
                                bgcolor: "#FCE7F3",
                                color: "#831843",
                              }}
                            />
                          </Box>
                        }
                      />
                    </ListItem>
                    {idx < anniversaries.length - 1 && <Divider />}
                  </Box>
                ))}
              </List>

              <Button
                size="small"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  mt: 1.5,
                  color: "#0F766E",
                  textTransform: "none",
                  "&:hover": { bgcolor: "#F0FDFA" },
                }}
              >
                View All
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Premium Due */}
        <Grid item xs={12} md={4}>
          <Card
            sx={{
              borderRadius: 2,
              border: "1px solid #FEE2E2",
              height: "100%",
              transition: "all 0.3s ease",
              backgroundColor: "#FFFBFA",
              "&:hover": {
                boxShadow: "0 10px 25px rgba(220, 38, 38, 0.08)",
                borderColor: "#DC2626",
              },
            }}
          >
            <CardContent>
              <Typography
                sx={{
                  fontSize: "1.0625rem",
                  fontWeight: 600,
                  color: "#1F2937",
                  mb: 2,
                }}
              >
                🔔 Premium Due
              </Typography>

              <List disablePadding>
                {premiumsDue.map((item, idx) => (
                  <Box key={item.name}>
                    <ListItem
                      disableGutters
                      sx={{
                        py: 1.5,
                        px: 0,
                        "&:hover": {
                          bgcolor: "#FEF2F2",
                        },
                      }}
                    >
                      <Box sx={{ mr: 1.5 }}>
                        <Avatar
                          sx={{
                            bgcolor: item.status === "urgent" ? "#FCA5A5" : "#FED7AA",
                            color: "#FFF",
                            fontSize: "1rem",
                            fontWeight: 700,
                          }}
                        >
                          ₹
                        </Avatar>
                      </Box>
                      <ListItemText
                        primary={
                          <Typography sx={{ fontWeight: 600, color: "#1F2937", fontSize: "0.9375rem" }}>
                            {item.name}
                          </Typography>
                        }
                        secondary={
                          <Box sx={{ mt: 0.5 }}>
                            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                              <Typography variant="caption" sx={{ color: "#6B7280" }}>
                                {item.amount}
                              </Typography>
                              <Chip
                                label={`Due in ${item.daysLeft}d`}
                                size="small"
                                sx={{
                                  height: 18,
                                  fontSize: "0.7rem",
                                  bgcolor:
                                    item.status === "urgent" ? "#FEE2E2" : "#FEF3C7",
                                  color: item.status === "urgent" ? "#DC2626" : "#92400E",
                                }}
                              />
                            </Box>
                            <LinearProgress
                              variant="determinate"
                              value={((item.daysLeft === 7 ? 70 : 50) / 30) * 100}
                              sx={{
                                height: 4,
                                borderRadius: 2,
                                bgcolor: "#E5E7EB",
                                "& .MuiLinearProgress-bar": {
                                  bgcolor:
                                    item.status === "urgent"
                                      ? "#DC2626"
                                      : "#F59E0B",
                                },
                              }}
                            />
                          </Box>
                        }
                      />
                    </ListItem>
                    {idx < premiumsDue.length - 1 && <Divider sx={{ my: 1 }} />}
                  </Box>
                ))}
              </List>

              <Button
                size="small"
                variant="contained"
                sx={{
                  mt: 2,
                  bgcolor: "#DC2626",
                  textTransform: "none",
                  width: "100%",
                  "&:hover": { bgcolor: "#991B1B" },
                }}
              >
                View All Premiums
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Recent Activity */}
      <Card
        sx={{
          borderRadius: 2,
          border: "1px solid #E5E7EB",
          transition: "all 0.3s ease",
          "&:hover": {
            boxShadow: "0 10px 25px rgba(15, 118, 110, 0.08)",
            borderColor: "#0F766E",
          },
        }}
      >
        <CardContent>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2.5 }}>
            <Typography
              sx={{
                fontSize: "1.0625rem",
                fontWeight: 600,
                color: "#1F2937",
              }}
            >
              📈 Recent Activities
            </Typography>
            <Button
              size="small"
              endIcon={<ArrowForwardIcon />}
              sx={{
                color: "#0F766E",
                textTransform: "none",
              }}
            >
              View All
            </Button>
          </Box>

          <List disablePadding>
            {activities.map((activity, idx) => (
              <Box key={activity.title}>
                <ListItem
                  disableGutters
                  sx={{
                    py: 1.75,
                    px: 0,
                    transition: "all 0.2s ease",
                    borderLeft: "3px solid transparent",
                    pl: 1.5,
                    "&:hover": {
                      bgcolor: "#F9FAFB",
                      borderLeftColor: "#0F766E",
                    },
                  }}
                >
                  <Box sx={{ mr: 1.5 }}>
                    <Avatar
                      sx={{
                        bgcolor: "#F0FDFA",
                        color: "#0F766E",
                        width: 40,
                        height: 40,
                        fontSize: "1.25rem",
                      }}
                    >
                      {activity.icon}
                    </Avatar>
                  </Box>
                  <ListItemText
                    primary={
                      <Typography sx={{ fontWeight: 500, color: "#1F2937", fontSize: "0.9375rem" }}>
                        {activity.title}
                      </Typography>
                    }
                    secondary={
                      <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: "0.8125rem" }}>
                        {activity.time}
                      </Typography>
                    }
                  />
                </ListItem>
                {idx < activities.length - 1 && <Divider />}
              </Box>
            ))}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
}