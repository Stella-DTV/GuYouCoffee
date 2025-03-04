using GuYou.Contracts.Base;
using System;
using static GuYou.Contracts.EntityEnum;

namespace GuYou.Contracts.DTOs
{
    public class CategoryDto : BaseEntity
    {
        public int CategoryId { get; set; }
        public string Name { get; set; }
        public CategoryType CategoryType { get; set; } // Add this line
        public string CategoryTypeName => CategoryType.ToString(); // Add this line
    }
}
