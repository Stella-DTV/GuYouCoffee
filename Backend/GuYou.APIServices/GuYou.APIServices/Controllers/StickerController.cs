using GuYou.Contracts.DTOs;
using GuYou.Contracts.DTOs.Paging;
using GuYou.Contracts.Request;
using GuYou.Services.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace GuYou.APIServices.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StickerController : ControllerBase
    {
        private readonly IStickerService _stickerService;

        public StickerController(IStickerService stickerService)
        {
            _stickerService = stickerService;
        }

        [HttpGet]
        public async Task<ActionResult<PagedResult<StickerDTO>>> GetPagedStickers([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10)
        {
            try
            {
                var pageRequest = new PageRequest { PageNumber = pageNumber, PageSize = pageSize };
                var stickers = await _stickerService.GetPagedStickersAsync(pageRequest);
                return Ok(stickers);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<StickerDTO>> GetStickerById(int id)
        {
            try
            {
                var sticker = await _stickerService.GetStickerByIdAsync(id);
                return Ok(sticker);
            }
            catch (NullReferenceException ex)
            {
                return NotFound(ex.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPost]
        public async Task<ActionResult<StickerDTO>> CreateSticker([FromForm] StickerDTO stickerDto, IFormFile image)
        {
            try
            {
                var createdSticker = await _stickerService.CreateStickerAsync(stickerDto, image);
                return CreatedAtAction(nameof(GetStickerById), new { id = createdSticker.StickerId }, createdSticker);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPut]
        public async Task<IActionResult> UpdateSticker([FromBody] StickerDTO updatedSticker)
        {
            try
            {
                var result = await _stickerService.UpdateStickerAsync(updatedSticker);
                return Ok(new { success = result });
            }
            catch (NullReferenceException ex)
            {
                return NotFound(ex.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSticker(int id)
        {
            try
            {
                var result = await _stickerService.DeleteStickerAsync(id);
                return Ok(new { success = result });
            }
            catch (NullReferenceException ex)
            {
                return NotFound(ex.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // New endpoints for activating, deactivating, counting stickers, and getting stickers by category

        [HttpPut("{id}/activate")]
        public async Task<IActionResult> ActivateSticker(int id)
        {
            try
            {
                var result = await _stickerService.ActivateStickerAsync(id);
                if (result)
                {
                    return Ok(new { message = "Sticker activated successfully." });
                }
                else
                {
                    return BadRequest("Failed to activate the sticker.");
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPut("{id}/deactivate")]
        public async Task<IActionResult> DeactivateSticker(int id)
        {
            try
            {
                var result = await _stickerService.DeactivateStickerAsync(id);
                if (result)
                {
                    return Ok(new { message = "Sticker deactivated successfully." });
                }
                else
                {
                    return BadRequest("Failed to deactivate the sticker.");
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpGet("count")]
        public async Task<ActionResult<int>> CountStickers()
        {
            try
            {
                var count = await _stickerService.CountStickersAsync();
                return Ok(count);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpGet("category")]
        public async Task<ActionResult<IEnumerable<StickerDTO>>> GetStickersByCategory([FromQuery] string? categoryName, [FromQuery] int? categoryId)
        {
            try
            {
                var stickers = await _stickerService.GetStickersByCategoryAsync(categoryName, categoryId);
                return Ok(stickers);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
    }
}
