using GuYou.Contracts.DTOs.Paging;
using GuYou.Repositories.DbContext;
using GuYou.Repositories.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace GuYou.Repositories.Repositories.Implements
{
    public class PackagingRepository : GenericRepository<Packaging>
    {
        public PackagingRepository() { }

        public PackagingRepository(CoffeShopManagementContext context) : base(context) { }

        public async Task<List<Packaging>> GetAllAsync()
        {
            return await _context.Packaging
                .Include(p => p.Category)
                .Include(p => p.Sticker)
                .ToListAsync();
        }
        public async Task<Packaging> GetDefaultAsync()
        {
            return await _context.Packaging
                .Include(p => p.Category)
                .Include(p => p.Sticker)
                .FirstOrDefaultAsync(p => p.isDefault == true);
        }
        public async Task<Packaging> GetByIdAsync(int id)
        {
            return await _context.Packaging
                .Include(p => p.Category)
                .Include(p => p.Sticker)
                .FirstOrDefaultAsync(p => p.PackagingId == id);
        }
        public async Task<PagedResult<Packaging>> GetPagedPackagingsAsync(PageRequest pageRequest)
        {
            var query = _context.Packaging
                .Include(p => p.Category)
                .Include(p => p.Sticker);

            return await query.CreatePagingAsync(pageRequest.PageNumber, pageRequest.PageSize);
        }
    }
}
