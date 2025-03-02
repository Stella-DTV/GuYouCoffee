using GuYou.Contracts.Base;
using GuYou.Repositories.Configure;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GuYou.Repositories.Models
{
    public class Category : BaseEntity
    {
        public int CategoryId { get; set; }
        public string Name { get; set; }
        public CategoryType Type { get; set; }  // Add this property
        public virtual ICollection<CoffeeMix> CoffeeMixes { get; set; }
        public virtual ICollection<Sticker> Stickers { get; set; }
        public virtual ICollection<Packaging> Packagings { get; set; }
    }
}
