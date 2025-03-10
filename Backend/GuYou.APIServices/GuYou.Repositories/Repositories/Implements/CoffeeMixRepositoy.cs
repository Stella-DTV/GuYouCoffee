using GuYou.Contracts.DTOs.Paging;
using GuYou.Repositories.DbContext;
using GuYou.Repositories.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace GuYou.Repositories.Repositories.Implements
{
    public class CoffeeMixRepository : GenericRepository<CoffeeMix>
    {
        public CoffeeMixRepository() { }

        public CoffeeMixRepository(CoffeShopManagementContext context) : base(context) { }

        public async Task<List<CoffeeMix>> GetAllAsync()
        {
            return await _context.CoffeeMix
                .Include(cm => cm.CoffeeMixDetails)
                .ThenInclude(cmd => cmd.CoffeeBean)
                .Include(cm => cm.Category)
                .Include(cm => cm.Reviews)
                .ToListAsync();
        }
        public async Task<CoffeeMix> GetByCoffeeMixIdAsync(int id)
        {
            return await _context.CoffeeMix
                .Include(cm => cm.CoffeeMixDetails)
                    .ThenInclude(cmd => cmd.CoffeeBean) // Include CoffeeBean within CoffeeMixDetails
                .Include(cm => cm.Category)
                .Include(cm => cm.Reviews)
                .FirstOrDefaultAsync(cm => cm.CoffeeMixId == id);
        }


        public async Task<PagedResult<CoffeeMix>> GetPagedCoffeeMixesAsync(PageRequest pageRequest)
        {
            var query = _context.CoffeeMix
                .Include(cm => cm.CoffeeMixDetails)
                .Include(cm => cm.Reviews)
                .Where(c =>c.IsDelete != true && c.IsActive != false);

            return await query.CreatePagingAsync(pageRequest.PageNumber, pageRequest.PageSize);
        }
        public async Task<PagedResult<CoffeeMix>> GetPagedCoffeeMixesByCategoryAsync(PageRequest pageRequest, string category)
        {
            var query = _context.CoffeeMix
                .Include(cm => cm.CoffeeMixDetails)
                .Include(cm => cm.Reviews)
                .Where(c => c.Category.Name == category && c.IsDelete != true && c.IsActive != false);

            return await query.CreatePagingAsync(pageRequest.PageNumber, pageRequest.PageSize);
        }
        public async Task<List<CoffeeMix>> GetAllRecommendedAsync()
        {
            return await _context.CoffeeMix
                .Include(cm => cm.CoffeeMixDetails)
                .Include(cm => cm.Reviews)
                .Where(cm => cm.IsRecommend == true && cm.IsDelete != true && cm.IsActive != false)
                .ToListAsync();
        }
    }
}
