import Book from "../model/book.model.js";

export const getBook = async (req, resp) => {
    try {
        const book = await Book.find()
        resp.status(200).json(book)
    } catch {
        resp.status(500).json({message: "Unable to load books"})
    }
}
