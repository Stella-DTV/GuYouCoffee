using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GuYou.Contracts.DTOs
{
    public class OrderDetailDTO
    {
        public int OrderDetailId { get; set; }
        public int OrderId { get; set; }
        public int? CoffeeMixId { get; set; }
        public string? Name { get; set; }
        public int? PackagingId { get; set; }
        public string? FinalImagePath { get; set; }
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }

        // Optionally, if you want to include related data in the DTO:
        //public string PackagingName { get; set; }
        //public string CoffeeMixName { get; set; }
    }
    public class CreateOrderDetailRequest
    {
        public int OrderId { get; set; }
        public int CoffeeMixId { get; set; }
        public int? PackagingId { get; set; }
        public int Quantity { get; set; }
    }

}
