using AutoMapper;
using GuYou.Contracts.DTOs;
using GuYou.Contracts.DTOs.Paging;
using GuYou.Repositories.Repositories.Implements;
using GuYou.Services.Interfaces;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace GuYou.Services.Implements
{
    public class StickerService : IStickerService
    {
        private readonly StickerRepository _stickerRepository;
        private readonly IMapper _mapper;
        private readonly IUserContextService _userContextService;
        private readonly ITimeService _timeService;
        private readonly IAzureBlobService _azureBlobService;

        public StickerService(StickerRepository stickerRepository, IMapper mapper, IUserContextService userContextService, ITimeService timeService, IAzureBlobService azureBlobService)
        {
            _stickerRepository = stickerRepository;
            _mapper = mapper;
            _userContextService = userContextService;
            _timeService = timeService;
            _azureBlobService = azureBlobService;
        }

        public async Task<IEnumerable<StickerDTO>> GetAllStickersAsync()
        {
            var stickers = await _stickerRepository.GetAllAsync();
            return _mapper.Map<IEnumerable<StickerDTO>>(stickers);
        }

        public async Task<StickerDTO> GetStickerByIdAsync(int id)
        {
            var stickerEntity = await _stickerRepository.GetByIdAsync(id);
            return _mapper.Map<StickerDTO>(stickerEntity);
        }

        public async Task<StickerDTO> CreateStickerAsync(StickerDTO stickerDto, IFormFile image)
        {
            try
            {
                if (image != null)
                {
                    stickerDto.ImagePath = await _azureBlobService.UploadImageAsync(image);
                }

                var newSticker = _mapper.Map<Sticker>(stickerDto);

                newSticker.CreatedBy = _userContextService.GetCurrentUserId();
                newSticker.LastUpdatedBy = newSticker.CreatedBy;
                newSticker.CreatedTime = _timeService.SystemTimeNow;
                newSticker.LastUpdatedTime = _timeService.SystemTimeNow;

                var createdSticker = await _stickerRepository.CreateAsync(newSticker);
                return _mapper.Map<StickerDTO>(createdSticker);
            }
            catch (Exception ex)
            {
                throw new Exception("An error occurred while creating the sticker", ex);
            }
        }

        public async Task<bool> UpdateStickerAsync(StickerDTO stickerDto)
        {
            try
            {
                var existingSticker = await _stickerRepository.GetByIdAsync((int)stickerDto.StickerId);
                if (existingSticker == null)
                {
                    throw new Exception("Sticker not found");
                }
                _mapper.Map(stickerDto, existingSticker); // Map updated fields to existing entity
                existingSticker.LastUpdatedBy = _userContextService.GetCurrentUserId();
                existingSticker.LastUpdatedTime = _timeService.SystemTimeNow;
                return await _stickerRepository.UpdateAsync(existingSticker);
            }
            catch (Exception ex)
            {
                throw new Exception("An error occurred while updating the sticker", ex);
            }
        }

        public async Task<bool> DeleteStickerAsync(int id)
        {
            try
            {
                var entity = await _stickerRepository.GetByIdAsync(id);
                return await _stickerRepository.RemoveAsync(entity);
            }
            catch (Exception ex)
            {
                throw new Exception("An error occurred while deleting the sticker", ex);
            }
        }

        public async Task<PagedResult<StickerDTO>> GetPagedStickersAsync(PageRequest pageRequest)
        {
            var pagedStickers = await _stickerRepository.GetPagedStickersAsync(pageRequest);
            return new PagedResult<StickerDTO>
            {
                Items = _mapper.Map<List<StickerDTO>>(pagedStickers.Items),
                TotalCount = pagedStickers.TotalCount,
                PageSize = pagedStickers.PageSize,
                PageNumber = pagedStickers.PageNumber
            };
        }

        // New methods for Sticker objects
        public async Task<bool> ActivateStickerAsync(int id)
        {
            var sticker = await _stickerRepository.GetByIdAsync(id);
            if (sticker == null)
            {
                throw new Exception("Sticker not found.");
            }
            sticker.IsDelete = false;
            sticker.DeletedBy = null;
            sticker.DeletedTime = null;
            sticker.LastUpdatedBy = _userContextService.GetCurrentUserId();
            sticker.LastUpdatedTime = _timeService.SystemTimeNow;
            var result = await _stickerRepository.UpdateAsync(sticker);
            return result;
        }

        public async Task<bool> DeactivateStickerAsync(int id)
        {
            var sticker = await _stickerRepository.GetByIdAsync(id);
            if (sticker == null)
            {
                throw new Exception("Sticker not found.");
            }
            sticker.IsActive = false;
            sticker.IsDelete = true;
            sticker.DeletedBy = _userContextService.GetCurrentUserId();
            sticker.DeletedTime = _timeService.SystemTimeNow;
            sticker.LastUpdatedBy = _userContextService.GetCurrentUserId();
            sticker.LastUpdatedTime = _timeService.SystemTimeNow;
            var result = await _stickerRepository.UpdateAsync(sticker);
            return result;
        }

        public async Task<int> CountStickersAsync()
        {
            return await _stickerRepository.CountAsync();
        }

        public async Task<IEnumerable<StickerDTO>> GetStickersByCategoryAsync(string? categoryName, int? categoryId)
        {
            var stickers = await _stickerRepository.GetStickersByCategoryAsync(categoryName, categoryId);
            return _mapper.Map<IEnumerable<StickerDTO>>(stickers);
        }
    }
}
