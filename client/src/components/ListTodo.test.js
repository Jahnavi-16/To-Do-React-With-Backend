import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ListToDo from "./ListTodo";

jest.mock("axios");
const axios = require("axios");

test("loads todos and removes a todo after delete", async () => {
  axios.get.mockResolvedValue({
    data: [{ todo_id: 1, item: "Write tests", completed: false }],
  });
  axios.delete.mockResolvedValue({ statusText: "OK" });
  axios.patch.mockResolvedValue({ data: { todo_id: 1, item: "Write tests", completed: true } });

  render(<ListToDo />);

  expect(await screen.findByText("Write tests")).toBeTruthy();
  fireEvent.click(screen.getByRole("checkbox", { name: "Complete Write tests" }));
  await waitFor(() => expect(axios.patch).toHaveBeenCalledWith("http://localhost:5000/todos/1", { completed: true }));

  fireEvent.click(screen.getByRole("button", { name: "Delete" }));

  await waitFor(() => {
    expect(screen.queryByText("Write tests")).toBeNull();
  });
  expect(axios.delete).toHaveBeenCalledWith("http://localhost:5000/todos/1");
});
