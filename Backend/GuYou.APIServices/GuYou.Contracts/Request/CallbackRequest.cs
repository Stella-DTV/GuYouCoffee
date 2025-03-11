using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GuYou.Contracts.Request
{
    public class CallbackRequest
    {
        public string Code { get; set; }
        public string TransactionId { get; set; }
        public bool Cancel { get; set; }
        public string Status { get; set; }
        public long OrderCode { get; set; }

    }
}
