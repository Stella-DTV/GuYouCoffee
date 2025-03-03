using GuYou.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using GuYou.Contracts.DTOs;
using GuYou.Contracts.DTOs.Paging;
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
        public async Task<ActionResult<StickerDTO>> CreateSticker([FromForm] StickerDTO newSticker, IFormFile image)
        {
            try
            {
                var createdSticker = await _stickerService.CreateStickerAsync(newSticker, image);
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
                await _stickerService.UpdateStickerAsync(updatedSticker);
                return Ok();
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
                await _stickerService.DeleteStickerAsync(id);
                return Ok();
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
    }
}
