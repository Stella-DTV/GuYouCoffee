import { useNavigate } from "react-router-dom";

export const CoffeeCard = () => {
    const navigate = useNavigate();
    const handleProductDetail = () => navigate(`/products/1`);
    return (
      <div className="coffee-card-container" onClick={handleProductDetail}>
        <img src="https://s3-alpha-sig.figma.com/img/2193/75f4/e9b3e902086ee47cc075a10bbeadffec?Expires=1742774400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=b1Xo5TBAL7CBagGRGz5mneZFRbY7LCormUnl3DN7-i3Gs2VPMZaH28ABfinJS5tXlQS5Cf0IlMLTPH33wD6MWrMOl3kPHN03QBODvemPF70tX7SryFcfZF7s6edPNxzNAPga8yvL9lhZBk7EHfXIT7H23L0Ha1DoKmkxAkQ8xQmfxN0xZ9nEDE0d-kOKfmzK69qjP1~v-2sCp6QDTFMc-eHIlC-vOzDo5WnA3ukXC6syQI~hRqkHr877kI5DsWUM88aH30aXb4gSIrfDXNPfSzC-G8fkjodRVGQfxAxNCR93DYmg1FdRaa2T7dP6HSmmmg5KqtbatFkg-riMpKfEKw__" alt="coffee img" />
        <h2>Đậm hương CHOCO - RUTTY</h2>
        {/* <p>80% ARABICA - 20% ROBUSTA</p> */}
        <h3>Từ 200,000Đ</h3>
      </div>
    );
  };