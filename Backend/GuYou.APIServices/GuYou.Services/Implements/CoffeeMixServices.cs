using AutoMapper;
using GuYou.Contracts.DTOs;
using GuYou.Contracts.DTOs.Paging;
using GuYou.Contracts.Request;
using GuYou.Repositories.Models;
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
        private readonly CoffeeMixDetailRepository _coffeeMixDetailRepository;
        private readonly CoffeeBeanRepository _coffeeBeanRepository;
        private readonly CategoryRepository _categoryRepository;
        private readonly IAzureBlobService _azureBlobService;
        private readonly IMapper _mapper;
        private readonly IUserContextService _userContextService;
        private readonly ITimeService _timeService;

        public CoffeeMixServices(CoffeeMixDetailRepository coffeeMixDetailRepository, CoffeeBeanRepository coffeeBeanRepository, CategoryRepository categoryRepository, IAzureBlobService azureBlobService, CoffeeMixRepository coffeeMixRepository, IMapper mapper, IUserContextService userContextService, ITimeService timeService)
        {
            _coffeeMixDetailRepository = coffeeMixDetailRepository; 
            _coffeeBeanRepository = coffeeBeanRepository;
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
        public async Task<CoffeeMixDTO> GetCoffeeMixByIdWithGramAsync(int id, int gram)
        {
            var coffeeMixEntity = await _coffeeMixRepository.GetByCoffeeMixIdAsync(id);
            var coffeeMixDto = _mapper.Map<CoffeeMixDTO>(coffeeMixEntity);

            // Adjust price based on gram input
            decimal pricePerKilogram = (decimal)coffeeMixEntity.Price;
            decimal pricePerGram = pricePerKilogram / 1000m;
            coffeeMixDto.Price = pricePerGram * gram;

            return coffeeMixDto;
        }


        public async Task<CoffeeMixDTO> CreateCoffeeMixAsync(CreateCoffeeMixRequest newCoffeeMixDTO, IFormFile imageFile)
{
    try
    {
        if (imageFile != null)
        {
            newCoffeeMixDTO.ImagePath = await _azureBlobService.UploadImageAsync(imageFile);
        }

        // Map CoffeeMixDetails manually from the request to the entity
        var coffeeMixDetails = new List<CoffeeMixDetail>();
        foreach (var detail in newCoffeeMixDTO.CoffeeMixDetails)
        {
            coffeeMixDetails.Add(new CoffeeMixDetail
            {
                CoffeeBeanId = detail.CoffeeBeanId,
                Percentage = detail.Percentage
            });
        }

        var newCoffeeMix = _mapper.Map<CoffeeMix>(newCoffeeMixDTO);
        newCoffeeMix.CoffeeMixDetails = coffeeMixDetails;

        // Check if all CoffeeBeanIds in CoffeeMixDetails exist
        foreach (var detail in newCoffeeMix.CoffeeMixDetails)
        {
            var coffeeBeanExists = await _coffeeBeanRepository.GetByIdAsync((int)detail.CoffeeBeanId);
            if (coffeeBeanExists == null)
            {
                throw new Exception($"CoffeeBean with ID {detail.CoffeeBeanId} not found.");
            }
        }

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
        newCoffeeMix.IsRecommend = true;

        var createdCoffeeMix = await _coffeeMixRepository.CreateAsync(newCoffeeMix);


        return _mapper.Map<CoffeeMixDTO>(createdCoffeeMix);
    }
    catch (Exception ex)
    {
        throw new Exception("An error occurred while creating the coffee mix", ex);
    }
}


        public async Task<CoffeeMixDTO> CreateCoffeeMixForCustomerAsync(CreateCoffeeMixForCustomerRequest newCoffeeMixDTO)
        {
            try
            {
                // Check if all CoffeeBeanIds in CoffeeMixDetails exist
                foreach (var detail in newCoffeeMixDTO.CoffeeMixDetails)
                {
                    var coffeeBeanExists = await _coffeeBeanRepository.GetByIdAsync(detail.CoffeeBeanId);
                    if (coffeeBeanExists == null)
                    {
                        throw new Exception($"CoffeeBean with ID {detail.CoffeeBeanId} not found.");
                    }
                }

                var newCoffeeMix = _mapper.Map<CoffeeMix>(newCoffeeMixDTO);

                newCoffeeMix.CreatedBy = _userContextService.GetCurrentUserId();
                newCoffeeMix.LastUpdatedBy = newCoffeeMix.CreatedBy;
                newCoffeeMix.CreatedTime = _timeService.SystemTimeNow;
                newCoffeeMix.LastUpdatedTime = _timeService.SystemTimeNow;

                var createdCoffeeMix = await _coffeeMixRepository.CreateAsync(newCoffeeMix);

                // Create CoffeeMixDetails
                foreach (var detail in newCoffeeMixDTO.CoffeeMixDetails)
                {
                    var coffeeMixDetail = new CoffeeMixDetail
                    {
                        CoffeeMixId = createdCoffeeMix.CoffeeMixId,
                        CoffeeBeanId = detail.CoffeeBeanId,
                        Percentage = detail.Percentage
                    };
                    await _coffeeMixDetailRepository.CreateAsync(coffeeMixDetail);
                }

                return _mapper.Map<CoffeeMixDTO>(createdCoffeeMix);
            }
            catch (Exception ex)
            {
                throw new Exception("An error occurred while creating the coffee mix", ex);
            }
        }


        public async Task<bool> UpdateCoffeeMixAsync(CoffeeMixUpdateRequest request, IFormFile imageFile)
        {
            try
            {
                var existingCoffeeMix = await _coffeeMixRepository.GetByCoffeeMixIdAsync(request.CoffeeMixId);
                if (existingCoffeeMix == null)
                {
                    throw new Exception("Coffee mix not found");
                }

                // Handle image upload to Azure Blob Storage
                if (imageFile != null)
                {
                    existingCoffeeMix.ImagePath = await _azureBlobService.UploadImageAsync(imageFile);
                }

                // Update non-null properties of the CoffeeMix
                foreach (var property in request.GetType().GetProperties())
                {
                    var value = property.GetValue(request);
                    if (value != null)
                    {
                        var existingProperty = existingCoffeeMix.GetType().GetProperty(property.Name);
                        if (existingProperty != null && existingProperty.Name != nameof(existingCoffeeMix.CoffeeMixDetails)) // Exclude CoffeeMixDetails
                        {
                            existingProperty.SetValue(existingCoffeeMix, value);
                        }
                    }
                }
                // Ensure existingCoffeeMix.CoffeeMixDetails is initialized
                if (existingCoffeeMix.CoffeeMixDetails == null)
                {
                    existingCoffeeMix.CoffeeMixDetails = new List<CoffeeMixDetail>();
                }

                // Handle CoffeeMixDetails manually
                if (request.CoffeeMixDetails != null && request.CoffeeMixDetails.Any())
                {
                    foreach (var detailRequest in request.CoffeeMixDetails)
                    {
                        // Find the matching detail in the existing collection
                        var existingDetail = existingCoffeeMix.CoffeeMixDetails.FirstOrDefault(cmd => cmd.CoffeeMixDetailId == (int)detailRequest.CoffeeMixDetailId);

                        if (existingDetail != null)
                        {
                            // Check for changes and update the existing detail
                            bool hasChanges = existingDetail.CoffeeBeanId != detailRequest.CoffeeBeanId ||
                                              existingDetail.Percentage != detailRequest.Percentage;

                            if (hasChanges)
                            {
                                existingDetail.CoffeeBeanId = detailRequest.CoffeeBeanId;
                                existingDetail.Percentage = detailRequest.Percentage;

                                // Save changes for the individual detail
                                await _coffeeMixDetailRepository.UpdateAsync(existingDetail);
                            }
                        }
                        else
                        {
                            // Add a new detail if it doesn't exist
                            var newDetail = new CoffeeMixDetail
                            {
                                CoffeeBeanId = detailRequest.CoffeeBeanId,
                                Percentage = detailRequest.Percentage
                            };
                            existingCoffeeMix.CoffeeMixDetails.Add(newDetail);
                        }
                    }
                }



                // Update metadata
                existingCoffeeMix.LastUpdatedBy = _userContextService.GetCurrentUserId();
                existingCoffeeMix.LastUpdatedTime = _timeService.SystemTimeNow;

                // Save changes for the CoffeeMix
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

        public async Task<PagedResult<CoffeeMixDTO>> GetPagedCoffeeMixesWithFilterAsync(PageRequest pageRequest, string categoryName, double? weightInGrams = null, string? origin = null, string? roastType = null, string? recommendBrewingMethod = null, string? taste = null, double? caffeinePercent = null, double? bitterness = null, string? recommendFor = null, bool? isRecommend = null, int? categoryId = null)
        {
            var pagedCoffeeMixes = await _coffeeMixRepository.GetPagedCoffeeMixesWithFilterAsync(pageRequest, categoryName, weightInGrams, origin, roastType, recommendBrewingMethod, taste, caffeinePercent, bitterness, recommendFor, isRecommend, categoryId);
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

        // New methods for CoffeeMix objects
        public async Task<bool> ToggleCoffeeMixAsync(int id)
        {
            var coffeeMix = await _coffeeMixRepository.GetByIdAsync(id);
            if (coffeeMix == null)
            {
                throw new Exception("Coffee mix not found.");
            }

            if (coffeeMix.IsDelete)
            {
                // Activate the coffee mix
                coffeeMix.IsDelete = false;
                coffeeMix.DeletedBy = null;
                coffeeMix.DeletedTime = null;
                coffeeMix.IsActive = true;
            }
            else
            {
                // Deactivate the coffee mix
                coffeeMix.IsDelete = true;
                coffeeMix.DeletedBy = _userContextService.GetCurrentUserId();
                coffeeMix.DeletedTime = _timeService.SystemTimeNow;
                coffeeMix.IsActive = false;
            }

            coffeeMix.LastUpdatedBy = _userContextService.GetCurrentUserId();
            coffeeMix.LastUpdatedTime = _timeService.SystemTimeNow;

            var result = await _coffeeMixRepository.UpdateAsync(coffeeMix);
            return result;
        }


        public async Task<int> CountCoffeeMixesAsync()
        {
            return await _coffeeMixRepository.CountAsync();
        }
    }
}
