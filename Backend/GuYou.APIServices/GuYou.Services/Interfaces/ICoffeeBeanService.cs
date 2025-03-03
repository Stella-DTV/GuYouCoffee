using GuYou.Contracts.DTOs;
using GuYou.Contracts.DTOs.Paging;
using GuYou.Contracts.DTOs.UserDTO;
using GuYou.Contracts.Request;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GuYou.Services.Interfaces
{
    public interface ICoffeeBeanService
    {
        Task<IEnumerable<CoffeeBeanDto>> GetAllCoffeeBeansAsync();
        Task<CoffeeBeanDto> GetCoffeeBeanByIdAsync(int id);
        Task<CoffeeBeanDto> CreateCoffeeBeanAsync(CreateCoffeBeanRequest coffeeBeanDto);
        Task<bool> UpdateCoffeeBeanAsync(UpdateCoffeBeanRequest coffeeBeanDto);
        Task<bool> DeleteCoffeeBeanAsync(int id);
        Task<PagedResult<CoffeeBeanDto>> GetPagedCoffeeBeansAsync(PageRequest pageRequest);
    }

}
