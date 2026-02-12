import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import AllTheBooks from "../components/AllTheBooks"

describe("books returned", () => {
  it("check if return all the books", () => {
    render(<AllTheBooks />)

    const books = screen.getAllByTestId("elemento libro")
    expect(books).toHaveLength(150)
  })
})
