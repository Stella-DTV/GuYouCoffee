namespace GuYou.Contracts.DTOs
{
    public class CoffeeMixDetailDTO
    {
        public int? CoffeeMixDetailId { get; set; }
        public int? CoffeeMixId { get; set; }
        public int CoffeeBeanId { get; set; }
        public string? CoffeBeanName { get; set; }
        public int Percentage { get; set; }
    }

}
