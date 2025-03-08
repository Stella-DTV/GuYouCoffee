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
        Task<bool> UpdateCoffeeMixAsync(CoffeeMixDTO coffeeMixDto);
        Task<bool> DeleteCoffeeMixAsync(int id);
        Task<PagedResult<CoffeeMixDTO>> GetPagedCoffeeMixesAsync(PageRequest pageRequest);
        Task<PagedResult<CoffeeMixDTO>> GetPagedCoffeeMixesbyCategoryAsync(PageRequest pageRequest, string categoryName);
        Task<IEnumerable<CoffeeMixDTO>> GetRecommendedCoffeeMixesAsync();
        Task<bool> ActivateCoffeeMixAsync(int id);
        Task<bool> DeactivateCoffeeMixAsync(int id);
        Task<int> CountCoffeeMixesAsync();
    }

}
