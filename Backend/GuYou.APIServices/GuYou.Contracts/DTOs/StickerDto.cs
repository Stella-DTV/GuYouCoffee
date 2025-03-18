using GuYou.Contracts.Base;
using System;
using System.Text.Json.Serialization;

namespace GuYou.Contracts.DTOs
{
    public class StickerDTO : BaseEntity
    {
        public int? StickerId { get; set; }
        public string? ImagePath { get; set; }
        public int? CategoryId { get; set; }
        public string? CategoryName { get; set; }
    }
    public class CreateStickerRequest
    {
        [JsonIgnore]
        public string? ImagePath { get; set; }
        public int? CategoryId { get; set; }
    }
}
