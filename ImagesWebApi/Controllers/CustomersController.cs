using ImagesWebApi.DBContext;
using ImagesWebApi.Entities;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ImagesWebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CustomersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CustomersController(AppDbContext context)
        {
            _context = context;
        }

        // Upload images
        [HttpPost("{customerId}/images")]
        public async Task<IActionResult> UploadImages(int customerId, [FromBody] List<string> base64Images)
        {
            var customer = await _context.Customers.Include(c => c.Images)
                              .FirstOrDefaultAsync(c => c.Id == customerId);

            if (customer == null) return NotFound("Customer not found");

            if (customer.Images.Count + base64Images.Count > 10)
                return BadRequest("Cannot upload more than 10 images.");

            foreach (var img in base64Images)
            {
                customer.Images.Add(new CustomerImage { Base64Data = img });
            }

            await _context.SaveChangesAsync();
            return Ok(customer.Images);
        }

        // List images
        [HttpGet("{customerId}/images")]
        public async Task<IActionResult> GetImages(int customerId)
        {
            var images = await _context.CustomerImages
                              .Where(i => i.CustomerId == customerId).ToListAsync();

            return Ok(images);
        }

        // Delete image
        [HttpDelete("images/{imageId}")]
        public async Task<IActionResult> DeleteImage(int imageId)
        {
            var image = await _context.CustomerImages.FindAsync(imageId);
            if (image == null) return NotFound("Image not found");

            _context.CustomerImages.Remove(image);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
