using GuYou.Contracts.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GuYou.Contracts.Request
{
    public class CreateOrderRequest
    {
        public string PaymentMethod { get; set; }
        public int? DiscountId { get; set; }
    }
}
