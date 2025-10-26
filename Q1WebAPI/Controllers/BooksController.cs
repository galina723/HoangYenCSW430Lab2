using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Q1WebAPI.Models;

namespace Q1WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BooksController : ControllerBase
    {
        private readonly LibraryContext _context;

        public BooksController(LibraryContext context)
        {
            _context = context;
        }

        // GET: api/books
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Book>>> GetBooks()
        {
            var books = await _context.Books.ToListAsync();
            return Ok(books);
        }

        // GET: api/books/{id}
        [HttpGet("{id:int}")]
        public async Task<ActionResult<Book>> GetBook(int id)
        {
            var book = await _context.Books.FindAsync(id);
            if (book == null)
                return NotFound(new { message = $"Id {id} not fount" });

            return Ok(book);
        }

        // POST: api/books
        [HttpPost]
        public async Task<ActionResult<Book>> CreateBook([FromBody] Book book)
        {
            if (book == null)
                return BadRequest(new { message = "Error" });

            // Không cho client set Id thủ công
            book.bookId = 0;

            _context.Books.Add(book);
            await _context.SaveChangesAsync();

            // Trả về object + location
            return CreatedAtAction(nameof(GetBook), new { id = book.bookId }, book);
        }

        // ================= PUT (UPDATE) =================
        // PUT: api/books/5
        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdateBook(int id, [FromBody] Book book)
        {
            if (book == null || id != book.bookId)
                return BadRequest(new { message = "Empty id" });

            var existing = await _context.Books.FindAsync(id);
            if (existing == null)
                return NotFound(new { message = $"Id {id} not fount" });

            existing.name = book.name;
            existing.description = book.description;
            existing.price = book.price;
            existing.note = book.note;

            await _context.SaveChangesAsync();
            return Ok(existing);
        }

        // DELETE: api/books/{id}
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteBook(int id)
        {
            var book = await _context.Books.FindAsync(id);
            if (book == null)
                return NotFound(new { message = $"Id {id} not fount" });

            _context.Books.Remove(book);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Deteted" });
        }
    }
}
