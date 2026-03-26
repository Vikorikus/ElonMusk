import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import App from "./App";
import { expect, test, beforeEach } from "vitest";

const Wrapper = ({ children }: { children: React.ReactNode }) => (
  <MantineProvider>{children}</MantineProvider>
);

beforeEach(() => {
  let modalRoot = document.getElementById("modal-root");
  if (!modalRoot) {
    modalRoot = document.createElement("div");
    modalRoot.id = "modal-root";
    document.body.appendChild(modalRoot);
  }
});

test("Модалка открывается и закрывается", async () => {
  render(<App />, { wrapper: Wrapper });

  const openButtons = await screen.findAllByText(
    /See more/i,
    {},
    { timeout: 10000 },
  );
  const firstButton = openButtons[0];

  fireEvent.click(firstButton);

  const closeButton = screen.getByText(/Close/i);
  expect(closeButton).toBeInTheDocument();

  const overlay = screen.getByTestId("modal-overlay");
  fireEvent.click(overlay);

  await waitFor(
    () => {
      expect(screen.queryByText(/Close/i)).not.toBeInTheDocument();
    },
    { timeout: 5000 },
  );
}, 15000);
