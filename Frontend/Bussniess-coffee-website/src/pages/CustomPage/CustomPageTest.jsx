import React, { useRef, useState, useEffect } from "react";
import "./CustomPage.scss";

function CustomPageTest() {
  const canvasRef = useRef(null);
  const [text, setText] = useState("");

  // Dữ liệu các layout (cố định thứ tự)
  const [layout1, setLayout1] = useState([
    "https://s3-alpha-sig.figma.com/img/9bce/f4f8/aa02f1a2f25be1b6c0304cc2febfd4ca?Expires=1743379200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=W1gjod6mzPDJS5D-FajRTCteTgLTtp7Gq~u8rH0ZfJ-bxFjzOLVKFhPdyL4a9eOKRR~EkHj85YgmVReBtnp7xeiwxLBy0PHJSbtiSvOQGg-Bi91qhJTAqvN6g82Y70jefgDzCCXltCptW~EHBNaPfz-NyyLj~RLI9qqiyXeigFijPsftbdBNYMRoK5r1nqOZQpyf1AjZvgJmnCQL0DEXfOKH3QZWHCYv2PLDaYmEvQAWNhLiTBX-Zlcrm3ZqbRUUtOOMAAhVlB1-s07twXQsvcCbtM4yFQ8fUM1uOy36iZxjgSlfDgutZP5GBCn4oKFJJh12hiWlaxjuVh6QZBGL5w__",
    "https://s3-alpha-sig.figma.com/img/f20e/ec7a/89193e778bcadb9bb2dac46e23e75612?Expires=1743379200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=dhG6ZRr9w5MJa3EdIckoV1QSgWyLiG7sd~JvCKj8f1Fo4xdKT823zuuZdutHgE-uIMVz7GGztX8dcLO8-T9r~e59TEGGwbWbUFxdD5nd2x0~aM-dVKYjRWb6QtxHOM4UStpG~mgOFMR3TAPd73OBncTpqEGUxcmFOmM-5CZS~2lnJhSa--YhZPywmMd2u3EB1YMVMvXXkGD2Hc5vFjL~DR26Aw9pyKf2Hdkq1yKVzbOAeFC-hgnofDyTn7urDnxObH-oCnW4y1tOQTdqI6vRcLeZkVGk21cfdY-kQQB~D9S4hdMYLirDFfoNMxGwHPMeA~T-iYkS-yMTgR-eRrO1Ag__",
  ]);
  const [layout2, setLayout2] = useState([
    "https://s3-alpha-sig.figma.com/img/1177/1fbe/660de331c481abc430b719a32152b6a9?Expires=1743379200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=hCpHuuqllfbCpHWbC3sAAbcm0F8HMyTthutFwebX4aCjswQFoIX5Lb19uAy-JZa14ReUHde2UBjMjmt3HmQYFbMb4Wkh3dzC78A0zuZrGxh304YPO13csLMlFM~o7uKD4qTqCKB77urdrouA99MkItZAwXs58whClONUiIvq5uHMh3lflAurSFl7nvMA5qsIbVRBbhsVLnBHLeJRQEI-uw7B5~bGRjKzc54n2ZFwpempixpyBBt75kyTT8ZnuJe60TFyaYpMDyE7gnlbdYN~G~~7KlqWfppWghTHvy9Tv4KiBJOPuF0uBz54AEPPZVRFQIBeu~I6ltmHA~Vz6tJgnQ__",
    "https://s3-alpha-sig.figma.com/img/270d/93c8/bcf0b2abc5d6a2917046fee06744eb9e?Expires=1743379200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=riEEmlzGmFZpgQU64SEgkZQKR0lut8egm70G4k5UzHavBgBqDpXGxJyKc7JmBo0Pxuh8s2GUO81wT~j4E03iTysAjl2hNxT3oQ4NotjptqNvARgg-7uEFuNFqY7nz3uSB~3FXdrt1WdU~~2lAIZwnItUYhWQ0~BaCIeu5VaK5BCdhRtNmK2JYny4YiXrir9zsQdUtx3t1EvmY5ajHijehlXyhGgOc-Wk1YYDUL2A1MlZJ7F3-B2gSphwJzLMHN~iWOh9tjYmPuJY-q2G2Y9M3DwvrWilgz6dnILrkIMkGfF1wlMrl2Sli97VrWX5d2vfnzE~hegdfMlx6L1Xp5qZ4Q__",
    "https://s3-alpha-sig.figma.com/img/6b13/1f5a/dd5f069edbf2a7e8c5415c16f3408ee1?Expires=1743379200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=jJ-iVaiMSc2gz~xgcrZzpr31TfFNCfxstM4iB8BLoir9cS6BIniXHglD44oSnsSsuelVJHN~cBRSozJb1dsl2578AOw0g85YL1ITofWQSjtCZIlgd8UCQOM~xoFyehjqMNcZRQpWm9kJA0oHFplQb47qVgFc5TGQLjois7s8ywL8eFkCED-8uotNlz8eb9lNJNNdT6bTU1jQ3HT~fYrDdbdKRuH9swETNFWiZ6Vyxk2oGKo1OO7w4HoBd5DwDZu70Nh9y1XXkPpgQtPAIKMmMivZKWgEzTU~5vMj184KwcaeAayk-r1Jeqo22cQfr~~1V8YHKq4Y6YbC4dxHB3UMFw__",
    // "https://s3-alpha-sig.figma.com/img/35a7/297a/a260f45de46ee699294ac8be607d7dc2?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=gz0D5OzxUPouibVbUtWw49Za2bm63~qnKvQt34pVnl0N0cJjwt8NS8t7fyaJaQ5F9-KeRWx5owbCHVPLJkwB1j5JvE~sm1aY5p0keqg~2O1PWptYzTdF7qwA~d9rUjeeNhzrUSETKjuf7W1bd363O-nydsYfK0kBEBrhEOWsJtVQFJ6xT~h6b0GAbCAZA8fT5hmUrw6bqplNi-sUCdulihM6Yifqe0IRrDOTQSf5HHLqB0p9YI6uUR~E0SjtL1oc9J2SADmW5OWVz6lmrWEcHhAscyzXf4vxw1wzlUCh5D02pJI4ja0poUXll0zf0P9JpTGa8AxTVW4jnf5SX~-JPQ__",
    // "https://s3-alpha-sig.figma.com/img/6b13/1f5a/dd5f069edbf2a7e8c5415c16f3408ee1?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=D7sonbaEk6nSD5LAHT0l05rQakjEWxFg5FSj4H-YppGsSliFHICiYQdcABw-vPJ6FhDgZ5pagxTxjxuypn68VWeWBc6resdVwUW~0Oja2pK7dJTS4DITePwZ81dy6nQv9Q9k7-4bgI2Pc5o5-~iqJO8Z3P~6mLWsq6gZ6t-9LYREY1Ds4RNDsiBvDdblBbDwRvUO3HCA2Z8hThfvsH5jf4oOGmFaRecjH9Qx8~krTBRkYWTYLxoWXJD7-sMdW0wHdFtG~8n~zkC38d205RohDXABDoHubCl28p71gR8RArgALYeLzvvxXaWgRuhz7Z0EBoj8cIFbwJGaKpXNR93FWQ__",
  ]);
  const [layout3, setLayout3] = useState([
    "https://s3-alpha-sig.figma.com/img/6e4e/7cff/a99c7597c76f9b8bc826e604ddc87bd7?Expires=1743379200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=FaiOE~JaJNSL8hcvnQNRRs40hBfUQ2hSiiXq0Ed9dNRHgYCFEoJm7rdjsGODkLz2E-Lj8KQd6wtFX13XuzoGC-MKeMmR5bsvi8DzWM00PTH8dUJ7zvSDukB-oO~1Z~YSNG63zRvdFTnYTxBJ1oKUh~xGW~pH56FrYEtWwXYjhyc1cgAUacUaPn9Odpm8giUq-uhGRAvgjVxduV9C7Po1TRa6cw6k19lkfh3SqkUZY6i9jTqnWklEqiRsPPJISAqRDVHEIoPhbX-yXI3QFGYP3CWkBYe9f1KbTmDWbWdcCBT5pfs6XWe5nz93Wyv0si8J3zScu2uSVq5JUFNQ1LgQYg__",
    "https://s3-alpha-sig.figma.com/img/ebf8/de95/2a5e55c7ff7e847734e587386138dfab?Expires=1743379200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=P-Ia504IQaKrchoO-aK-eV-ywUZ9GfQXb6oG3hRRHvk0BvLI8uqkMSmTtXfjnSNTpYkQkhRU6zq~ZQi9QDjObD09f0WUya62nvjJYKAQvsM265ZVuIvI1CJruekkow18dwBJqj1Lv5PFixlSSWtYKhMeCFPaSZaqGSvMizwYfrqsa1PqpHmA9fP0x4CTO8VoDmthkI6h8fZ00P33MoxEIq-gwHgZZeXd1HTB5CcOKkPLcF~llbxyFKCdWOWrTOD6FbCs95I7pkCk6mUM8i1e6QMVG3K8s096gi8EihfyQ6ShpDMmqJSni5XeZyZE4GvaspL4gDh0koyH3QdDl5hZUQ__",
    "https://s3-alpha-sig.figma.com/img/0526/db66/030ae1249c3bba7d0978fa38dd118ec3?Expires=1743379200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=pu1pC6G08A7x9zVv-SDOw1zy7Ae6xg~TgFYoNubhikWYogpfcIyw7PXWM2SmiFsixER-qznFteIjXTlglOJ0T3pqcv3bveTm32myYWs0Dc~ieXhCPbUtojq2KX3-TSTzyTtsvTXNUNEc5mjO5Zv88Yz6uK6COOaxe~oWAtCOVHXxVOtIlE5XMHWY5AuzNjFa3s0~8LbPjHukql-N~hIUxnUmL8qWfDIxqFdp76GymJV7wShUAanyLl9zQua9VHkwDYWE5JrKaWEm2HHuC9xUIDP87XjHfxj9uQiSiAT49kKO8BVrYmW2ZSCiTBV~3j9sZld5CX8uBvltZYGBrtFfPg__",
    "https://s3-alpha-sig.figma.com/img/2bb2/f6f5/92f72c2da80ac628ade89be4196f4d5d?Expires=1743379200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=HiuaLq~nDyUIzVftWBnMfv69qpR2ueGbrcSogdwJ0XVDGkGUPugvcCHY3yDqM6~naujks~7bjaH0ImXBSzd1aWhdeCF2Bm4HEmWCfTU6b-mLApCjUkYDaJpC0JKE1vfZXzbbMjROqB1YUwzbyA8YaYJ7qc7dlI1LW58YVAZ~44UybG~WhxaRYTrNQmhBuYSktQkuWMMXN8oOyrvj8hmS7H8blFATM-s4YbWt34dpmbp0dN8vx~lWR0V9SDwLSbYiyzMuUcxyXI9Mz52UAr1iOVO75nAUo-6DHYkevGBxOpugAVRu4EMviRsV71M4OdW-oDh9ueSdNv-JQJQhL6uH0w__",
  ]);
  const [layout4, setLayout4] = useState([
    "https://s3-alpha-sig.figma.com/img/f53a/980b/2d9fb5222b21d68fb08da00740ea2eca?Expires=1743379200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=Cnv53nAlhSAHbSqio91Wr1Zgw86KSAfcr~8SB7-g1M5z1w9lX49B5IquqdgmDH-IGKGr~5cUW9i0uRZ54TzxmrMdmlAOkqwMEjaj28I4k5wgf00UOoZ-eriV-qDU4OgFH3WTNe33XtI6SoNvTvtHmSEOTjLepFVCYYQULb4e9UiPnJ3~Q4pR2Uf~ide3ZCJVkuL1MvxbQp4F6jkb7gcP58K~a0CpNoMcpwSLUHOHLvq5mOcPARVwYj~E4oWAOkhFr4kGT~qzXxRqdl3ddblFw08lV0Ea4Om2aHxYexcu~KXZnZhZOZiLuQT7gezoyRUPpgUt8XDG~i6RooXH7SCEdA__",
    "https://s3-alpha-sig.figma.com/img/2bc3/431c/3643b5f92b93c0390a7f416ce4e14281?Expires=1743379200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=nuknXdSmWTj8wATlMut-f62KjhZ4Mku5kpmwZ0QlI8ShKz7kqM-AATwxSvkhfj2fKGTECObwDOgUckF~9oM3IHvcNcvxd86SpgsMezWJ~0Po4MPl8P0kuOkXQRk5ytDEtbyBiVWAoiz0qXg-WE6ZlczDnLxQor8kmaKCAVPB0P8i5rPWbApKntv7ccJ9F6YO7H80POGz3q~6gKH3iAJyQomUJZ2qN8An1I3yavxRnpq4BxulCJEbKBGHDXkZZlRe7VLuqbKwYTbTtUR3CnbQes21pqLqvUWpNOOypfye1ToXLTU5KwVhnksc2xx2Tk47LCAZ4e-8QkTfeAkj~QXWEA__",
    "https://s3-alpha-sig.figma.com/img/1f21/1f45/21f88c9e66a19ec0fd3eeef9f3bb9857?Expires=1743379200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=PsJGGH3ko7aCmXguDcYgkSOUWSLXwME5Gcmd2GV2dLBEMot84Ygee517gp-uVzd6fS1QjpGu4UzqbamcvBrKEnU75NZdJJIzC~H3D~DQq6qHztPIuQusnOQuRTmEA~qwbHuK14pr2X-filuuXorcg3kS00LLQ7ILw1~uft6wqgJ8YH-JPihhBiHtmnoDREjFcv4a8y9a1ZgI8rgEd1WBCyHi6e7QjkqMI5DTIQwBX9NcLrofeBd0nZx2RJ34L-faHPSAAHCfCQLKl1OeyDx7m9KWkVHcCJMcNLezU289A2Rp9YuWZCp-4ZjZN1EPlyIU5izDX-rK~uzMmEkbwKzUKQ__",
    // "https://s3-alpha-sig.figma.com/img/9eab/918d/15f9df927205df120f5fd79054bf4ab1?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=S14bvXH7kHAAysrvrDUB6-gxIVPbZBgdWxI~2bE383GjY3alhG3cME~SjMzCiO~YnSNEj-Z8HHzFNwbvKSLH-V-MzaWoP1cfiyRrdDQxN~9F8rHe53Yp-BGUfPb4q6rS6wBok06CscRejb4h0DFvsTKWb3iirc8u8ivmmobyFOWbVfPOnRTGuBWFsBmLdDFDntRAF~Bl~z9buiwSIc3-Tg6ckv3KHDSZ~UFepGT5crkVd8oGHVX0CHf5XeWUp7EhQgaCgjCgN1ot7df0RlmJ-3UF~w0XSMc5i-5OahrlYe3H7vH5hU1mjEdDK1bPdDu-kNkWKay~mu~E9m4PrmUFAw__",
  ]);

  // State chứa ảnh được chọn để vẽ lên canvas
  const [selectedImages, setSelectedImages] = useState({
    layout1: [layout1[0]],
    layout2: [],
    layout3: [],
    layout4: [],
  });

  const handleSelectImage = (layout, image) => {
    setSelectedImages((prev) => ({
      ...prev,
      // [layout]: layout === "layout3" ? [...prev[layout], image] : [image], // layout3 có thể chọn nhiều ảnh
      [layout]: [image],
    }));
  };

  // Vẽ ảnh lên canvas khi state thay đổi
  useEffect(() => {
    drawImages();
  }, [selectedImages, text]);

  // useEffect(() => {
  //   const canvas = canvasRef.current;
  //   if (!canvas) return;

  //   const ctx = canvas.getContext("2d");
  //   const dpr = window.devicePixelRatio || 1; // Lấy tỷ lệ pixel thực tế

  //   // Lưu lại kích thước gốc để tránh ảnh bị co dãn khi vẽ
  //   const originalWidth = canvas.width;
  //   const originalHeight = canvas.height;

  //   // Cập nhật kích thước theo DPR
  //   canvas.width = originalWidth / dpr;
  //   canvas.height = originalHeight / dpr;

  //   // Scale context để đảm bảo vẽ đúng kích thước mong muốn
  //   ctx.scale(dpr, dpr);

  //   console.log("Updated Canvas Width:", canvas.width);
  //   console.log("Updated Canvas Height:", canvas.height);
  //   console.log("Device Pixel Ratio:", dpr);
  // }, []);

  // Hàm vẽ ảnh lên canvas theo thứ tự layout
  const drawImages = () => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Xóa canvas trước khi vẽ mới

    // Lấy danh sách ảnh theo thứ tự layout
    const imagesToDraw = [
      ...selectedImages.layout1,
      ...selectedImages.layout2,
      ...selectedImages.layout3,
      ...selectedImages.layout4,
    ];

    if (imagesToDraw.length === 0) return;

    const imgObjects = imagesToDraw.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    imgObjects[0].onload = () => {
      // Đặt kích thước canvas theo ảnh đầu tiên
      canvas.width = imgObjects[0].width;
      canvas.height = imgObjects[0].height;

      // Vẽ tất cả ảnh lên canvas theo thứ tự
      imgObjects.forEach((img) => {
        // img.onload = () => {
        //   ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        // };
        let loadedImages = 0;
        const imgObjects = imagesToDraw.map((src) => {
          const img = new Image();
          img.src = src;
          img.onload = () => {
            loadedImages++;
            if (loadedImages === imagesToDraw.length) {
              renderImages(imgObjects);
            }
          };
          return img;
        });
      });
    };
    function renderImages(imgs) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      if (imgObjects.length === 0) return;

      // Cập nhật kích thước canvas theo ảnh đầu tiên
      canvas.width = imgObjects[0].width;
      canvas.height = imgObjects[0].height;
      imgs.forEach((img, index) => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      });
      // Add text to the image, centered
      addTextToImage(ctx, canvas, text);
    }
    // function addTextToImage(ctx, canvas, text) {
    //   ctx.font = "30px Arial";
    //   ctx.fillStyle = "white";
    //   ctx.textAlign = "center";

    //   // const maxWidth = canvas.width - 20; // Maximum width for the text, with some padding
    //   const maxWidth = 250;
    //   const lineHeight = 40; // Line height for the text

    //   const lines = wrapText(ctx, text, maxWidth);

    //   const x = canvas.width / 2;
    //   const y = (canvas.height - lines.length * lineHeight) / 2;

    //   lines.forEach((line, index) => {
    //     ctx.fillText(line, x, y + index * lineHeight);
    //   });
    // }

    // function wrapText(ctx, text, maxWidth) {
    //   const words = text.split(" ");
    //   let lines = [];
    //   let currentLine = words[0];

    //   for (let i = 1; i < words.length; i++) {
    //     const word = words[i];
    //     const width = ctx.measureText(currentLine + " " + word).width;
    //     if (width < maxWidth) {
    //       currentLine += " " + word;
    //     } else {
    //       lines.push(currentLine);
    //       currentLine = word;
    //     }
    //   }
    //   lines.push(currentLine);
    //   return lines;
    // }
    function addTextToImage(ctx, canvas, text) {
      ctx.font = "30px Arial";
      ctx.fillStyle = "white";
      ctx.textAlign = "center";

      const maxWidth = 320; // Chiều rộng tối đa của văn bản
      const lineHeight = 30; // Chiều cao dòng chữ
      const lines = wrapText(ctx, text, maxWidth); // Chia văn bản thành nhiều dòng nếu cần

      const x = canvas.width / 2; // Căn giữa theo chiều ngang
      const y =
        (canvas.height - lines.length * lineHeight) / 2 + lineHeight / 2; // Căn giữa theo chiều dọc

      // Vẽ từng dòng chữ
      lines.forEach((line, index) => {
        ctx.fillText(line, x, y + index * lineHeight);
      });
    }

    function wrapText(ctx, text, maxWidth) {
      const words = text.split(" ");
      let lines = [];
      let currentLine = words[0];

      for (let i = 1; i < words.length; i++) {
        const word = words[i];
        const width = ctx.measureText(currentLine + " " + word).width;

        if (width < maxWidth) {
          currentLine += " " + word;
        } else {
          lines.push(currentLine);
          currentLine = word;
        }
      }
      lines.push(currentLine); // Thêm dòng cuối cùng

      return lines;
    }
  };

  // Xuất ảnh ra file
  const downloadImage = () => {
    const canvas = canvasRef.current;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "merged_image.png";
    link.click();
  };

  // console.log("Device Pixel Ratio:", window.devicePixelRatio);

  return (
    <div className="mt-[82px] custom-container">
      <div className="custom-wrapper">
        <h3>Layout 1 (Chọn 1 ảnh)</h3>
        <div style={{ display: "flex", gap: "10px" }}>
          {layout1.map((img, index) => (
            <img
              key={index}
              src={img}
              alt=""
              onClick={() => handleSelectImage("layout1", img)}
              style={{
                display: "flex",
                width: 100,
                border: selectedImages.layout1.includes(img)
                  ? "2px solid red"
                  : "none",
                cursor: "pointer",
              }}
            />
          ))}
        </div>

        <h3>Layout 2 (Chọn 1 ảnh)</h3>
        <div style={{ display: "flex", gap: "10px" }}>
          {layout2.map((img, index) => (
            <img
              key={index}
              src={img}
              alt=""
              onClick={() => handleSelectImage("layout2", img)}
              style={{
                display: "flex",
                width: 100,
                border: selectedImages.layout2.includes(img)
                  ? "2px solid red"
                  : "none",
                cursor: "pointer",
              }}
            />
          ))}
        </div>

        <h3>Layout 3 (Chọn nhiều ảnh)</h3>
        <div style={{ display: "flex", gap: "10px" }}>
          {layout3.map((img, index) => (
            <img
              key={index}
              src={img}
              alt=""
              onClick={() => handleSelectImage("layout3", img)}
              style={{
                display: "flex",
                width: 100,
                border: selectedImages.layout3.includes(img)
                  ? "2px solid red"
                  : "none",
                cursor: "pointer",
              }}
            />
          ))}
        </div>

        <h3>Layout 4 (Chọn 1 ảnh)</h3>
        <div style={{ display: "flex", gap: "10px" }}>
          {layout4.map((img, index) => (
            <img
              key={index}
              src={img}
              alt=""
              onClick={() => handleSelectImage("layout4", img)}
              style={{
                display: "flex",
                width: 100,
                border: selectedImages.layout4.includes(img)
                  ? "2px solid red"
                  : "none",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
        <input
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            console.log(e.target.value);
          }}
          placeholder="Nhập chữ..."
        />

        <button onClick={downloadImage}>Tải ảnh</button>
      </div>

      <div className="custom-wrapper">
        <canvas
          ref={canvasRef}
          width="710px"
          height="696px"
          style={{
            // border: "1px solid black",
            marginTop: "10px",
            // backgroundColor: "lightblue",
            // aspectRatio: "unset",
            // display: "block",
            width: "710px",
            height: "696px",
            boxSizing: "border-box",
          }}
        />
      </div>
    </div>
  );
}

export default CustomPageTest;
