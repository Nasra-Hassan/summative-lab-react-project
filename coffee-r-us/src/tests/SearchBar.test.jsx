import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { test, expect, vi } from "vitest";

import SearchBar from "../components/SearchBar";

test("updates search input when user types", async () => {
  const user = userEvent.setup();
  const setSearchTerm = vi.fn();

  render(
    <SearchBar searchTerm="" setSearchTerm={setSearchTerm} />
  );

  const input = screen.getByPlaceholderText(/search/i);

  await user.type(input, "coffee");

  expect(setSearchTerm).toHaveBeenCalled();
});