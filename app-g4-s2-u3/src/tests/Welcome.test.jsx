import { describe, expect, it } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import Welcome from "../components/Welcome"

describe("initial mounting", () => {
  it("checks if Welcome is mounted correctly", () => {
    render(<Welcome />)
    const title = screen.getByText("Benvenuti in EpiBooks!")
    expect(title).toBeInTheDocument()
  })
})
