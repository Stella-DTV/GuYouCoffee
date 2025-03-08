using GuYou.Contracts.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GuYou.Contracts.Request
{
    public class CreateCoffeeMixRequest
    {
            public string? Name { get; set; }
            public string? ImagePath { get; set; }
            public string? Description { get; set; }
            public decimal? Price { get; set; }
            public double? WeightInGrams { get; set; }
            public string? Origin { get; set; }
            public string? RoastType { get; set; }
            public string? RecommendBrewingMethod { get; set; }
            public string? Taste { get; set; }
            public double? CaffeinePercent { get; set; }
            public double? Bitterness { get; set; }
            public string? RecommendFor { get; set; }
            public bool? IsRecommend { get; set; }
            public int? CategoryId { get; set; }
            public ICollection<CoffeeMixDetailDTO>? CoffeeMixDetails { get; set; }
    }
}
