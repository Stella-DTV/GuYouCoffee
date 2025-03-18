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
    public interface IOrderService
    {
        Task<IEnumerable<OrderDto>> GetAllOrdersAsync();
        Task<OrderDto> GetOrderByIdAsync(int id);
        Task<OrderDto> CreateOrderAsync(CreateOrderRequest orderDto);
        Task<bool> UpdateOrderAsync(OrderDto orderDto);
        Task<bool> DeleteOrderAsync(int id);
        Task<PagedResult<OrderDto>> GetPagedOrdersAsync(PageRequest pageRequest);
        Task<List<OrderDto>> GetNearbyDayOrdersAsync(); // New method
        Task<int> GetTotalSoldOrdersAsync(); // New method
        Task<object> GetOrderStatisticsAsync(int? day, int? month, int? year);
        Task<List<OrderDto>> GetUserOrdersAsync();
    }

}
