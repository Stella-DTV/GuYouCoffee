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
        Task<StickerDTO> CreateStickerAsync(CreateStickerRequest stickerDto, IFormFile image);
        Task<bool> UpdateStickerAsync(StickerDTO stickerDto);
        Task<bool> DeleteStickerAsync(int id);
        Task<PagedResult<StickerDTO>> GetPagedStickersAsync(PageRequest pageRequest);
        Task<bool> ToggleStickerAsync(int id);
        Task<int> CountStickersAsync();
        Task<IEnumerable<StickerDTO>> GetStickersByCategoryAsync(string? categoryName, int? categoryId);
    }
}
