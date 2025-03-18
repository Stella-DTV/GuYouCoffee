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
        private readonly OrderRepository _orderRepository;
        private readonly PackagingRepository _packagingRepository;
        private readonly CoffeeMixRepository _coffeeMixRepository;
        private readonly IMapper _mapper;
        private readonly IUserContextService _userContextService;
        private readonly ITimeService _timeService;

        public OrderDetailServices(OrderRepository orderRepository, CoffeeMixRepository coffeeMixRepository,PackagingRepository packagingRepository, OrderDetailRepository orderDetailRepository, IMapper mapper, IUserContextService userContextService, ITimeService timeService)
        {
            _coffeeMixRepository = coffeeMixRepository;
            _orderRepository = orderRepository;
            _orderDetailRepository = orderDetailRepository;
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


        public async Task<OrderDetailDTO> CreateOrderDetailAsync(CreateOrderDetailRequest newOrderDetailDto)
        {
            try
            {
                var coffeeMix = await _coffeeMixRepository.GetByCoffeeMixIdAsync(newOrderDetailDto.CoffeeMixId);
                // Fetch Packaging details
                Packaging packaging;
                if (newOrderDetailDto.PackagingId == null)
                {
                    packaging = await _packagingRepository.GetDefaultAsync();
                    newOrderDetailDto.PackagingId = packaging.PackagingId;
                }
                else
                {
                    packaging = await _packagingRepository.GetByIdAsyncWithTracking((int)newOrderDetailDto.PackagingId);
                }
                if (newOrderDetailDto.CoffeeMixId == null)
                {
                    throw new Exception("CoffeeMixId cannot be null. Please provide a valid CoffeeMixId.");
                }

                // Fetch CoffeeMix details
                

                // Map and calculate price
                var newOrderDetail = _mapper.Map<OrderDetail>(newOrderDetailDto);
                newOrderDetail.UnitPrice = Math.Floor(((decimal)coffeeMix.Price * (int)newOrderDetail.Quantity) + ((decimal)packaging.Price)*(int)newOrderDetail.Quantity);
                
                // Create and save the order detail
                var createdOrderDetail = await _orderDetailRepository.CreateAsync(newOrderDetail);
                var order = await _orderRepository.GetByIdAsyncWithTracking(createdOrderDetail.OrderId);
                order.TotalAmount += newOrderDetail.UnitPrice;
                await _orderRepository.UpdateAsync(order);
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
                var entity = await _orderDetailRepository.GetByIdAsyncWithTracking(id);
                var order = await _orderRepository.GetByIdAsyncWithTracking(entity.OrderId);
                order.TotalAmount -= entity.UnitPrice;
                await _orderRepository.UpdateAsync(order);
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
