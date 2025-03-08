using GuYou.Contracts.DTOs.Paging;
using GuYou.Repositories.DbContext;
using GuYou.Repositories.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace GuYou.Repositories.Repositories.Implements
{
    public class StickerRepository : GenericRepository<Sticker>
    {
        public StickerRepository() { }

        public StickerRepository(CoffeShopManagementContext context) : base(context) { }

        public async Task<List<Sticker>> GetAllAsync()
        {
            return await _context.Sticker
                .Include(s => s.Category)
                .ToListAsync();
        }

        public async Task<PagedResult<Sticker>> GetPagedStickersAsync(PageRequest pageRequest)
        {
            var query = _context.Sticker
                .Where(e => e.IsActive && !e.IsDelete)
                .Include(s => s.Category);

            return await query.CreatePagingAsync(pageRequest.PageNumber, pageRequest.PageSize);
        }

        public async Task<List<Sticker>> GetStickersByCategoryAsync(string? categoryName, int? categoryId = null)
        {
            var query = _context.Sticker.Include(s => s.Category).AsQueryable();

            if (!string.IsNullOrEmpty(categoryName))
            {
                query = query.Where(s => s.Category.Name == categoryName);
            }

            if (categoryId.HasValue)
            {
                query = query.Where(s => s.Category.CategoryId == categoryId.Value);
            }

            return await query.ToListAsync();
        }


    }
}
