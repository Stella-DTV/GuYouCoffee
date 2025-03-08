using GuYou.Contracts.DTOs.Paging;
using GuYou.Repositories.DbContext;
using GuYou.Repositories.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using static GuYou.Contracts.EntityEnum;

namespace GuYou.Repositories.Repositories.Implements
{
    public class CategoryRepository : GenericRepository<Category>
    {
        public CategoryRepository() { }

        public CategoryRepository(CoffeShopManagementContext context) : base(context) { }

        public async Task<List<Category>> GetAllAsync()
        {
            return await _context.Category
                .Include(c => c.Stickers)
                .Include(c => c.CoffeeMixes)
                .Include(c => c.Packagings)
                .ToListAsync();
        }
        public async Task<PagedResult<Category>> GetPagedCategorysAsync(PageRequest pageRequest)
        {
            var query = _context.Category
                .Include(c => c.Stickers)
                .Include(c => c.CoffeeMixes)
                .Include(c => c.Packagings)
                .Where(c => c.IsDelete != true && c.IsActive != false);

            return await query.CreatePagingAsync(pageRequest.PageNumber, pageRequest.PageSize);
        }
        public async Task<List<Category>> GetCategoriesByTypeAsync(string categoryTypeString)
        {
            if (Enum.TryParse(categoryTypeString, true, out CategoryType categoryType))
            {
                return await _context.Category
                    .Include(c => c.Stickers)
                    .Include(c => c.CoffeeMixes)
                    .Include(c => c.Packagings)
                    .Where(c => c.CategoryType == categoryType && c.IsDelete != true && c.IsActive != false)
                    .ToListAsync();
            }
            else
            {
                throw new ArgumentException("Invalid category type");
            }
        }

    }
}
