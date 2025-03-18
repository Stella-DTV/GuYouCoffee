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
            var coffemix = await _context.CoffeeMix
                .Include(cm => cm.CoffeeMixDetails)
                    .ThenInclude(cmd => cmd.CoffeeBean) // Include CoffeeBean within CoffeeMixDetails
                .Include(cm => cm.Category)
                .Include(cm => cm.Reviews)
                .FirstOrDefaultAsync(cm => cm.CoffeeMixId == id);
            return coffemix;
        }


        public async Task<PagedResult<CoffeeMix>> GetPagedCoffeeMixesAsync(PageRequest pageRequest)
        {
            var query = _context.CoffeeMix
                .Include(cm => cm.CoffeeMixDetails)
                .ThenInclude(cmd => cmd.CoffeeBean)
                .Include(cm => cm.Category)
                .Include(cm => cm.Reviews)
                .Where(c =>c.IsDelete != true && c.IsActive != false);

            return await query.CreatePagingAsync(pageRequest.PageNumber, pageRequest.PageSize);
        }
        public async Task<PagedResult<CoffeeMix>> GetPagedCoffeeMixesWithFilterAsync(PageRequest pageRequest, string category, double? weightInGrams = null, string? origin = null, string? roastType = null, string? recommendBrewingMethod = null, string? taste = null, double? caffeinePercent = null, double? bitterness = null, string? recommendFor = null, bool? isRecommend = null, int? categoryId = null)
        {
            var query = _context.CoffeeMix
                .Include(cm => cm.CoffeeMixDetails)
                .ThenInclude(cmd => cmd.CoffeeBean)
                .Include(cm => cm.Category)
                .Include(cm => cm.Reviews)
                .Where(c => c.IsDelete != true && c.IsActive != false);


            if (!string.IsNullOrEmpty(category))
            {
                query = query.Where(c => c.Category.Name == category);
            }
            if (weightInGrams.HasValue)
            {
                query = query.Where(c => c.WeightInGrams == weightInGrams.Value);
            }
            if (!string.IsNullOrEmpty(origin))
            {
                query = query.Where(c => c.Origin == origin);
            }
            if (!string.IsNullOrEmpty(roastType))
            {
                query = query.Where(c => c.RoastType == roastType);
            }
            if (!string.IsNullOrEmpty(recommendBrewingMethod))
            {
                query = query.Where(c => c.RecommendBrewingMethod == recommendBrewingMethod);
            }
            if (!string.IsNullOrEmpty(taste))
            {
                query = query.Where(c => c.Taste == taste);
            }
            if (caffeinePercent.HasValue)
            {
                query = query.Where(c => c.CaffeinePercent == caffeinePercent.Value);
            }
            if (bitterness.HasValue)
            {
                query = query.Where(c => c.Bitterness == bitterness.Value);
            }
            if (!string.IsNullOrEmpty(recommendFor))
            {
                query = query.Where(c => c.RecommendFor == recommendFor);
            }
            if (isRecommend.HasValue)
            {
                query = query.Where(c => c.IsRecommend == isRecommend.Value);
            }
            if (categoryId.HasValue)
            {
                query = query.Where(c => c.CategoryId == categoryId.Value);
            }

            return await query.CreatePagingAsync(pageRequest.PageNumber, pageRequest.PageSize);
        }

        public async Task<List<CoffeeMix>> GetAllRecommendedAsync()
        {
            return await _context.CoffeeMix
                .Include(cm => cm.CoffeeMixDetails)
                .ThenInclude(cmd => cmd.CoffeeBean)
                .Include(cm => cm.Category)
                .Include(cm => cm.Reviews)
                .Where(cm => cm.IsRecommend == true && cm.IsDelete != true && cm.IsActive != false)
                .ToListAsync();
        }
    }
}
