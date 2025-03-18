using GuYou.Contracts.Base;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GuYou.Contracts.DTOs
{
    public class ShippingDetailDto
    {
        public int ShippingDetailId { get; set; }
        public int OrderId { get; set; }
        public string Address { get; set; }
        public string City { get; set; }
        public string PhoneNumber { get; set; }
        public string? Name { get; set; }
        public string? Note { get; set; }
    }
    public class CreateShippingDetailRequest
    {
        public int OrderId { get; set; }
        public string Address { get; set; }
        public string City { get; set; }
        public string PhoneNumber { get; set; }
        public string? Name { get; set; }
        public string? Note { get; set; }
    }
}
