using AutoMapper;
using GuYou.Contracts.DTOs;
using GuYou.Contracts.DTOs.UserDTO;
using GuYou.Contracts.Request;
using GuYou.Repositories.Models;
using Microsoft.AspNetCore.Identity;

namespace GuYou.Repositories.Configure
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<IdentityUser, UserDTO>().ReverseMap();
            CreateMap<User, UserDTO>().ReverseMap();
            CreateMap<User, UserResponse>().ReverseMap();
            CreateMap<User, UpdateUserDTO>().ReverseMap();
            CreateMap<IdentityRole, RoleResponse>().ReverseMap();

            // Category
            CreateMap<Category, CategoryDto>().ReverseMap();
            CreateMap<Category, CreateCategoryRequest>().ReverseMap();
            CreateMap<Category, UpdateCategoryRequest>().ReverseMap();

            // CoffeeBean
            CreateMap<CoffeeBean, CoffeeBeanDto>().ReverseMap();
            CreateMap<CoffeeBean, CreateCoffeBeanRequest>().ReverseMap();
            CreateMap<CoffeeBean, UpdateCoffeBeanRequest>().ReverseMap();

            // CoffeeMix
            CreateMap<CoffeeMix, CoffeeMixDTO>()
                .ForMember(dest => dest.CategoryName, opt => opt.MapFrom(src => src.Category.Name))
                .ForMember(dest => dest.CoffeeMixDetails, opt => opt.MapFrom(src => src.CoffeeMixDetails));
            CreateMap<CoffeeMix, CreateCoffeeMixRequest>().ReverseMap();

            // CoffeeMixDetail - Combine into a single CreateMap
            CreateMap<CoffeeMixDetail, CoffeeMixDetailDTO>()
                .ForMember(dest => dest.CoffeBeanName, opt => opt.MapFrom(src => src.CoffeeBean.Name));

            CreateMap<CoffeeMix, CreateCoffeeMixRequest>().ReverseMap();
            CreateMap<CoffeeMix, CreateCoffeeMixForCustomerRequest>().ReverseMap();

            // Discount
            CreateMap<Discount, DiscountDto>().ReverseMap();

            // Inventory
            CreateMap<Inventory, InventoryDto>().ReverseMap();

            // Order
            CreateMap<Order, OrderDto>().ReverseMap();

            // OrderDetail
            CreateMap<OrderDetail, OrderDetailDto>().ReverseMap();

            // Packaging
            CreateMap<Packaging, PackagingDto>()
            .ForMember(dest => dest.CategoryName, opt => opt.MapFrom(src => src.Category.Name))
            .ReverseMap();

            CreateMap<Packaging, CreatePackagingRequest>().ReverseMap();

            // Payment
            CreateMap<Payment, PaymentDto>().ReverseMap();

            // Review
            CreateMap<Review, ReviewDto>().ReverseMap();

            // ShippingDetail
            CreateMap<ShippingDetail, ShippingDetailDto>().ReverseMap();

            // Sticker
            CreateMap<Sticker, StickerDTO>()
                .ForMember(dest => dest.CategoryName, opt => opt.MapFrom(src => src.Category.Name));
            CreateMap<Sticker, StickerDTO>().ReverseMap();
        }
    }
}
