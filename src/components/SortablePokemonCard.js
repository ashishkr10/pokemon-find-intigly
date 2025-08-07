import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";
import PokemonCard from "./PokemonCard";
import { DragIndicator } from "@mui/icons-material";

const SortableContainer = styled(Box)(({ theme, isDragging }) => ({
  cursor: isDragging ? "grabbing" : "grab",
  position: "relative",
  transition: "transform 200ms ease",
  "&:hover .drag-handle": {
    opacity: 1,
  },
}));

const DragHandle = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: 8,
  left: 8,
  zIndex: 1,
  backgroundColor: "rgba(0, 0, 0, 0.6)",
  borderRadius: "50%",
  width: 32,
  height: 32,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "white",
  opacity: 0,
  transition: "opacity 0.2s ease-in-out",
  cursor: "grab",
  "&:hover": {
    backgroundColor: "rgba(0, 0, 0, 0.8)",
  },
  "&:active": {
    cursor: "grabbing",
  },
}));

const SortablePokemonCard = ({
  pokemon,
  onRemoveFromCollection,
  showRemove,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: pokemon.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.8 : 1,
  };

  return (
    <SortableContainer ref={setNodeRef} style={style} isDragging={isDragging}>
      <DragHandle className="drag-handle" {...attributes} {...listeners}>
        <DragIndicator fontSize="small" />
      </DragHandle>

      <PokemonCard
        pokemon={pokemon}
        onRemoveFromCollection={onRemoveFromCollection}
        isInCollection={true}
        showRemove={showRemove}
      />
    </SortableContainer>
  );
};

export default SortablePokemonCard;
