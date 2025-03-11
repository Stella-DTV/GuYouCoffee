
using GuYou.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using GuYou.Contracts.DTOs;
using GuYou.Contracts.DTOs.Paging;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using GuYou.Contracts.Request;
using Azure.Core;

namespace GuYou.APIServices.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CoffeeMixController : ControllerBase
    {
        private readonly ICoffeeMixService _coffeeMixService;

        public CoffeeMixController(ICoffeeMixService coffeeMixService)
        {
            _coffeeMixService = coffeeMixService;
        }

        [HttpGet]
        public async Task<ActionResult<PagedResult<CoffeeMixDTO>>> GetPagedCoffeeMixes([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10)
        {
            try
            {
                var pageRequest = new PageRequest { PageNumber = pageNumber, PageSize = pageSize };
                var coffeeMixes = await _coffeeMixService.GetPagedCoffeeMixesAsync(pageRequest);
                return Ok(coffeeMixes);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
        [HttpGet("Filter")]
        public async Task<ActionResult<PagedResult<CoffeeMixDTO>>> GetPagedCoffeeMixesWithFilter(
            [FromQuery] string? category,
            [FromQuery] int pageNumber = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] double? weightInGrams = null,
            [FromQuery] string? origin = null,
            [FromQuery] string? roastType = null,
            [FromQuery] string? recommendBrewingMethod = null,
            [FromQuery] string? taste = null,
            [FromQuery] double? caffeinePercent = null,
            [FromQuery] double? bitterness = null,
            [FromQuery] string? recommendFor = null,
            [FromQuery] bool? isRecommend = null,
            [FromQuery] int? categoryId = null)
        {
            try
            {
                var pageRequest = new PageRequest { PageNumber = pageNumber, PageSize = pageSize };
                var coffeeMixes = await _coffeeMixService.GetPagedCoffeeMixesWithFilterAsync(
                    pageRequest, category, weightInGrams, origin, roastType, recommendBrewingMethod, taste, caffeinePercent, bitterness, recommendFor, isRecommend, categoryId);
                return Ok(coffeeMixes);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpGet("GetAll")]
        public async Task<ActionResult<IEnumerable<CoffeeMixDTO>>> GetCoffeeMixes()
        {
            try
            {
                var recommendedCoffeeMixes = await _coffeeMixService.GetAllCoffeeMixesAsync();
                return Ok(recommendedCoffeeMixes);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }


        [HttpGet("{id}")]
        public async Task<ActionResult<CoffeeMixDTO>> GetCoffeeMixById(int id)
        {
            try
            {
                var coffeeMix = await _coffeeMixService.GetCoffeeMixByIdAsync(id);
                return Ok(coffeeMix);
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

        [HttpGet("{id}&{gram}")]
        public async Task<ActionResult<CoffeeMixDTO>> GetCoffeeMixByIdWithGram(int id, int gram)
        {
            try
            {
                var coffeeMix = await _coffeeMixService.GetCoffeeMixByIdWithGramAsync(id, gram);
                return Ok(coffeeMix);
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
        public async Task<ActionResult<CoffeeMixDTO>> CreateCoffeeMix([FromForm] CreateCoffeeMixRequest newCoffeeMix, IFormFile image)
        {
            try
            {
                var createdCoffeeMix = await _coffeeMixService.CreateCoffeeMixAsync(newCoffeeMix, image);
                return CreatedAtAction(nameof(GetCoffeeMixById), new { id = createdCoffeeMix.CoffeeMixId }, createdCoffeeMix);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPost("for-customer")]
        public async Task<ActionResult<CoffeeMixDTO>> CreateCoffeeMixForCustomer([FromForm] CreateCoffeeMixForCustomerRequest newCoffeeMix)
        {
            try
            {
                var createdCoffeeMix = await _coffeeMixService.CreateCoffeeMixForCustomerAsync(newCoffeeMix);
                return CreatedAtAction(nameof(GetCoffeeMixById), new { id = createdCoffeeMix.CoffeeMixId }, createdCoffeeMix);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPut]
        public async Task<IActionResult> UpdateCoffeeMix([FromForm] CoffeeMixUpdateRequest updatedCoffeeMix, IFormFile? imageFile)
        {
            try
            {
                var result = await _coffeeMixService.UpdateCoffeeMixAsync(updatedCoffeeMix, imageFile);
                if (result)
                {
                    return Ok(result);
                }
                return BadRequest("Update failed.");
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
        public async Task<IActionResult> DeleteCoffeeMix(int id)
        {
            try
            {
                await _coffeeMixService.DeleteCoffeeMixAsync(id);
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
        [HttpPut("{id}/toggle")]
        public async Task<IActionResult> ToggleCoffeeMix(int id)
        {
            try
            {
                var result = await _coffeeMixService.ToggleCoffeeMixAsync(id);
                if (result)
                {
                    var coffeeMix = await _coffeeMixService.GetCoffeeMixByIdAsync(id);
                    var message = coffeeMix.IsDelete ? "Coffee mix deactivated successfully." : "Coffee mix activated successfully.";
                    return Ok(new { message });
                }
                else
                {
                    return BadRequest("Failed to toggle the coffee mix.");
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }

        }
    }
}
