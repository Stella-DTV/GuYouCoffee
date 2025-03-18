using GuYou.Contracts.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GuYou.Contracts.Request
{
    public class CreatePackagingRequest
    {
        public string? Shape { get; set; }
        public string? Material { get; set; }
        public decimal? Price { get; set; }
        public int? CategoryId { get; set; }
        public int? StickerId{ get; set; }
        public string? Color { get; set; }
        public string? Pattern { get; set; }
        public string? TextMessage { get; set; }
    }
    public class PackagingUpdateRequest
    {
        public int PackagingId { get; set; }
        public string Color { get; set; }
        public string Shape { get; set; }
        public string Material { get; set; }
        public decimal Price { get; set; }
        public int CategoryId { get; set; }
        public StickerDTO Sticker { get; set; }
        public string Pattern { get; set; }
        public string? TextMessage { get; set; }
        public string? FinalImagePath { get; set; }
        public bool isDefault { get; set; }
        public string CategoryName { get; set; }
    }
}
