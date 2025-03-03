using AutoMapper;
using GuYou.Contracts.DTOs;
using GuYou.Contracts.DTOs.Paging;
using GuYou.Repositories.Models;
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
        private readonly CategoryRepository _categoryRepository;
        private readonly IMapper _mapper;
        private readonly IAzureBlobService _azureBlobService;
        private readonly IUserContextService _userContextService;
        private readonly ITimeService _timeService;

        public StickerService(CategoryRepository categoryRepository, IAzureBlobService azureBlobService, StickerRepository stickerRepository, IMapper mapper, IUserContextService userContextService, ITimeService timeService)
        {
            _categoryRepository = categoryRepository;
            _azureBlobService = azureBlobService;
            _stickerRepository = stickerRepository;
            _mapper = mapper;
            _userContextService = userContextService;
            _timeService = timeService;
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

        public async Task<StickerDTO> CreateStickerAsync(StickerDTO newStickerDto, IFormFile imageFile)
        {
            try
            {
                if (imageFile != null)
                {
                    newStickerDto.ImagePath = await _azureBlobService.UploadImageAsync(imageFile);
                }

                var newSticker = _mapper.Map<Sticker>(newStickerDto);

                // Reference the existing category
                var category = await _categoryRepository.GetByIdAsync((int)newStickerDto.CategoryId);
                if (category == null)
                {
                    throw new Exception("Category not found");
                }
                newSticker.Category = category;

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




        public async Task<bool> UpdateStickerAsync(StickerDTO updatedStickerDto)
        {
            try
            {
                var existingSticker = await _stickerRepository.GetByIdAsync((int)updatedStickerDto.StickerId);
                if (existingSticker == null)
                {
                    throw new Exception("Sticker not found");
                }
                _mapper.Map(updatedStickerDto, existingSticker); // Map updated fields to existing entity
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
    }
}
