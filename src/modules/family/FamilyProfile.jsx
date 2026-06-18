import {
  Box,
  Card,
  CardContent,
  Typography,
  Tabs,
  Tab,
} from "@mui/material";

import { useState } from "react";

export default function FamilyProfile() {
  const [tab, setTab] = useState(0);

  return (
    <Box>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography
            variant="h4"
            fontWeight={700}
          >
            Sharma Family
          </Typography>

          <Typography color="text.secondary">
            Rajesh Sharma | 9876543210
          </Typography>
        </CardContent>
      </Card>

      <Card>
        <Tabs
          value={tab}
          onChange={(e, value) => setTab(value)}
        >
          <Tab label="Overview" />
          <Tab label="Members" />
          <Tab label="Fact Find" />
          <Tab label="Goals" />
          <Tab label="Recommendations" />
          <Tab label="Products" />
          <Tab label="Documents" />
          <Tab label="Fees" />
          <Tab label="Activities" />
        </Tabs>

        <CardContent>
          {tab === 0 && (
            <Typography>
              Overview Content
            </Typography>
          )}

          {tab === 1 && (
            <Typography>
              Members Content
            </Typography>
          )}

          {tab === 2 && (
            <Typography>
              Fact Find Content
            </Typography>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}