import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Grid, Box, Typography, Paper } from "@mui/material";
import { styled } from "@mui/material/styles";
import SortablePokemonCard from "./SortablePokemonCard";
import { useCollection } from "../contexts/CollectionContext";

const EmptyState = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(8, 4),
  textAlign: "center",
  backgroundColor: "rgba(123, 104, 238, 0.1)",
  border: "2px dashed rgba(123, 104, 238, 0.3)",
  borderRadius: theme.spacing(2),
}));

const PokemonCollection = () => {
  const { collection, removeFromCollection, reorderCollection } =
    useCollection();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = collection.findIndex(
        (pokemon) => pokemon.id === active.id
      );
      const newIndex = collection.findIndex(
        (pokemon) => pokemon.id === over.id
      );

      const newOrder = arrayMove(collection, oldIndex, newIndex);
      reorderCollection(newOrder);
    }
  };

  if (collection.length === 0) {
    return (
      <Box>
        <Typography
          variant="h5"
          sx={{ mb: 3, textAlign: "center", fontWeight: "bold" }}
        >
          My Pokemon Collection
        </Typography>

        <EmptyState elevation={0}>
          <Typography variant="h6" sx={{ mb: 2, color: "primary.main" }}>
            🎯 Your collection is empty
          </Typography>
          <Typography variant="body1" sx={{ mb: 3, color: "text.secondary" }}>
            Start discovering Pokemon and add them to your personal collection!
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Click the + button on any Pokemon card to add it to your collection.
          </Typography>
        </EmptyState>
      </Box>
    );
  }

  return (
    <Box>
      <Typography
        variant="h5"
        sx={{ mb: 1, textAlign: "center", fontWeight: "bold" }}
      >
        My Pokemon Collection
      </Typography>

      <Typography
        variant="body2"
        sx={{
          mb: 3,
          textAlign: "center",
          color: "text.secondary",
        }}
      >
        You have {collection.length} Pokemon in your collection. Drag to
        reorder!
      </Typography>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={collection.map((pokemon) => pokemon.id)}
          strategy={verticalListSortingStrategy}
        >
          <Grid container spacing={3}>
            {collection.map((pokemon) => (
              <Grid item size={{ xs: 12, sm: 6, md: 4 }} key={pokemon.id}>
                <SortablePokemonCard
                  pokemon={pokemon}
                  onRemoveFromCollection={removeFromCollection}
                  showRemove={true}
                />
              </Grid>
            ))}
          </Grid>
        </SortableContext>
      </DndContext>

      <Box sx={{ mt: 4, textAlign: "center" }}>
        <Typography
          variant="body2"
          sx={{ color: "text.secondary", fontStyle: "italic" }}
        >
          💡 Tip: Drag and drop Pokemon cards to change their order in your
          collection
        </Typography>
      </Box>
    </Box>
  );
};

export default PokemonCollection;
