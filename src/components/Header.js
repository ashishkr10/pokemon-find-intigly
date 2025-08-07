import { Box, Typography, Button, Chip } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useCollection } from "../contexts/CollectionContext";

const HeaderContainer = styled(Box)(({ theme }) => ({
  textAlign: "center",
  padding: theme.spacing(3, 0),
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  borderRadius: theme.spacing(2),
  color: "white",
  marginBottom: theme.spacing(3),
}));

const TabButton = styled(Button)(({ theme, active }) => ({
  margin: theme.spacing(0, 1),
  padding: theme.spacing(1, 3),
  borderRadius: theme.spacing(3),
  textTransform: "none",
  fontWeight: 600,
  backgroundColor: active ? "rgba(255, 255, 255, 0.2)" : "transparent",
  color: "white",
  border: "2px solid rgba(255, 255, 255, 0.3)",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
}));

const Header = ({ activeTab, setActiveTab }) => {
  const { collection } = useCollection();

  return (
    <HeaderContainer>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 2,
        }}
      >
        <Typography
          variant="h3"
          component="h1"
          sx={{ mr: 1, fontWeight: "bold" }}
        >
          🔥
        </Typography>
        <Typography variant="h4" component="h1" sx={{ fontWeight: "bold" }}>
          Pokemon Collection App
        </Typography>
      </Box>

      <Typography variant="subtitle1" sx={{ mb: 3, opacity: 0.9 }}>
        Discover, collect, and organize your favorite Pokemon!
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 1,
        }}
      >
        <TabButton
          active={activeTab === "discover" ? 1 : 0}
          onClick={() => setActiveTab("discover")}
        >
          🔍 Discover Pokemon
        </TabButton>

        <TabButton
          active={activeTab === "collection" ? 1 : 0}
          onClick={() => setActiveTab("collection")}
          sx={{ position: "relative" }}
        >
          📱 My Collection
          {collection.length > 0 && (
            <Chip
              label={collection.length}
              size="small"
              sx={{
                ml: 1,
                backgroundColor: "#ff4444",
                color: "white",
                height: 20,
                fontSize: "0.75rem",
              }}
            />
          )}
        </TabButton>
      </Box>
    </HeaderContainer>
  );
};

export default Header;
