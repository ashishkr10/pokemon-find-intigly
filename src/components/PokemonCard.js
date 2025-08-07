import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { Add, Close } from "@mui/icons-material";
import { styled } from "@mui/material/styles";

const StyledCard = styled(Card)(({ theme }) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  position: "relative",
  borderRadius: 16,
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  background: "linear-gradient(135deg, #ffeaa7 0%, #fab1a0 100%)",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: theme.shadows[8],
  },
}));

const ActionButton = styled(IconButton)(({ theme, isadded }) => ({
  position: "absolute",
  top: 8,
  right: 8,
  backgroundColor: isadded ? "#e74c3c" : "#27ae60",
  color: "white",
  width: 32,
  height: 32,
  "&:hover": {
    backgroundColor: isadded ? "#c0392b" : "#2ecc71",
    transform: "scale(1.1)",
  },
  transition: "all 0.2s ease-in-out",
}));

const PokemonImage = styled(CardMedia)(({ theme }) => ({
  height: 120,
  backgroundSize: "contain",
  backgroundColor: "rgba(255, 255, 255, 0.3)",
  borderRadius: "50%",
  margin: "16px auto 8px auto",
  width: 120,
  border: "4px solid rgba(255, 255, 255, 0.5)",
}));

const StatItem = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: theme.spacing(0.5, 1),
  margin: theme.spacing(0.5, 0),
  backgroundColor: "rgba(255, 255, 255, 0.3)",
  borderRadius: theme.spacing(1),
  fontSize: "0.875rem",
}));

const PokemonCard = ({
  pokemon,
  onAddToCollection,
  onRemoveFromCollection,
  isInCollection,
  showRemove = false,
  isLoading = false,
}) => {
  const handleActionClick = (e) => {
    e.stopPropagation();
    if (showRemove) {
      onRemoveFromCollection(pokemon.id);
    } else if (isInCollection) {
      onRemoveFromCollection(pokemon.id);
    } else {
      onAddToCollection(pokemon);
    }
  };

  if (isLoading) {
    return (
      <StyledCard>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: 300,
          }}
        >
          <CircularProgress />
        </Box>
      </StyledCard>
    );
  }

  return (
    <StyledCard>
      <ActionButton
        isadded={isInCollection ? 1 : 0}
        onClick={handleActionClick}
        aria-label={
          isInCollection ? "Remove from collection" : "Add to collection"
        }
      >
        {showRemove ? (
          <Close fontSize="small" />
        ) : isInCollection ? (
          <Close fontSize="small" />
        ) : (
          <Add fontSize="small" />
        )}
      </ActionButton>

      <PokemonImage
        image={pokemon.sprites?.other?.["official-artwork"]?.front_default}
        title={pokemon.name}
      />

      <CardContent sx={{ flexGrow: 1, textAlign: "center", pt: 1 }}>
        <Typography
          variant="h6"
          component="h2"
          sx={{
            fontWeight: "bold",
            color: "#2d3436",
            mb: 1,
          }}
        >
          {pokemon.name}
        </Typography>

        <Box sx={{ mb: 2 }}>
          {pokemon.types.map((type) => (
            <Chip key={type.type.name} label={type.type.name} size="small" />
          ))}
        </Box>

        <Box>
          <StatItem>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              HP:
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontWeight: "bold", color: "#e74c3c" }}
            >
              {pokemon.stats.find((stat) => stat.stat.name === "hp")
                ?.base_stat || 0}
            </Typography>
          </StatItem>

          <StatItem>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              Attack:
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontWeight: "bold", color: "#e67e22" }}
            >
              {pokemon.stats.find((stat) => stat.stat.name === "attack")
                ?.base_stat || 0}
            </Typography>
          </StatItem>

          <StatItem>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              Defense:
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontWeight: "bold", color: "#27ae60" }}
            >
              {pokemon.stats.find((stat) => stat.stat.name === "defense")
                ?.base_stat || 0}
            </Typography>
          </StatItem>
        </Box>
      </CardContent>
    </StyledCard>
  );
};

export default PokemonCard;
