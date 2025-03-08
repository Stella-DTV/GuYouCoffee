using GuYou.Contracts.DTOs;
using GuYou.Contracts.DTOs.Paging;
using Microsoft.AspNetCore.Http;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace GuYou.Services.Interfaces
{
    public interface IStickerService
    {
        Task<IEnumerable<StickerDTO>> GetAllStickersAsync();
        Task<StickerDTO> GetStickerByIdAsync(int id);
        Task<StickerDTO> CreateStickerAsync(StickerDTO stickerDto, IFormFile image);
        Task<bool> UpdateStickerAsync(StickerDTO stickerDto);
        Task<bool> DeleteStickerAsync(int id);
        Task<PagedResult<StickerDTO>> GetPagedStickersAsync(PageRequest pageRequest);
        Task<bool> DeactivateStickerAsync(int id);
        Task<bool> ActivateStickerAsync(int id);
        Task<int> CountStickersAsync();
        Task<IEnumerable<StickerDTO>> GetStickersByCategoryAsync(string? categoryName, int? categoryId);
    }
}
