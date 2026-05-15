import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { test, expect, vi } from "vitest";

import ProductForm from "../components/ProductForm";

test("submits form with user input", async () => {
  const user = userEvent.setup();
  const mockSubmit = vi.fn();

  render(<ProductForm onSubmit={mockSubmit} />);

  const nameInput = screen.getByLabelText(/coffee name/i);
  const button = screen.getByRole("button", { name: /submit/i });

  await user.type(nameInput, "Kenyan Roast");
  await user.click(button);

  expect(mockSubmit).toHaveBeenCalled();
});