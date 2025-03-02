using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GuYou.Repositories.Migrations
{
    /// <inheritdoc />
    public partial class UpdateSticker : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_CoffeeBean_Category_CategoryId",
                table: "CoffeeBean");

            migrationBuilder.DropForeignKey(
                name: "FK_CoffeeBean_Supplier_SupplierId",
                table: "CoffeeBean");

            migrationBuilder.DropForeignKey(
                name: "FK_Inventory_Packaging_PackagingId",
                table: "Inventory");

            migrationBuilder.DropForeignKey(
                name: "FK_Order_Packaging_PackagingId",
                table: "Order");

            migrationBuilder.DropTable(
                name: "CustomMixConfiguration");

            migrationBuilder.DropTable(
                name: "Supplier");

            migrationBuilder.DropIndex(
                name: "IX_Order_PackagingId",
                table: "Order");

            migrationBuilder.DropIndex(
                name: "IX_Inventory_PackagingId",
                table: "Inventory");

            migrationBuilder.DropIndex(
                name: "IX_CoffeeBean_CategoryId",
                table: "CoffeeBean");

            migrationBuilder.DropIndex(
                name: "IX_CoffeeBean_SupplierId",
                table: "CoffeeBean");

            migrationBuilder.DropColumn(
                name: "Sticker",
                table: "Packaging");

            migrationBuilder.DropColumn(
                name: "PackagingId",
                table: "Order");

            migrationBuilder.DropColumn(
                name: "PackagingId",
                table: "Inventory");

            migrationBuilder.DropColumn(
                name: "CategoryId",
                table: "CoffeeBean");

            migrationBuilder.DropColumn(
                name: "SupplierId",
                table: "CoffeeBean");

            migrationBuilder.RenameColumn(
                name: "WeightInKilograms",
                table: "CoffeeMix",
                newName: "WeightInGrams");

            migrationBuilder.AddColumn<int>(
                name: "StickerId",
                table: "Packaging",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "PackagingId",
                table: "OrderDetail",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<double>(
                name: "Bitterness",
                table: "CoffeeMix",
                type: "float",
                nullable: true);

            migrationBuilder.AddColumn<double>(
                name: "CaffeinePercent",
                table: "CoffeeMix",
                type: "float",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "CategoryId",
                table: "CoffeeMix",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "ImagePath",
                table: "CoffeeMix",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<bool>(
                name: "IsRecommend",
                table: "CoffeeMix",
                type: "bit",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Origin",
                table: "CoffeeMix",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "RecommendBrewingMethod",
                table: "CoffeeMix",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "RecommendFor",
                table: "CoffeeMix",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "RoastType",
                table: "CoffeeMix",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Taste",
                table: "CoffeeMix",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "Sticker",
                columns: table => new
                {
                    StickerId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ImagePath = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CategoryId = table.Column<int>(type: "int", nullable: false),
                    CreatedTime = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: false),
                    LastUpdatedTime = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: false),
                    DeletedTime = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: true),
                    CreatedBy = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    LastUpdatedBy = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    DeletedBy = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    IsDelete = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Sticker", x => x.StickerId);
                    table.ForeignKey(
                        name: "FK_Sticker_Category_CategoryId",
                        column: x => x.CategoryId,
                        principalTable: "Category",
                        principalColumn: "CategoryId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Packaging_StickerId",
                table: "Packaging",
                column: "StickerId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_OrderDetail_PackagingId",
                table: "OrderDetail",
                column: "PackagingId");

            migrationBuilder.CreateIndex(
                name: "IX_CoffeeMix_CategoryId",
                table: "CoffeeMix",
                column: "CategoryId");

            migrationBuilder.CreateIndex(
                name: "IX_Sticker_CategoryId",
                table: "Sticker",
                column: "CategoryId");

            migrationBuilder.AddForeignKey(
                name: "FK_CoffeeMix_Category_CategoryId",
                table: "CoffeeMix",
                column: "CategoryId",
                principalTable: "Category",
                principalColumn: "CategoryId",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_OrderDetail_Packaging_PackagingId",
                table: "OrderDetail",
                column: "PackagingId",
                principalTable: "Packaging",
                principalColumn: "PackagingId",
                onDelete: ReferentialAction.SetNull);

            migrationBuilder.AddForeignKey(
                name: "FK_Packaging_Sticker_StickerId",
                table: "Packaging",
                column: "StickerId",
                principalTable: "Sticker",
                principalColumn: "StickerId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_CoffeeMix_Category_CategoryId",
                table: "CoffeeMix");

            migrationBuilder.DropForeignKey(
                name: "FK_OrderDetail_Packaging_PackagingId",
                table: "OrderDetail");

            migrationBuilder.DropForeignKey(
                name: "FK_Packaging_Sticker_StickerId",
                table: "Packaging");

            migrationBuilder.DropTable(
                name: "Sticker");

            migrationBuilder.DropIndex(
                name: "IX_Packaging_StickerId",
                table: "Packaging");

            migrationBuilder.DropIndex(
                name: "IX_OrderDetail_PackagingId",
                table: "OrderDetail");

            migrationBuilder.DropIndex(
                name: "IX_CoffeeMix_CategoryId",
                table: "CoffeeMix");

            migrationBuilder.DropColumn(
                name: "StickerId",
                table: "Packaging");

            migrationBuilder.DropColumn(
                name: "PackagingId",
                table: "OrderDetail");

            migrationBuilder.DropColumn(
                name: "Bitterness",
                table: "CoffeeMix");

            migrationBuilder.DropColumn(
                name: "CaffeinePercent",
                table: "CoffeeMix");

            migrationBuilder.DropColumn(
                name: "CategoryId",
                table: "CoffeeMix");

            migrationBuilder.DropColumn(
                name: "ImagePath",
                table: "CoffeeMix");

            migrationBuilder.DropColumn(
                name: "IsRecommend",
                table: "CoffeeMix");

            migrationBuilder.DropColumn(
                name: "Origin",
                table: "CoffeeMix");

            migrationBuilder.DropColumn(
                name: "RecommendBrewingMethod",
                table: "CoffeeMix");

            migrationBuilder.DropColumn(
                name: "RecommendFor",
                table: "CoffeeMix");

            migrationBuilder.DropColumn(
                name: "RoastType",
                table: "CoffeeMix");

            migrationBuilder.DropColumn(
                name: "Taste",
                table: "CoffeeMix");

            migrationBuilder.RenameColumn(
                name: "WeightInGrams",
                table: "CoffeeMix",
                newName: "WeightInKilograms");

            migrationBuilder.AddColumn<string>(
                name: "Sticker",
                table: "Packaging",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<int>(
                name: "PackagingId",
                table: "Order",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "PackagingId",
                table: "Inventory",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "CategoryId",
                table: "CoffeeBean",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "SupplierId",
                table: "CoffeeBean",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateTable(
                name: "CustomMixConfiguration",
                columns: table => new
                {
                    WeightInKilograms = table.Column<double>(type: "float", nullable: false)
                },
                constraints: table =>
                {
                });

            migrationBuilder.CreateTable(
                name: "Supplier",
                columns: table => new
                {
                    SupplierId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ContactInfo = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CreatedBy = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CreatedTime = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: false),
                    DeletedBy = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DeletedTime = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: true),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    IsDelete = table.Column<bool>(type: "bit", nullable: false),
                    LastUpdatedBy = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    LastUpdatedTime = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Supplier", x => x.SupplierId);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Order_PackagingId",
                table: "Order",
                column: "PackagingId");

            migrationBuilder.CreateIndex(
                name: "IX_Inventory_PackagingId",
                table: "Inventory",
                column: "PackagingId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_CoffeeBean_CategoryId",
                table: "CoffeeBean",
                column: "CategoryId");

            migrationBuilder.CreateIndex(
                name: "IX_CoffeeBean_SupplierId",
                table: "CoffeeBean",
                column: "SupplierId");

            migrationBuilder.AddForeignKey(
                name: "FK_CoffeeBean_Category_CategoryId",
                table: "CoffeeBean",
                column: "CategoryId",
                principalTable: "Category",
                principalColumn: "CategoryId",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_CoffeeBean_Supplier_SupplierId",
                table: "CoffeeBean",
                column: "SupplierId",
                principalTable: "Supplier",
                principalColumn: "SupplierId",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Inventory_Packaging_PackagingId",
                table: "Inventory",
                column: "PackagingId",
                principalTable: "Packaging",
                principalColumn: "PackagingId");

            migrationBuilder.AddForeignKey(
                name: "FK_Order_Packaging_PackagingId",
                table: "Order",
                column: "PackagingId",
                principalTable: "Packaging",
                principalColumn: "PackagingId",
                onDelete: ReferentialAction.SetNull);
        }
    }
}
