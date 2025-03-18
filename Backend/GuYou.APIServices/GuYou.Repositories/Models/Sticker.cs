using GuYou.Contracts.Base;
using GuYou.Repositories.Models;

public class Sticker : BaseEntity
{
    public int StickerId { get; set; }
    public string ImagePath { get; set; }
    public int? CategoryId { get; set; }
    public virtual Category? Category { get; set; }
    public ICollection<Packaging> Packagings { get; set; }
}
