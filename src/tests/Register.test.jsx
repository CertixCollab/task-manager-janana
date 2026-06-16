import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Register from "../pages/Register";
import { BrowserRouter } from "react-router-dom";

test("register user successfully", async () => {

  render(
    <BrowserRouter>
      <Register />
    </BrowserRouter>
  );

  const input = screen.getByPlaceholderText(
    "Enter Name"
  );

  await userEvent.type(input, "Kasun");

  const button = screen.getByText("Register");

  await userEvent.click(button);

  expect(input.value).toBe("Kasun");
});