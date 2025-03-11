using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GuYou.Contracts.Request
{
    public class CallbackRequest
    {
        public string code { get; set; }
        public string id { get; set; }
        public bool cancel { get; set; }
        public string status { get; set; }
        public long orderCode { get; set; }

    }
}
