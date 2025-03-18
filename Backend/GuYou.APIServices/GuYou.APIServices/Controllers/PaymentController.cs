using GuYou.Contracts.DTOs;
using GuYou.Contracts.DTOs.Paging;
using GuYou.Services.Implements;
using GuYou.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Net.payOS.Types;
using Net.payOS;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using GuYou.Contracts.Request;
using GuYou.Contracts;

namespace GuYou.APIServices.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PaymentController : ControllerBase
    {
        private readonly IPaymentService _paymentService;
        private readonly IOrderService _orderService;
        private readonly IVnPayService _vnPayService;

        public PaymentController(IOrderService orderService, IPaymentService paymentService, IVnPayService vnPayService)
        {
            _orderService = orderService;
            _paymentService = paymentService;
            _vnPayService = vnPayService;
        }

        [HttpGet]
        public async Task<ActionResult<PagedResult<PaymentDto>>> GetPagedPayments([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10)
        {
            try
            {
                var pageRequest = new PageRequest { PageNumber = pageNumber, PageSize = pageSize };
                var payments = await _paymentService.GetPagedPaymentsAsync(pageRequest);
                return Ok(payments);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<PaymentDto>> GetPaymentById(int id)
        {
            try
            {
                var payment = await _paymentService.GetPaymentByIdAsync(id);
                return Ok(payment);
            }
            catch (NullReferenceException ex)
            {
                return NotFound(ex.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPost]
        public async Task<ActionResult<PaymentDto>> CreatePayment([FromBody] PaymentDto newPayment)
        {
            try
            {
                var createdPayment = await _paymentService.CreatePaymentAsync(newPayment);
                return CreatedAtAction(nameof(GetPaymentById), new { id = createdPayment.PaymentId }, createdPayment);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPut]
        public async Task<IActionResult> UpdatePayment([FromBody] PaymentDto updatedPayment)
        {
            try
            {
                await _paymentService.UpdatePaymentAsync(updatedPayment);
                return Ok();
            }
            catch (NullReferenceException ex)
            {
                return NotFound(ex.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePayment(int id)
        {
            try
            {
                await _paymentService.DeletePaymentAsync(id);
                return Ok();
            }
            catch (NullReferenceException ex)
            {
                return NotFound(ex.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPost("create-payment-payos")]
        public async Task<IActionResult> CreatePaymentPayOS([FromBody] CreatePaymentRequest model)
        {
            try
            {
                // Extract sensitive keys from environment variables
                var clientId = "223e769c-1356-489d-ba58-0b9944d6cd31";
                var apiKey = "b076a725-ff75-4a1f-8d3f-5e31f4fe81bc";
                var checksumKey = "efeceb158a864e06f0b44e34920d4c48369cf996284fdc4e2a7e0e040fe794ee";
                var order = await _orderService.GetOrderByIdAsync(model.OrderId);
                var payOS = new PayOS(clientId, apiKey, checksumKey);

                order = await _orderService.GetOrderByIdAsync(model.OrderId);

                if (order == null)
                {
                    return BadRequest("Order not found.");
                }

                if (order.Status == "PAID" || order.Status == "CANCELLED")
                {
                    return BadRequest("Order is either paid or cancelled.");
                }

                var domain = "https://localhost:7240/api/payment/callback-payos";

                var paymentLinkRequest = new PaymentData(
                    orderCode: order.OrderId,
                    amount: (int)model.Amount, // Use the amount from the model
                    description: model.PaymentMethod, // Use the description from the model
                    items: [new("Payment for GuYouCoffee", 1, (int)model.Amount)], // Use the items from the model
                    returnUrl: domain,
                    cancelUrl: domain
                );

                var response = await payOS.createPaymentLink(paymentLinkRequest);

                if (response != null && !string.IsNullOrEmpty(response.checkoutUrl))
                {
                    return Ok(response);
                }
                else
                {
                    throw new Exception("Failed to generate the payment URL.");
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, "An error occurred while creating the payment link." + ex.ToString());
            }
        }


        [HttpPost("create-payment-vnpay")]
        public ActionResult<string> CreatePaymentUrl([FromBody] PaymentDto model)
        {
            try
            {
                var url = _vnPayService.CreatePaymentUrl(model, HttpContext);
                return Ok(url);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpGet("callback")]
        public ActionResult<string> PaymentCallback()
        {
            try
            {
                var response = _vnPayService.PaymentExecute(Request.Query);
                return Ok(response);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
        [HttpGet("callback-payos")]
        public async Task<IActionResult> GetCallbackDetails([FromQuery] CallbackRequest request)
        {
            try
            {
                var responseData = new
                {
                    Code = request.code,
                    TransactionId = request.id,
                    Cancel = request.cancel,
                    Status = request.status,
                    OrderCode = request.orderCode
                };

                // Log the received parameters for debugging
                Console.WriteLine($"Code: {responseData.Code}");
                Console.WriteLine($"TransactionId: {responseData.TransactionId}");
                Console.WriteLine($"Cancel: {responseData.Cancel}");
                Console.WriteLine($"Status: {responseData.Status}");
                Console.WriteLine($"OrderCode: {responseData.OrderCode}");

                if (responseData != null)
                {
                    var order = await _orderService.GetOrderByIdAsync((int)responseData.OrderCode);

                    if (order == null)
                    {
                        return NotFound("Order not found.");
                    }

                    if ((responseData.Status == "PAID" && order.Status != OrderStatus.Complete.GetName()))
                    {
                        order.Status = OrderStatus.Complete.GetName();
                        await _orderService.UpdateOrderAsync(order);
                        return Ok(responseData);
                    }
                    else if ((responseData.Status == "CANCELLED" && order.Status != OrderStatus.Cancelled.GetName()))
                    {
                        order.Status = OrderStatus.Cancelled.GetName();
                        await _orderService.UpdateOrderAsync(order);
                        return Ok(responseData);
                    }
                    else if (responseData.Status == "PAID" || responseData.Status == "CANCELLED")
                    {
                        return NotFound($"Order already {responseData.Status.ToLower()}.");
                    }
                }

                return BadRequest("Invalid payment status or order already processed.");



            }
            catch (Exception ex)
            {
                // Log the error for debugging
                Console.WriteLine($"Exception: {ex.Message}");
                return StatusCode(500, ex.Message);
            }
        }
    }
}
