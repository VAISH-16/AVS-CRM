import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  InputAdornment,
} from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";

import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";

const columns = [
  {
    field: "familyCode",
    headerName: "Family Code",
    flex: 1,
  },
  {
    field: "familyName",
    headerName: "Family Name",
    flex: 2,
  },
  {
    field: "primaryContact",
    headerName: "Primary Contact",
    flex: 2,
  },
  {
    field: "mobile",
    headerName: "Mobile",
    flex: 1.5,
  },
  {
    field: "members",
    headerName: "Members",
    flex: 1,
  },
  {
    field: "status",
    headerName: "Status",
    flex: 1,
  },
];

const rows = [
  {
    id: 1,
    familyCode: "FAM001",
    familyName: "Sharma Family",
    primaryContact: "Rajesh Sharma",
    mobile: "9876543210",
    members: 4,
    status: "Active",
  },
  {
    id: 2,
    familyCode: "FAM002",
    familyName: "Patil Family",
    primaryContact: "Amit Patil",
    mobile: "9988776655",
    members: 3,
    status: "Active",
  },
];

export default function FamilyList() {
  return (
    <Box>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Box>
          <Typography
            variant="h4"
            fontWeight={700}
          >
            Families
          </Typography>

          <Typography color="text.secondary">
            Manage all client families
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            bgcolor: "#0F766E",
          }}
        >
          Add Family
        </Button>
      </Box>

      <Card
        sx={{
          borderRadius: 4,
        }}
      >
        <CardContent>
          <Box mb={3}>
            <TextField
              fullWidth
              placeholder="Search Family, Mobile, Contact Person..."
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          <DataGrid
            rows={rows}
            columns={columns}
            autoHeight
            pageSizeOptions={[5, 10, 25]}
            disableRowSelectionOnClick
          />
        </CardContent>
      </Card>
    </Box>
  );
}