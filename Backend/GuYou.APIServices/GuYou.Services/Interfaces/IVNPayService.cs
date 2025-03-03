using GuYou.Contracts.DTOs;
using GuYou.Contracts.Response;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GuYou.Services.Interfaces
{
    public interface IVnPayService
    {
        string CreatePaymentUrl(PaymentDto model, HttpContext context);
        PaymentResponse PaymentExecute(IQueryCollection collections);
    }
}
