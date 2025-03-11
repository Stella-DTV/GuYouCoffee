using GuYou.Contracts.DTOs;
using GuYou.Contracts.DTOs.Paging;
using GuYou.Contracts.DTOs.UserDTO;
using GuYou.Contracts.Request;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GuYou.Services.Interfaces
{
    public interface ICoffeeMixService
    {
        Task<IEnumerable<CoffeeMixDTO>> GetAllCoffeeMixesAsync();
        Task<CoffeeMixDTO> GetCoffeeMixByIdAsync(int id);
        Task<CoffeeMixDTO> CreateCoffeeMixAsync(CreateCoffeeMixRequest request, IFormFile imageFile);
        Task<CoffeeMixDTO> CreateCoffeeMixForCustomerAsync(CreateCoffeeMixForCustomerRequest request);
        Task<CoffeeMixDTO> GetCoffeeMixByIdWithGramAsync(int id, int gram);
        Task<bool> UpdateCoffeeMixAsync(CoffeeMixUpdateRequest request, IFormFile image);
        Task<bool> DeleteCoffeeMixAsync(int id);
        Task<PagedResult<CoffeeMixDTO>> GetPagedCoffeeMixesAsync(PageRequest pageRequest);
        Task<PagedResult<CoffeeMixDTO>> GetPagedCoffeeMixesWithFilterAsync(PageRequest pageRequest, string? categoryName, double? weightInGrams = null, string? origin = null, string? roastType = null, string? recommendBrewingMethod = null, string? taste = null, double? caffeinePercent = null, double? bitterness = null, string? recommendFor = null, bool? isRecommend = null, int? categoryId = null);
        Task<IEnumerable<CoffeeMixDTO>> GetRecommendedCoffeeMixesAsync();
        Task<bool> ToggleCoffeeMixAsync(int id);
        Task<int> CountCoffeeMixesAsync();
    }

}
