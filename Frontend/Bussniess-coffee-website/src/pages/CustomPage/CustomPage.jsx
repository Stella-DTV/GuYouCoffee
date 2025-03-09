import React, { useRef, useState, useEffect } from "react";
import "./CustomPage.scss";

function CustomPage() {
  const canvasRef = useRef(null);
  const [text, setText] = useState("");

  // Dữ liệu các layout (cố định thứ tự)
  const [layout1, setLayout1] = useState([
    "https://s3-alpha-sig.figma.com/img/f20e/ec7a/89193e778bcadb9bb2dac46e23e75612?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=m75H8Pis9ajD2TZk3PXyoFyYQWbqs-Z2zLicEl19SQWzPh2M6IKQgM5EpsDVzaDTWJZCX2WiQpHVCN0V8mX9cTLKSXgBzCLdFU07qp7fyCs2pr6eGKADaC9ikoYi7tzZfwJD-xXS3l2XCmRd6aTxuptHtrtxMi-NV1u8St-5PhVMYV6Zi39t1S3AJNQUkhiP0eGVXYR80fAt1d3wzKZ0EMhY-XbQ-oRL0ovjIZWRs6NBPipb2P5AVV8W65KzaF9xL07VX7WUSGEZVjy8wYLoJdMmJrbHgdemAuKejt-Sc3urdikstY9-0Xp3vbagUVzW-X97wL1Le9cWR~jMX3scGg__",
    "https://s3-alpha-sig.figma.com/img/9bce/f4f8/aa02f1a2f25be1b6c0304cc2febfd4ca?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=F5i26GJu-0eLHOPk7wmBTVKEkorH5UOZ5XShCbge0SZUA3yHK~VsBslWK~1vDkPx4OAOQ1TXGfabr74m4xam2T-guX7a1-yzpYnDPQnG-DaLGWI4KDehK9EWw6xXd6OyZDCsYKg3bResXp0IVZ0yMNrL15iomjrnM4maAyVNzL9bRt1ATI2j6~QeHa3ekxVbTrqebDP1r-34udvHvPX7mnf9ug3nJCi~zVtHB89Qc9PBQm1mb5~b1oHFR12JOrXiviw2FOd6ELxZGDkt1N4nLNcotQz9Y0h5xl8DXdTedO18OKFUY5csO4fh0TjJ3zWO095tG1FSKyKpMa2V4E2RuA__",
  ]);
  const [layout2, setLayout2] = useState([
    "https://s3-alpha-sig.figma.com/img/5463/f4ce/10f6d222ee46c59901b91197f16de947?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=PJqwU4kbdMTwrHR4fw-KmXftKHapg2kbluGn4wV6oIdhptzYvJ4-P7ftUj9cs~7I1tfh5Kc0o0fI8FuuovwpUuGshbm-5wTehGpzWJtvmJ~a7zlwmyI4b6qa08Pc4weo4hiWds~zy0YHAKY3IsbZ3WwVLW0HlQHV7dFd447hARkc9Ur4z1ZRDEFmihrLKEK35pFvsc0j5VdnNw8Obag57iYZMTZojeGGZLESwFlPqwlV7LumqcSnDzQaduzJbJUV483PMnICN2wdFTEk5Pdl7oSqhiwW72u1T32PjNqeRvVtKUylt0ZKcY6WyVkgzJneRos0Ib8mBe5gb3t2EvuWKQ__",
    "https://s3-alpha-sig.figma.com/img/f7e7/9af4/fd534c4d3680b8193d1cf822cf56e009?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=i0oXDGczyojolj3T9vWTMzYN28pFoGiT0U9VV8rudli7KZiWHDLulfLw9PHiTCtCyM8PsaLDnkCfICWGXL3ls~w1bDWYUnoXDzlGq~hgHcLueG5ijp1GobPAWpVbaik5GnqKiPKkmWfYreo1SPb9bold-K7tY1luOeYOG3kwddubzfOYds-3360AZDYu4wsFTT3bTDjE~27n-BQ6sRfjaWv4ST0LYwk46-uOikkPH0NkE1Uqz6JKfqrmSJNb-O3qR-7atkH9bJqcBtJBYw78BfxXuVYYayVSYNpbV~aP6VpGFPr8hDoZNK4-lNDfBfGAOyD15EuGZAgG5LER2YLoug__",
    "https://s3-alpha-sig.figma.com/img/9169/5ab5/478ef42bfc4d71e964a219ae05d5bb2f?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=UHFhcsujvYZ36rV1SW9IsWT9zuRdUJTKcMsHzrF0yROeWdu6MoHgFnuhz00kjiPlrvtiesOmMZQXE0VYDVfMRd-wH3FjqutG4urHb4muGpvH-mcUh~y8szvXB-jHfMmV6Gi3WrUwmSbNWVEAXZ7MkCC1zsrOVQRK57XoYbgLYN6B-pD7EC0BC3QBZrhBzU3lpDOJjpzP1f-in2RtnjHqD-JcoKaRdVayRzPkFI1DKNyHjznixBLzGko8eULO4ebiffWgi2AZqhQJBqW4rvDqgIQaJcJ973qTKdWvrS-rDxSfKYLAsDKn9UTGL5xBf9PyocWZQ46-AG5MJJWwkMbXQA__",
    "https://s3-alpha-sig.figma.com/img/35a7/297a/a260f45de46ee699294ac8be607d7dc2?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=gz0D5OzxUPouibVbUtWw49Za2bm63~qnKvQt34pVnl0N0cJjwt8NS8t7fyaJaQ5F9-KeRWx5owbCHVPLJkwB1j5JvE~sm1aY5p0keqg~2O1PWptYzTdF7qwA~d9rUjeeNhzrUSETKjuf7W1bd363O-nydsYfK0kBEBrhEOWsJtVQFJ6xT~h6b0GAbCAZA8fT5hmUrw6bqplNi-sUCdulihM6Yifqe0IRrDOTQSf5HHLqB0p9YI6uUR~E0SjtL1oc9J2SADmW5OWVz6lmrWEcHhAscyzXf4vxw1wzlUCh5D02pJI4ja0poUXll0zf0P9JpTGa8AxTVW4jnf5SX~-JPQ__",
    "https://s3-alpha-sig.figma.com/img/6b13/1f5a/dd5f069edbf2a7e8c5415c16f3408ee1?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=D7sonbaEk6nSD5LAHT0l05rQakjEWxFg5FSj4H-YppGsSliFHICiYQdcABw-vPJ6FhDgZ5pagxTxjxuypn68VWeWBc6resdVwUW~0Oja2pK7dJTS4DITePwZ81dy6nQv9Q9k7-4bgI2Pc5o5-~iqJO8Z3P~6mLWsq6gZ6t-9LYREY1Ds4RNDsiBvDdblBbDwRvUO3HCA2Z8hThfvsH5jf4oOGmFaRecjH9Qx8~krTBRkYWTYLxoWXJD7-sMdW0wHdFtG~8n~zkC38d205RohDXABDoHubCl28p71gR8RArgALYeLzvvxXaWgRuhz7Z0EBoj8cIFbwJGaKpXNR93FWQ__",
  ]);
  const [layout3, setLayout3] = useState([
    "https://s3-alpha-sig.figma.com/img/6e4e/7cff/a99c7597c76f9b8bc826e604ddc87bd7?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=se9aWh8MIxBhtnTfzoXs22OIy3jjPXIFFA59oBnPl6WSkhJqswEDFTjw-SGvllNB6gM1mK0IUS1r3EARJakejDzog~0GGyXMJV15wqY50IKPNSyHGSJeR8-AHybrnk3gccHswZOo1EDkTjhsMH1nHGkxVnyMtMitPBTycv-Tf3K7YAMm-DbdRWN6K7u~YOc1um4EU1UsZxRyyHbXRX5uQevLBpYYHFPdLXCTt5Ce60kizjVK5951~JInOqCVwB-gn01IxU63EzXrA67kEPTjxyf7B3EYM2xRNTobIPwMgdWhLDaP6dsDyI~HtE6WWL88pk5PxM1OUHKe-nTfcWLv7g__",
    "https://s3-alpha-sig.figma.com/img/ebf8/de95/2a5e55c7ff7e847734e587386138dfab?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=i1WvdLvF0hg-0aM44Ih5wv1rujn67ukjuqqRkj-W8U6i0cNXwOlQAaJey6M-ofhoIrSdlKEQiqX8pM-0f6FrBPZylivDkjfJ8fPNyGqqnpvV-OMbzX7SM3pi4BEspRboQnLKjZp0CRwGyRUBxeQ4WmpVTWDfLZgTT0QudqvDzavgYGSQ6G~V7i8mSvMnAnoKm5cmY3AfS~sl2eUJm~R~OTl-Zce~wdQgA7T~dGRNIjbYQ76sZtewPDpA9ZnPKYvsu--MxVWxK6DKxdWiJO97gwLUF8PSiBDwYh5CXtrMyiIFrAWS54D4jgu4GuiTuoFGoQ37zHvIZRympA-7B0GPwg__",
    "https://s3-alpha-sig.figma.com/img/a9ad/e360/c02c49b7fb2412161eef84312cea7a06?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=t1kulf5JKOQ4peP-pmWIx-fUTvrUUD25rK1sKlKZftHAzq6cO7JGlI-Bc28ZFzRdNEmanoaDomJtanAASl3utrkA1~XGxhIruG7xGcTvLYjP3LYvMsTcl3XT1QoSBhcrRjTUoyCbdBH1fDlxyz7IMvWv8tPBHCJ6frzRiX~pOV6D68GLL6DjBA3aA~TrRpRTrJ6a384yF9eq6AjPXQzSrwehHKqE6LmpsAl5LxA06yHyi5CTO4ky-FPQieO~J~IuOCLs-GuFncCN4gKAQydwXrpPjwzsGXGav0VRKM~1zRrQKArI-lfA1rssTnVY8tGYk4LCFx1Rlg1mFFER1kYjJg__",
    "https://s3-alpha-sig.figma.com/img/433d/99a4/7572f11186d5a2fc3ffaa9f39b7ab80b?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=U5Rcg9nlCUIpYx2LARenkWFcJidhhRnpIPqy-kFWJ5SOKAjwoKhjYoMp2FHCihgSRxaLr2uirm6qLR6AMJ9SDItbJ2Wx0yV0FW5OW2D4K8bVuE~KrriZp8m7fj1JAUUBqdmRUsuZqqRniS8FsN2J3ODh2MG0Dd4mrI2sYFQFRgp2B6Uzj-T2jzhz8kaUuuFAJMRxkyEBj3samf85NMCC7HnMd214nGevqTGVFdTpX8AS2fzbIoTfcdcWKdDPuSEfEMiCPr3IrahrB~0~IeWpZX~xTbkfl44faQaSBc2tXBUCHCYGhmlzb94zDFDSQKF0aFgs5vf0msSQWRnjdafxtg__",
  ]);
  const [layout4, setLayout4] = useState([
    "https://s3-alpha-sig.figma.com/img/1f21/1f45/21f88c9e66a19ec0fd3eeef9f3bb9857?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=n1EE7U574Cw3P87VKXC9G5uyXW~d5iMJEP56kYCgMAUxbzAQR8mYmWHVxb715P~xiEUYyeBDuePq0zp569esgAoOeAL43Xrs~6e4ql2tbu8PBGHurJoW0sA1IhoZ~gkgBRU2wMSgQudC6lxhSBXZusGcAvVASQ-PIKgXzzxC~O9416ONZVgDLjizvzclbB7hO919NF9q0pq2t8Nd35TAeCAQXb9rRAaYi2udFNHOGxeU5WMfoAqm95F362fE~gAWecJSb3GyZOAJyv0cTZdiVGxQZrbfOJLu7YBehCoaw~dIHrJmJAbp-4ws6e6M9sjK3XRwOpfNypUlHw9ritLVcQ__",
    "https://s3-alpha-sig.figma.com/img/667e/afea/644b3399dd668424b7691933f19b9113?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=rb3w7JAzpKTt7V7Cg2mGOtNxROVVZwKnLHpU4Vwx5fb~VyF9TOOQbdS2x37gomnrpvH~7pBNUA-HKHg1BbN0tA34Tp~d9LzR0yF9xbyf1zhKVR5uWXnzwMIAdyDh3RJ2i6T83fhtePtcG2ytLomBDchua2VmQlEkzBMyP8fLSqec7yLVhQWrEa3Wcu2LlsA~AKs1A7xPrChxyEccfL~DI-KE0FIbfBy9mIZeHIrAzHyd-qy3AEACd90Do67JAAAIjcrqHzpRpEUYtYYJEgCiWACSxDMaWsuukuO0pzJW~BDwAkF03FCcOLdOkcDXxKTm5TZDNss3jfp8o~RLSF0kHg__",
    "https://s3-alpha-sig.figma.com/img/be8a/d1f0/2815842b649c61a85add74c990023902?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=CUwvJdjVZK9Mby0G-hPv5vkyVrFVjf9wIkaqrt-jk0qleSYUVhJzacR7s-8vKC~i~rkwWiLJwnjP~iCI-6FyU6XyZQXL5PaIHBs6TY9m9mu8~rWjad4doqNfJ7nIxiCFeuxTFjuflsiwa9PXF2z04CMWce51Cwjm2IPMQtHzqVCsVlPJEVy28IXGXZVtXRNPC~XNI33gdRZV0DA89OhiFIZW6hM2H6aZMTG9K4EpWOoTNc7jTItC9OqQMCKav~k0~9vD8~4xW1QoPuJ~vxArRWGx2y0i5Whcm1QIaf1Clb4wo4sCqfz5npdyJuZLsl-UiKFuSSQRLx-b8Op2BgsirA__",
    "https://s3-alpha-sig.figma.com/img/9eab/918d/15f9df927205df120f5fd79054bf4ab1?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=S14bvXH7kHAAysrvrDUB6-gxIVPbZBgdWxI~2bE383GjY3alhG3cME~SjMzCiO~YnSNEj-Z8HHzFNwbvKSLH-V-MzaWoP1cfiyRrdDQxN~9F8rHe53Yp-BGUfPb4q6rS6wBok06CscRejb4h0DFvsTKWb3iirc8u8ivmmobyFOWbVfPOnRTGuBWFsBmLdDFDntRAF~Bl~z9buiwSIc3-Tg6ckv3KHDSZ~UFepGT5crkVd8oGHVX0CHf5XeWUp7EhQgaCgjCgN1ot7df0RlmJ-3UF~w0XSMc5i-5OahrlYe3H7vH5hU1mjEdDK1bPdDu-kNkWKay~mu~E9m4PrmUFAw__",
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

export default CustomPage;
