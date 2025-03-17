using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GuYou.Repositories.Migrations
{
    /// <inheritdoc />
    public partial class UpdateCoffeeMixDetail : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<int>(
                name: "CoffeeBeanId",
                table: "CoffeeMixDetail",
                type: "int",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "int");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<int>(
                name: "CoffeeBeanId",
                table: "CoffeeMixDetail",
                type: "int",
                nullable: false,
                defaultValue: 0,
                oldClrType: typeof(int),
                oldType: "int",
                oldNullable: true);
        }
    }
}
