using AutoMapper;
using GuYou.Contracts.DTOs.UserDTO;
using GuYou.Contracts.DTOs;
using GuYou.Contracts.Request;
using GuYou.Repositories.Models;
using Microsoft.AspNetCore.Identity;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        // IdentityUser and User Mappings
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
        CreateMap<CoffeeMix, CreateCoffeeMixForCustomerRequest>().ReverseMap();
        CreateMap<CreateCoffeeMixRequest, CoffeeMix>()
            .ForMember(dest => dest.CoffeeMixDetails, opt => opt.MapFrom(src => src.CoffeeMixDetails));
        CreateMap<CoffeeMixUpdateRequest, CoffeeMix>()
            .ForMember(dest => dest.Reviews, opt => opt.Ignore());

        // CoffeeMixDetail
        CreateMap<CoffeeMixDetail, CoffeeMixDetailDTO>()
            .ForMember(dest => dest.CoffeBeanName, opt => opt.MapFrom(src => src.CoffeeBean.Name));
        CreateMap<CreateCoffeeMixDetailRequest, CoffeeMixDetail>().ReverseMap();
        CreateMap<CoffeeMixDetailUpdateRequest, CoffeeMixDetail>().ReverseMap();

        // Discount
        CreateMap<Discount, DiscountDto>().ReverseMap();

        // Inventory
        CreateMap<Inventory, InventoryDto>().ReverseMap();

        // Order
        CreateMap<Order, OrderDto>().ReverseMap();
        CreateMap<Order, CreateOrderRequest>().ReverseMap();
        CreateMap<OrderDto, CreateOrderRequest>().ReverseMap();

        // OrderDetail
        CreateMap<OrderDetail, OrderDetailDTO>()
            .ForMember(dest => dest.Name, opt => opt.MapFrom(src => src.CoffeeMix != null ? src.CoffeeMix.Name : null)) // Map Name from CoffeeMix
            .ForMember(dest => dest.FinalImagePath, opt => opt.MapFrom(src => src.Packaging != null ? src.Packaging.FinalImagePath : null)) // Map FinalImagePath from Packaging
            .ReverseMap();
        CreateMap<OrderDetail, CreateOrderDetailRequest>().ReverseMap();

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
        CreateMap<ShippingDetail, CreateShippingDetailRequest>().ReverseMap();

        // Sticker
        CreateMap<Sticker, StickerDTO>()
            .ForMember(dest => dest.CategoryName, opt => opt.MapFrom(src => src.Category.Name));
        CreateMap<StickerDTO, Sticker>().ReverseMap();
        CreateMap<Sticker, CreateStickerRequest>().ReverseMap();
    }
}
