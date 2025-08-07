import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline, Container, Box } from "@mui/material";
import Header from "./components/Header";
import PokemonDiscovery from "./components/PokemonDiscovery";
import PokemonCollection from "./components/PokemonCollection";
import { CollectionProvider } from "./contexts/CollectionContext";

const theme = createTheme({
  palette: {
    primary: {
      main: "#7B68EE",
    },
    background: {
      default: "#f5f5f5",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  const [activeTab, setActiveTab] = useState("discover");

  return (
    <QueryClientProvider client={queryClient}>
      <CollectionProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Container maxWidth="lg">
            <Header activeTab={activeTab} setActiveTab={setActiveTab} />
            <Box sx={{ mt: 3 }}>
              {activeTab === "discover" ? (
                <PokemonDiscovery />
              ) : (
                <PokemonCollection />
              )}
            </Box>
          </Container>
        </ThemeProvider>
      </CollectionProvider>
    </QueryClientProvider>
  );
}

export default App;
