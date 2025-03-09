using GuYou.Contracts.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GuYou.Contracts.Request
{
    public class CreateCoffeeMixForCustomerRequest
    {
            public double? WeightInGrams { get; set; }
            public ICollection<CreateCoffeeMixDetailRequest>? CoffeeMixDetails { get; set; }
    }
}
