using GuYou.Contracts.DTOs;
using GuYou.Contracts.DTOs.Paging;
using GuYou.Contracts.DTOs.UserDTO;
using GuYou.Contracts.Request;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GuYou.Services.Interfaces
{
    public interface IPackagingService
    {
        Task<IEnumerable<PackagingDto>> GetAllPackagingsAsync();
        Task<PackagingDto> GetPackagingByIdAsync(int id);
        Task<PackagingDto> CreatePackagingAsync(CreatePackagingRequest packagingDto, IFormFile finalImage);
        Task<bool> UpdatePackagingAsync(PackagingDto packagingDto);
        Task<PackagingDto> GetDefaultPackaging();
        Task<bool> DeletePackagingAsync(int id);
        Task<PagedResult<PackagingDto>> GetPagedPackagingsAsync(PageRequest pageRequest);
    }

}
