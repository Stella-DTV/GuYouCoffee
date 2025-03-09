using GuYou.Contracts.Base;
using System;

namespace GuYou.Contracts.DTOs
{
    public class StickerDTO : BaseEntity
    {
        public int? StickerId { get; set; }
        public string? ImagePath { get; set; }
        public int? CategoryId { get; set; }
        public string? CategoryName { get; set; }
    }
}
