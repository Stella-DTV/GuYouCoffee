using GuYou.Contracts.Base;
using GuYou.Repositories.Configure;
using System;
using System.Collections.Generic;
using static GuYou.Contracts.EntityEnum;

namespace GuYou.Repositories.Models
{
    public class Category : BaseEntity
    {
        public int CategoryId { get; set; }
        public string Name { get; set; }
        public CategoryType CategoryType { get; set; } // Add this line

        public virtual ICollection<CoffeeMix> CoffeeMixes { get; set; }
        public virtual ICollection<Sticker> Stickers { get; set; }
        public virtual ICollection<Packaging> Packagings { get; set; }
    }
}
