using AutoMapper;
using GuYou.Contracts.DTOs;
using GuYou.Contracts.DTOs.Paging;
using GuYou.Contracts.Request;
using GuYou.Repositories.Repositories.Implements;
using GuYou.Repositories.Repositories.Interfaces;
using GuYou.Services.Interfaces;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace GuYou.Services.Implements
{
    public class CoffeeMixServices : ICoffeeMixService
    {
        private readonly CoffeeMixRepository _coffeeMixRepository;
        private readonly CategoryRepository _categoryRepository ;
        private readonly IAzureBlobService _azureBlobService;
        private readonly IMapper _mapper;
        private readonly IUserContextService _userContextService;
        private readonly ITimeService _timeService;

        public CoffeeMixServices(CategoryRepository categoryRepository, IAzureBlobService azureBlobService, CoffeeMixRepository coffeeMixRepository, IMapper mapper, IUserContextService userContextService, ITimeService timeService)
        {
            _categoryRepository = categoryRepository;
            _coffeeMixRepository = coffeeMixRepository;
            _mapper = mapper;
            _userContextService = userContextService;
            _timeService = timeService;
            _azureBlobService = azureBlobService;   
        }

        public async Task<IEnumerable<CoffeeMixDTO>> GetAllCoffeeMixesAsync()
        {
            var coffeeMixes = await _coffeeMixRepository.GetAllAsync();
            return _mapper.Map<IEnumerable<CoffeeMixDTO>>(coffeeMixes);
        }

        public async Task<CoffeeMixDTO> GetCoffeeMixByIdAsync(int id)
        {
            var coffeeMixEntity = await _coffeeMixRepository.GetByCoffeeMixIdAsync(id);
            return _mapper.Map<CoffeeMixDTO>(coffeeMixEntity);
        }

        public async Task<CoffeeMixDTO> CreateCoffeeMixAsync(CreateCoffeeMixRequest newCoffeeMixDTO, IFormFile imageFile)
        {
            try
            {
                if (imageFile != null)
                {
                    newCoffeeMixDTO.ImagePath = await _azureBlobService.UploadImageAsync(imageFile);
                }

                var newCoffeeMix = _mapper.Map<CoffeeMix>(newCoffeeMixDTO);

                // Fetch and attach the category
                var category = await _categoryRepository.GetByIdAsync((int)newCoffeeMixDTO.CategoryId);
                if (category == null)
                {
                    throw new Exception("Category not found");
                }
                newCoffeeMix.Category = category;

                newCoffeeMix.CreatedBy = _userContextService.GetCurrentUserId();
                newCoffeeMix.LastUpdatedBy = newCoffeeMix.CreatedBy;
                newCoffeeMix.CreatedTime = _timeService.SystemTimeNow;
                newCoffeeMix.LastUpdatedTime = _timeService.SystemTimeNow;
                newCoffeeMix.ImagePath = newCoffeeMixDTO.ImagePath;

                var createdCoffeeMix = await _coffeeMixRepository.CreateAsync(newCoffeeMix);
                return _mapper.Map<CoffeeMixDTO>(createdCoffeeMix);
            }
            catch (Exception ex)
            {
                throw new Exception("An error occurred while creating the coffee mix", ex);
            }
        }



        public async Task<bool> UpdateCoffeeMixAsync(CoffeeMixDTO updatedCoffeeMixDTO)
        {
            try
            {
                var existingCoffeeMix = await _coffeeMixRepository.GetByIdAsync(updatedCoffeeMixDTO.CoffeeMixId);
                if (existingCoffeeMix == null)
                {
                    throw new Exception("Coffee mix not found");
                }
                _mapper.Map(updatedCoffeeMixDTO, existingCoffeeMix); // Map updated fields to existing entity
                existingCoffeeMix.LastUpdatedBy = _userContextService.GetCurrentUserId();
                existingCoffeeMix.LastUpdatedTime = _timeService.SystemTimeNow;
                return await _coffeeMixRepository.UpdateAsync(existingCoffeeMix);
            }
            catch (Exception ex)
            {
                throw new Exception("An error occurred while updating the coffee mix", ex);
            }
        }

        public async Task<bool> DeleteCoffeeMixAsync(int id)
        {
            try
            {
                var entity = await _coffeeMixRepository.GetByIdAsync(id);
                return await _coffeeMixRepository.RemoveAsync(entity);
            }
            catch (Exception ex)
            {
                throw new Exception("An error occurred while deleting the coffee mix", ex);
            }
        }

        public async Task<PagedResult<CoffeeMixDTO>> GetPagedCoffeeMixesAsync(PageRequest pageRequest)
        {
            var pagedCoffeeMixes = await _coffeeMixRepository.GetPagedCoffeeMixesAsync(pageRequest);
            return new PagedResult<CoffeeMixDTO>
            {
                Items = _mapper.Map<List<CoffeeMixDTO>>(pagedCoffeeMixes.Items),
                TotalCount = pagedCoffeeMixes.TotalCount,
                PageSize = pagedCoffeeMixes.PageSize,
                PageNumber = pagedCoffeeMixes.PageNumber
            };
        }
        public async Task<PagedResult<CoffeeMixDTO>> GetPagedCoffeeMixesbyCategoryAsync(PageRequest pageRequest, string categoryName)
        {
            var pagedCoffeeMixes = await _coffeeMixRepository.GetPagedCoffeeMixesByCategoryAsync(pageRequest, categoryName);
            return new PagedResult<CoffeeMixDTO>
            {
                Items = _mapper.Map<List<CoffeeMixDTO>>(pagedCoffeeMixes.Items),
                TotalCount = pagedCoffeeMixes.TotalCount,
                PageSize = pagedCoffeeMixes.PageSize,
                PageNumber = pagedCoffeeMixes.PageNumber
            };
        }
        public async Task<IEnumerable<CoffeeMixDTO>> GetRecommendedCoffeeMixesAsync()
        {
            var recommendedCoffeeMixes = await _coffeeMixRepository.GetAllRecommendedAsync();
            return _mapper.Map<IEnumerable<CoffeeMixDTO>>(recommendedCoffeeMixes);
        }
    }
}
