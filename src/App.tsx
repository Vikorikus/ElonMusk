import { useReducer, useEffect } from "react";
import {
  Container,
  Title,
  SimpleGrid,
  Text,
  Center,
  Loader,
} from "@mantine/core";
import { LaunchCard } from "./components/LaunchCard/LaunchCard";
import { Modal } from "./components/Modal/Modal";
import "./App.css";

interface Launch {
  mission_name: string;
  details: string | null;
  links: {
    mission_patch: string | null;
    mission_patch_small: string | null;
  };
  rocket: {
    rocket_name: string;
  };
}

const initialState = {
  launches: [],
  isLoading: false,
  error: null,
  selectedLaunch: null,
};

function launchReducer(state: any, action: any) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, isLoading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, isLoading: false, launches: action.payload };
    case "FETCH_ERROR":
      return { ...state, isLoading: false, error: action.payload };
    case "SELECT_LAUNCH":
      return { ...state, selectedLaunch: action.payload };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(launchReducer, initialState);

  useEffect(() => {
    const fetchLaunches = async () => {
      dispatch({ type: "FETCH_START" });
      try {
        const response = await fetch(
          "https://api.spacexdata.com/v3/launches?launch_year=2020",
        );
        if (!response.ok) throw new Error("Ошибка загрузки");
        const data = await response.json();
        dispatch({ type: "FETCH_SUCCESS", payload: data });
      } catch (err) {
        dispatch({
          type: "FETCH_ERROR",
          payload: "Ошибка сети. Попробуйте позже.",
        });
      }
    };
    fetchLaunches();
  }, []);

  return (
    <Container size="lg" py="xl">
      <Title ta="center" mb="xl">
        SpaceX Missions 2020
      </Title>

      {state.isLoading && (
        <Center mt="xl">
          <Loader size="xl" />
        </Center>
      )}

      {state.error && (
        <Text ta="center" c="red" fw={700} mt="xl">
          {state.error}
        </Text>
      )}

      {!state.isLoading && !state.error && (
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
          {state.launches.map((launch: Launch) => (
            <LaunchCard
              key={launch.mission_name}
              launch={launch}
              onOpen={(selected: Launch) =>
                dispatch({ type: "SELECT_LAUNCH", payload: selected })
              }
            />
          ))}
        </SimpleGrid>
      )}

      {state.selectedLaunch && (
        <Modal
          opened={true}
          onClose={() => dispatch({ type: "SELECT_LAUNCH", payload: null })}
        >
          <div className="modal-content">
            <img
              src={state.selectedLaunch.links.mission_patch || ""}
              alt="patch"
              className="modal-patch"
            />
            <Title order={3} mb="xs">
              {state.selectedLaunch.mission_name}
            </Title>
            <Text fw={700} c="dimmed" mb="sm">
              Rocket: {state.selectedLaunch.rocket.rocket_name}
            </Text>
            <Text size="sm" className="modal-details">
              {state.selectedLaunch.details ||
                "No details available for this mission."}
            </Text>
            <button
              className="modal-close-btn"
              onClick={() => dispatch({ type: "SELECT_LAUNCH", payload: null })}
            >
              Close
            </button>
          </div>
        </Modal>
      )}
    </Container>
  );
}

export default App;
