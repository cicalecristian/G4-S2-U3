import { describe, expect, it } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import BookList from "../components/BookList"

const books = [
  { asin: "123", title: "Libro Uno", img: "img1.jpg" },
  { asin: "456", title: "Libro Due", img: "img2.jpg" },
]

describe("BookList border", () => {
  it("click on a book sets its border to red", () => {
    render(<BookList books={books} />)

    const cards = screen.getAllByTestId("book-card")
    fireEvent.click(cards[0])

    expect(cards[0]).toHaveStyle("border: 3px solid red")
    expect(cards[1]).toHaveStyle("border: none")
  })
})
