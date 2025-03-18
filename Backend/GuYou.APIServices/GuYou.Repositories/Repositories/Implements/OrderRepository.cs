using GuYou.Contracts;
using GuYou.Contracts.DTOs.Paging;
using GuYou.Repositories.DbContext;
using GuYou.Repositories.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace GuYou.Repositories.Repositories.Implements
{
    public class OrderRepository : GenericRepository<Order>
    {
        public OrderRepository() { }

        public OrderRepository(CoffeShopManagementContext context) : base(context) { }

        public async Task<List<Order>> GetAllAsync()
        {
            return await _context.Order
                .Include(o => o.User)
                .Include(o => o.Discount)
                .Include(o => o.OrderDetails)
                .Include(o => o.Payments)
                .Include(o => o.ShippingDetail)
                .ToListAsync();
        }
        public async Task<Order> GetOrderByIdAsync(int orderId)
        {
            return await _context.Order
                .Include(o => o.User) // Include User information
                .Include(o => o.Discount) // Include Discount information
                .Include(o => o.OrderDetails) // Include OrderDetails
                    .ThenInclude(od => od.CoffeeMix) // Include CoffeeMix inside OrderDetails
                .Include(o => o.OrderDetails) // Reuse OrderDetails
                    .ThenInclude(od => od.Packaging) // Include Packaging inside OrderDetails
                .Include(o => o.Payments) // Include Payments
                .Include(o => o.ShippingDetail) // Include ShippingDetail
                .FirstOrDefaultAsync(o => o.OrderId == orderId); // Filter by OrderId
        }



        public async Task<PagedResult<Order>> GetPagedOrdersAsync(PageRequest pageRequest)
        {
            var query = _context.Order
                .Where(e => e.IsActive && !e.IsDelete)
                .Include(o => o.User)
                .Include(o => o.Discount)
                .Include(o => o.OrderDetails)
                .Include(o => o.Payments)
                .Include(o => o.ShippingDetail);

            return await query.CreatePagingAsync(pageRequest.PageNumber, pageRequest.PageSize);
        }
        public async Task<List<Order>> GetNearbyDayOrdersAsync()
        {
            return await _context.Order
                .OrderByDescending(o => o.OrderDate)
                .ToListAsync();
        }

        public async Task<int> GetTotalSoldOrdersAsync()
        {
            return await _context.Order
                .Where(o => o.IsActive && !o.IsDelete && o.Status == OrderStatus.Complete.GetName())
                .CountAsync();
        }
        public async Task<object> GetOrderStatisticsAsync(int? day, int? month, int? year)
        {
            // Default to the current year if no year is provided
            year ??= DateTime.Now.Year;

            IQueryable<Order> query = _context.Order.Where(o => o.IsActive && !o.IsDelete && o.Status == OrderStatus.Complete.GetName());

            // Filter by Year
            query = query.Where(o => o.OrderDate.Year == year.Value);

            // Filter by Month if provided
            if (month.HasValue)
            {
                query = query.Where(o => o.OrderDate.Month == month.Value);
            }

            // Filter by Day if provided
            if (day.HasValue)
            {
                query = query.Where(o => o.OrderDate.Day == day.Value);
            }

            // Calculate profits and total orders
            var totalProfit = await query.SumAsync(o => o.TotalAmount - o.DiscountAmount);
            var totalOrders = await query.CountAsync();

            // Return the statistics
            return new
            {
                Day = day,
                Month = month,
                Year = year,
                TotalProfit = totalProfit,
                TotalOrders = totalOrders
            };
        }
        public async Task<List<Order>> GetOrdersByUserIdAsync(string userId)
        {
            return await _context.Order
                .Where(o => o.UserId == userId && o.IsActive && !o.IsDelete) // Filter by UserId and Active orders
                .Include(o => o.OrderDetails) // Include OrderDetails
                    .ThenInclude(od => od.CoffeeMix) // Include CoffeeMix in OrderDetails
                .Include(o => o.OrderDetails)
                    .ThenInclude(od => od.Packaging) // Include Packaging in OrderDetails
                .Include(o => o.Discount) // Include Discount
                .Include(o => o.Payments) // Include Payments
                .Include(o => o.ShippingDetail) // Include ShippingDetail
                .ToListAsync();
        }

    }
}
