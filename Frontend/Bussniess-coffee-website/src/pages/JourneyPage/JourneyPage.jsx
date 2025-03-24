import "./JourneyPage.scss";

function JourneyPage() {
  return (
    <div className="mt-[82px] journey-container">
      <div className="banner"></div>
      <h1 className="h1-title">
        HÀNH TRÌNH CÀ PHÊ – TỪ ĐẮK LẮK ĐẾN TÁCH CỦA BẠN
      </h1>
      <div className="journey-1" style={{ marginBottom: "1rem" }}>
        <div className="wrapper wrapper-text">
          <h2 className="h2-title">1. Khởi nguồn từ vùng đất Đắk Lắk</h2>
          <p className="info">
            Hành trình của mỗi hạt cà phê bắt đầu từ vùng đất đỏ bazan màu mỡ
            của Đắk Lắk – thủ phủ cà phê Việt Nam. Với độ cao trung bình
            500-800m so với mực nước biển, khí hậu mát mẻ cùng thổ nhưỡng giàu
            dinh dưỡng, nơi đây tạo ra những hạt cà phê đậm đà, hương thơm đặc
            trưng, được thế giới công nhận.
          </p>
          <br />
          <h2 className="h2-title">
            2. Chọn lọc kỹ lưỡng – Chỉ giữ lại những gì tốt nhất
          </h2>
          <p className="info">
            Mỗi vụ mùa, chúng tôi thu hoạch thủ công bằng phương pháp hái chọn
            (hand-picking), chỉ lựa những quả cà phê chín đỏ. Điều này giúp giữ
            trọn vị ngọt tự nhiên và hạn chế vị chát do lẫn quả xanh.
          </p>
        </div>
        <div className="wrapper">
          <img
            src="/imgs/journey-1.jpg"
            alt="journey-1"
            style={{ height: "90%", width: "100%" }}
          />
        </div>
      </div>
      <div className="journey-2">
        <h2 className="h2-title">3. Sơ chế – Lưu giữ tinh hoa hương vị</h2>
        <p className="info">
          Hạt cà phê sau thu hoạch được xử lý bằng nhiều phương pháp để tạo ra
          những phong cách hương vị khác nhau:
        </p>
        <p className="info">
          <strong>Sơ chế khô (Natural):</strong> Hạt cà phê được phơi nguyên
          trái dưới ánh nắng Đắk Lắk, mang đến vị ngọt tự nhiên và hương thơm
          trái cây.
        </p>
        <p className="info">
          <strong>Sơ chế ướt (Washed):</strong> Giúp loại bỏ phần nhớt, làm nổi
          bật vị chua thanh và hậu vị sạch, phù hợp với gu tinh tế.
        </p>
        <p className="info">
          <strong>Sơ chế mật ong (Honey):</strong> Kết hợp giữa hai phương pháp
          trên, giữ lại một phần đường tự nhiên từ vỏ quả, tạo nên hậu vị ngọt
          dịu và cân bằng.
        </p>
        <div className="wrapper-2">
          <div className="img-item">
            <img src="/imgs/journey-2.png" alt="journey-2" />
            <p>Sơ chế khô (Natural)</p>
          </div>
          <div className="img-item">
            <img src="/imgs/journey-3.png" alt="journey-3" />
            <p>Sơ chế ướt (Washed)</p>
          </div>
          <div className="img-item">
            <img src="/imgs/journey-4.png" alt="journey-4" />
            <p>Sơ chế mật ong (Honey)</p>
          </div>
        </div>
      </div>
      <div className="journey-1">
        <div className="wrapper wrapper-text">
          <h2 className="h2-title">
            4. Nghệ thuật rang – Định hình phong cách cà phê
          </h2>
          <p className="info">
            Mỗi mẻ cà phê được rang theo công thức riêng để làm bật lên những
            đặc trưng vốn có:
          </p>
          <p className="info">
            <strong>Light Roast (Rang nhạt):</strong> Hương thơm trái cây, chua
            nhẹ, thích hợp pha Pour Over, Cold Brew.
          </p>
          <p className="info">
            <strong>Medium Roast (Rang vừa):</strong> Cân bằng giữa vị chua
            thanh và độ đậm đà, lý tưởng cho pha máy hoặc pha phin.
          </p>
          <p className="info">
            <strong>Dark Roast (Rang đậm):</strong> Hậu vị chocolate, đắng nhẹ,
            body dày, phù hợp với gu cà phê truyền thống Việt Nam.
          </p>
        </div>
        <div className="wrapper">
          <img src="/imgs/journey-5.png" alt="journey-5" />
        </div>
      </div>
      <div className="journey-1">
        <div className="wrapper wrapper-3">
          <img src="/imgs/journey-6.png" alt="journey-6" />
          <img src="/imgs/journey-7.png" alt="journey-7" />
        </div>
        <div className="wrapper  wrapper-text ml-4">
          <br />
          <h2 className="h2-title">5. Đóng gói – Giữ trọn sự tươi mới</h2>
          <p className="info">
            Sau khi rang, cà phê được đóng gói ngay lập tức trong túi có van một
            chiều để đảm bảo độ tươi và hương thơm không bị bay mất.
          </p>
          <br />
          <h2 className="h2-title">
            6. Từ vùng đất Đắk Lắk đến ly cà phê của bạn
          </h2>
          <p className="info">
            Chúng tôi tin rằng mỗi tách cà phê không chỉ là một thức uống mà còn
            là một câu chuyện về đất – người – tâm huyết. Khi bạn thưởng thức
            sản phẩm của chúng tôi, bạn đang đồng hành cùng một hành trình mang
            cà phê nguyên bản, chất lượng cao từ Đắk Lắk đến tay những người yêu
            cà phê đích thực.
          </p>
        </div>
      </div>
    </div>
  );
}

export default JourneyPage;
