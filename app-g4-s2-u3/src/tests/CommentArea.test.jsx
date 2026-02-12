import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import CommentArea from "../components/CommentArea"

describe("render AreaComment", () => {
  it("checks if CommentArea is render correctly", () => {
    render(<CommentArea />)
    const placeholder = screen.getByPlaceholderText("Inserisci qui il testo")
    expect(placeholder).toBeInTheDocument()
  })
})
