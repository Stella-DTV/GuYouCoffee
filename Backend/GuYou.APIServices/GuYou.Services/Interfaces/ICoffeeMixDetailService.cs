using GuYou.Contracts.DTOs;
using GuYou.Contracts.DTOs.Paging;
using GuYou.Contracts.DTOs.UserDTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GuYou.Services.Interfaces
{
    public interface ICoffeeMixDetailService
    {
        Task<IEnumerable<CoffeeMixDetailDTO>> GetAllCoffeeMixDetailsAsync();
        Task<CoffeeMixDetailDTO> GetCoffeeMixDetailByIdAsync(int id);
        Task<CoffeeMixDetailDTO> CreateCoffeeMixDetailAsync(CoffeeMixDetailDTO coffeeMixDetailDto);
        Task<bool> UpdateCoffeeMixDetailAsync(CoffeeMixDetailDTO coffeeMixDetailDto);
        Task<bool> DeleteCoffeeMixDetailAsync(int id);
        Task<PagedResult<CoffeeMixDetailDTO>> GetPagedCoffeeMixDetailsAsync(PageRequest pageRequest);
    }

}
