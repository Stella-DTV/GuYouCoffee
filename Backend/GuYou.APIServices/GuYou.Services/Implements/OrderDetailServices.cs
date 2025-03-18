using AutoMapper;
using GuYou.Contracts.DTOs;
using GuYou.Contracts.DTOs.Paging;
using GuYou.Contracts.DTOs.UserDTO;
using GuYou.Repositories.Models;
using GuYou.Repositories.Repositories.Implements;
using GuYou.Repositories.Repositories.Interfaces;
using GuYou.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace GuYou.Services.Implements
{
    public class OrderDetailServices : IOrderDetailService
    {
        private readonly OrderDetailRepository _orderDetailRepository;
        private readonly PackagingRepository _packagingRepository;  
        private readonly IMapper _mapper;
        private readonly IUserContextService _userContextService;
        private readonly ITimeService _timeService;

        public OrderDetailServices(PackagingRepository packagingRepository, OrderDetailRepository orderDetailRepository, IMapper mapper, IUserContextService userContextService, ITimeService timeService)
        {
            _packagingRepository = packagingRepository;
            _orderDetailRepository = orderDetailRepository;
            _mapper = mapper;
            _userContextService = userContextService;
            _timeService = timeService;
        }

        public async Task<IEnumerable<OrderDetailDTO>> GetAllOrderDetailsAsync()
        {
            var orderDetails = await _orderDetailRepository.GetAllAsync();
            return _mapper.Map<IEnumerable<OrderDetailDTO>>(orderDetails);
        }

        public async Task<OrderDetailDTO> GetOrderDetailByIdAsync(int id)
        {
            var orderDetailEntity = await _orderDetailRepository.GetByIdAsync(id);
            return _mapper.Map<OrderDetailDTO>(orderDetailEntity);
        }

        public async Task<OrderDetailDTO> CreateOrderDetailAsync(CreateOrderDetailRequest  newOrderDetailDto)
        {
            try
            {
                if (newOrderDetailDto.PackagingId == null)
                {
                    var defaultPack = await _packagingRepository.GetDefaultAsync();
                    newOrderDetailDto.PackagingId = defaultPack.PackagingId;
                }
                var newOrderDetail = _mapper.Map<OrderDetail>(newOrderDetailDto);
                var createdOrderDetail = await _orderDetailRepository.CreateAsync(newOrderDetail);
                return _mapper.Map<OrderDetailDTO>(createdOrderDetail);
            }
            catch (Exception ex)
            {
                throw new Exception("An error occurred while creating the order detail", ex);
            }
        }

        public async Task<bool> UpdateOrderDetailAsync(OrderDetailDTO updatedOrderDetailDto)
        {
            try
            {
                var existingOrderDetail = await _orderDetailRepository.GetByIdAsync(updatedOrderDetailDto.OrderDetailId);
                if (existingOrderDetail == null)
                {
                    throw new Exception("Order detail not found");
                }
                _mapper.Map(updatedOrderDetailDto, existingOrderDetail); // Map updated fields to existing entity
                return await _orderDetailRepository.UpdateAsync(existingOrderDetail);
            }
            catch (Exception ex)
            {
                throw new Exception("An error occurred while updating the order detail", ex);
            }
        }

        public async Task<bool> DeleteOrderDetailAsync(int id)
        {
            try
            {
                var entity = await _orderDetailRepository.GetByIdAsync(id);
                return await _orderDetailRepository.RemoveAsync(entity);
            }
            catch (Exception ex)
            {
                throw new Exception("An error occurred while deleting the order detail", ex);
            }
        }

        public async Task<PagedResult<OrderDetailDTO>> GetPagedOrderDetailsAsync(PageRequest pageRequest)
        {
            var pagedOrderDetails = await _orderDetailRepository.GetPagedOrderDetailsAsync(pageRequest);
            return new PagedResult<OrderDetailDTO>
            {
                Items = _mapper.Map<List<OrderDetailDTO>>(pagedOrderDetails.Items),
                TotalCount = pagedOrderDetails.TotalCount,
                PageSize = pagedOrderDetails.PageSize,
                PageNumber = pagedOrderDetails.PageNumber
            };
        }
    }
}
