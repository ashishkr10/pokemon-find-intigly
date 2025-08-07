import React, { createContext, useContext, useReducer, useEffect } from "react";

const CollectionContext = createContext();

const STORAGE_KEY = "pokemon_collection";

const collectionReducer = (state, action) => {
  switch (action.type) {
    case "LOAD_COLLECTION":
      return action.payload;
    case "ADD_POKEMON":
      if (state.some((pokemon) => pokemon.id === action.payload.id)) {
        return state;
      }
      return [...state, action.payload];
    case "REMOVE_POKEMON":
      return state.filter((pokemon) => pokemon.id !== action.payload);
    case "REORDER_COLLECTION":
      return action.payload;
    default:
      return state;
  }
};

export const CollectionProvider = ({ children }) => {
  const [collection, dispatch] = useReducer(collectionReducer, []);

  useEffect(() => {
    try {
      const savedCollection = localStorage.getItem(STORAGE_KEY);
      if (savedCollection) {
        dispatch({
          type: "LOAD_COLLECTION",
          payload: JSON.parse(savedCollection),
        });
      }
    } catch (error) {
      console.error("Error loading collection from localStorage:", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
    } catch (error) {
      console.error("Error saving collection to localStorage:", error);
    }
  }, [collection]);

  const addToCollection = (pokemon) => {
    dispatch({ type: "ADD_POKEMON", payload: pokemon });
  };

  const removeFromCollection = (pokemonId) => {
    dispatch({ type: "REMOVE_POKEMON", payload: pokemonId });
  };

  const reorderCollection = (newOrder) => {
    dispatch({ type: "REORDER_COLLECTION", payload: newOrder });
  };

  const isPokemonInCollection = (pokemonId) => {
    return collection.some((pokemon) => pokemon.id === pokemonId);
  };

  const value = {
    collection,
    addToCollection,
    removeFromCollection,
    reorderCollection,
    isPokemonInCollection,
  };

  return (
    <CollectionContext.Provider value={value}>
      {children}
    </CollectionContext.Provider>
  );
};

export const useCollection = () => {
  const context = useContext(CollectionContext);
  if (!context) {
    throw new Error("Context Error occured");
  }
  return context;
};
