using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GuYou.Repositories.Migrations
{
    /// <inheritdoc />
    public partial class UpdateShippingDetail : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Country",
                table: "ShippingDetail");

            migrationBuilder.DropColumn(
                name: "CreatedBy",
                table: "ShippingDetail");

            migrationBuilder.DropColumn(
                name: "CreatedTime",
                table: "ShippingDetail");

            migrationBuilder.DropColumn(
                name: "DeletedTime",
                table: "ShippingDetail");

            migrationBuilder.DropColumn(
                name: "IsActive",
                table: "ShippingDetail");

            migrationBuilder.DropColumn(
                name: "IsDelete",
                table: "ShippingDetail");

            migrationBuilder.DropColumn(
                name: "LastUpdatedBy",
                table: "ShippingDetail");

            migrationBuilder.DropColumn(
                name: "LastUpdatedTime",
                table: "ShippingDetail");

            migrationBuilder.RenameColumn(
                name: "PostalCode",
                table: "ShippingDetail",
                newName: "PhoneNumber");

            migrationBuilder.RenameColumn(
                name: "DeletedBy",
                table: "ShippingDetail",
                newName: "Note");

            migrationBuilder.AddColumn<string>(
                name: "Name",
                table: "ShippingDetail",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Name",
                table: "ShippingDetail");

            migrationBuilder.RenameColumn(
                name: "PhoneNumber",
                table: "ShippingDetail",
                newName: "PostalCode");

            migrationBuilder.RenameColumn(
                name: "Note",
                table: "ShippingDetail",
                newName: "DeletedBy");

            migrationBuilder.AddColumn<string>(
                name: "Country",
                table: "ShippingDetail",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "CreatedBy",
                table: "ShippingDetail",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<DateTimeOffset>(
                name: "CreatedTime",
                table: "ShippingDetail",
                type: "datetimeoffset",
                nullable: false,
                defaultValue: new DateTimeOffset(new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)));

            migrationBuilder.AddColumn<DateTimeOffset>(
                name: "DeletedTime",
                table: "ShippingDetail",
                type: "datetimeoffset",
                nullable: true);

            migrationBuilder.AddColumn<bool>(
                name: "IsActive",
                table: "ShippingDetail",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<bool>(
                name: "IsDelete",
                table: "ShippingDetail",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<string>(
                name: "LastUpdatedBy",
                table: "ShippingDetail",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<DateTimeOffset>(
                name: "LastUpdatedTime",
                table: "ShippingDetail",
                type: "datetimeoffset",
                nullable: false,
                defaultValue: new DateTimeOffset(new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)));
        }
    }
}
