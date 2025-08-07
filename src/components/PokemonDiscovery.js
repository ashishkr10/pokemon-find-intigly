import React, { useEffect, useCallback } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Grid, Box, CircularProgress, Typography, Alert } from "@mui/material";
import PokemonCard from "./PokemonCard";
import { fetchPokemonList } from "../services/pokemonApi";
import { useCollection } from "../contexts/CollectionContext";

const PokemonDiscovery = () => {
  const { addToCollection, removeFromCollection, isPokemonInCollection } =
    useCollection();

  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ["pokemon"],
    queryFn: fetchPokemonList,
    getNextPageParam: (lastPage) => lastPage.nextPage,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });

  const observerRef = React.useRef();
  const loadMoreRef = React.useCallback(
    (node) => {
      if (isFetchingNextPage) return;
      if (observerRef.current) observerRef.current.disconnect();
      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasNextPage) {
          fetchNextPage();
        }
      });
      if (node) observerRef.current.observe(node);
    },
    [isFetchingNextPage, fetchNextPage, hasNextPage]
  );

  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const handleAddToCollection = useCallback(
    (pokemon) => {
      addToCollection(pokemon);
    },
    [addToCollection]
  );

  const handleRemoveFromCollection = useCallback(
    (pokemonId) => {
      removeFromCollection(pokemonId);
    },
    [removeFromCollection]
  );

  if (status === "loading") {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "400px",
        }}
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (status === "error") {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Error loading Pokemon: {error?.message || "Something went wrong"}
      </Alert>
    );
  }

  const allPokemon = data?.pages?.flatMap((page) => page.pokemon) || [];

  return (
    <Box>
      <Typography
        variant="h5"
        sx={{ mb: 3, textAlign: "center", fontWeight: "bold" }}
      >
        All Pokemon
      </Typography>

      <Grid container spacing={3}>
        {allPokemon.map((pokemon) => {
          return (
            <Grid item size={{ xs: 12, sm: 6, md: 4 }} key={pokemon.id}>
              <PokemonCard
                pokemon={pokemon}
                onAddToCollection={handleAddToCollection}
                onRemoveFromCollection={handleRemoveFromCollection}
                isInCollection={isPokemonInCollection(pokemon.id)}
              />
            </Grid>
          );
        })}
      </Grid>

      {isFetchingNextPage && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {hasNextPage && !isFetchingNextPage && (
        <Box ref={loadMoreRef} sx={{ height: 20, mt: 2 }} />
      )}

      {hasNextPage && (
        <Typography
          variant="body2"
          sx={{
            textAlign: "center",
            mt: 2,
            color: "text.secondary",
          }}
        >
          Loading more Pokemons...
        </Typography>
      )}

      {!hasNextPage && allPokemon.length > 0 && (
        <Typography
          variant="body2"
          sx={{
            textAlign: "center",
            mt: 4,
            color: "text.secondary",
            fontStyle: "italic",
          }}
        >
          You've seen all available Pokemon! 🎉
        </Typography>
      )}
    </Box>
  );
};

export default PokemonDiscovery;
