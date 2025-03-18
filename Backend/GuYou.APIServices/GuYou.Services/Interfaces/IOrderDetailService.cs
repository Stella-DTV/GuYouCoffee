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
    public interface IOrderDetailService
    {
        Task<IEnumerable<OrderDetailDTO>> GetAllOrderDetailsAsync();
        Task<OrderDetailDTO> GetOrderDetailByIdAsync(int id);
        Task<OrderDetailDTO> CreateOrderDetailAsync(CreateOrderDetailRequest orderDetailDto);
        Task<bool> UpdateOrderDetailAsync(OrderDetailDTO orderDetailDto);
        Task<bool> DeleteOrderDetailAsync(int id);
        Task<PagedResult<OrderDetailDTO>> GetPagedOrderDetailsAsync(PageRequest pageRequest);
    }

}
