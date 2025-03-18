using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GuYou.Repositories.Migrations
{
    /// <inheritdoc />
    public partial class SickerPackagingRelation : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Packaging_StickerId",
                table: "Packaging");

            migrationBuilder.CreateIndex(
                name: "IX_Packaging_StickerId",
                table: "Packaging",
                column: "StickerId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Packaging_StickerId",
                table: "Packaging");

            migrationBuilder.CreateIndex(
                name: "IX_Packaging_StickerId",
                table: "Packaging",
                column: "StickerId",
                unique: true,
                filter: "[StickerId] IS NOT NULL");
        }
    }
}
