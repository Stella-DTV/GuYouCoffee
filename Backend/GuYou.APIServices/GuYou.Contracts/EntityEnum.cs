using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GuYou.Contracts
{
    public class EntityEnum
    {
        public enum CategoryType
        {
            CoffeeMix,
            Sticker,
            Packaging
        }
    }
    public enum OrderStatus
    {
        Complete = 1,
        Cancelled = 2,
        Processing = 3,
        Pending = 4
    }

    public static class OrderStatusExtensions
    {
        public static string GetName(this OrderStatus status)
        {
            switch (status)
            {
                case OrderStatus.Complete:
                    return "Complete";
                case OrderStatus.Cancelled:
                    return "Cancelled";
                case OrderStatus.Processing:
                    return "Processing";
                case OrderStatus.Pending:
                    return "Pending";
                default:
                    throw new ArgumentOutOfRangeException();
            }
        }
    }

}
