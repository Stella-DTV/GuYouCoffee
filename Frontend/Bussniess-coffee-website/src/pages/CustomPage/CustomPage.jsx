import React, { useRef, useState, useEffect } from "react";
import "./CustomPage.scss";
import { fetchAllCoffeeBean } from "@/services/coffeeBeanService";
import { TiMinus, TiPlus } from "react-icons/ti";
import { IoCloseCircleOutline } from "react-icons/io5";

function CustomPage() {
  const canvasRef = useRef(null);
  const [text, setText] = useState("");
  const [coffeeBeanLs, setCoffeeBeanLs] = useState([]);
  const [openDropdown, setOpenDropdown] = useState(null);

  // Dữ liệu các layout (cố định thứ tự)
  const [layout1, setLayout1] = useState([
    {
      id: 1,
      name: "Default",
      icon: <IoCloseCircleOutline />,
      imgPath:
        "https://s3-alpha-sig.figma.com/img/cbd5/2e13/49622e0c3a2757778779b45a0c0f902e?Expires=1742774400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=sYm65uAk1UhwEZS55UfxEQ5Cee5phGR9lTd0jXph4-PxFFU5zpDFNfSFLDF1pVtJ~BrfCzlbqDXYj78mkpQgzdljqwyPa~tSRSsUw4CUDK1ChIL6h~qg58DlD9lwATiOXCSce-tWs88kDVOhdqT8VFzizYMrpWBxijrF1KZNfqa64pdxsl4MAC2ZtY2re5zJGjsOAX~CsHC7ZpBfc9s3TuyC5gCTKryWaUA~ZtfZ4PfZOa4txzuNX1mT21ZuMKr16GG440cYdHUs5lobm2yvQJuRVDgv~3nbZ0B2j78~0ud7fYwRX~7XI8O-mS7exelDt05jE3ju1zYRoeAwbGXoyg__",
    },
    {
      id: 2,
      name: "Box",
      icon: "https://s3-alpha-sig.figma.com/img/f707/5012/0c784b506ac205282ad882a64cac330f?Expires=1742774400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=AlRD4vnXwMIeasq1sT-xQ28tqeVRsyjMKrdSjqFc3jIYcj797zYhnbu1y63EuBUOZ1DHpyqxbDKPsxokGGrewxq0v8mwuLIar3QDr3Sg5zSDWYK-ecokpq4tbucQv8Rp-uCTnGgLkUnSF8H~6usBrp-uIepMxwfvqQMN7E~jUXNqrpJN-JVP92ECQHMI4mwgrEaVKebTJpBXci4HdCQ981gQeSRO6E4Ri3Q9JRfMEkuSQCATfr~QPbf9NpgeIbt5NVi68Q31lcWMY8DMY3zdhUhifYZA48bEokRSscrNaqPwtmwVVjvHokF~ENTKsOYlR6ul-cE9M5e-QGKfG1AP9w__",
      imgPath:
        "https://s3-alpha-sig.figma.com/img/9bce/f4f8/aa02f1a2f25be1b6c0304cc2febfd4ca?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=F5i26GJu-0eLHOPk7wmBTVKEkorH5UOZ5XShCbge0SZUA3yHK~VsBslWK~1vDkPx4OAOQ1TXGfabr74m4xam2T-guX7a1-yzpYnDPQnG-DaLGWI4KDehK9EWw6xXd6OyZDCsYKg3bResXp0IVZ0yMNrL15iomjrnM4maAyVNzL9bRt1ATI2j6~QeHa3ekxVbTrqebDP1r-34udvHvPX7mnf9ug3nJCi~zVtHB89Qc9PBQm1mb5~b1oHFR12JOrXiviw2FOd6ELxZGDkt1N4nLNcotQz9Y0h5xl8DXdTedO18OKFUY5csO4fh0TjJ3zWO095tG1FSKyKpMa2V4E2RuA__",
    },
    {
      id: 3,
      name: "Bag",
      icon: "https://s3-alpha-sig.figma.com/img/c953/c925/8ae2afc8554dcd224f1f293efaa549a1?Expires=1742774400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=rsoP-~1TLN5vuN3DoQTuOMOAF59eFa06j7lfr15zBowMfpBRJt4Dg29hBrVQDiSeJjoDwR1~E~cSW~aL68ZM882mBoNDunHbPB03nyVB4kqMg-EuyAt5WP1SSUSj~aaNqbkTFfGwKdhKtnyFUCZKrksXJkB5vYkUqFN5E4LiT2~BnHFPe94ZILd~0H09ZMtCjn2JzUMWWrgX9a0kkSE4Ulv0pT1Q~wktTWimWmggerFSP6hPVh5vtz1jZn14YGUgswKr8TCU2YXrjTUFJVURETT6zgy4t3-4U1vZVU653BoDv6uzBml2YHJMobT20qsmS8F0Nvob2vsfahds9QIxrA__",
      imgPath:
        "https://s3-alpha-sig.figma.com/img/f20e/ec7a/89193e778bcadb9bb2dac46e23e75612?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=m75H8Pis9ajD2TZk3PXyoFyYQWbqs-Z2zLicEl19SQWzPh2M6IKQgM5EpsDVzaDTWJZCX2WiQpHVCN0V8mX9cTLKSXgBzCLdFU07qp7fyCs2pr6eGKADaC9ikoYi7tzZfwJD-xXS3l2XCmRd6aTxuptHtrtxMi-NV1u8St-5PhVMYV6Zi39t1S3AJNQUkhiP0eGVXYR80fAt1d3wzKZ0EMhY-XbQ-oRL0ovjIZWRs6NBPipb2P5AVV8W65KzaF9xL07VX7WUSGEZVjy8wYLoJdMmJrbHgdemAuKejt-Sc3urdikstY9-0Xp3vbagUVzW-X97wL1Le9cWR~jMX3scGg__",
    },
  ]);
  const [layout2, setLayout2] = useState({
    box: [
      {
        id: 1,
        color: "#ba0000",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/1177/1fbe/660de331c481abc430b719a32152b6a9?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=aNxTO0m5fMBcMbMQtYEaD7qU6MnqSOLrOvEikbBBm7ArVC8cY7ZK3QGWy~UynpVQokusTWdkjPZ-cBxLHuUs0qO4YouWXaWXK9MgRPG-d~ERN9SCRRelc5lWc35xSBla4xI-jFdCu1~Uvw0fCeKxd9EQwIDVuBL2Uw-Wm2rSzPq6OZdkVJgX6~IH6nL-yGJSgrwfupgiDULFAyXi5BZwHgbOOfnlh~txXtOJ2iQ-38c5VrsFKboquc9gHfPtw~5Ql3qQ2-TQ2VgJ3ZHsyg-kdxfcnQBTIEBCrbX71z5q~WmRqye98BR2Vd1PorElOFJz6Zozy9fn8QCDfCfPAkQpdw__",
      },
      {
        id: 2,
        color: "#078130",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/270d/93c8/bcf0b2abc5d6a2917046fee06744eb9e?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=nWESRkyt~MmMEdfRZBRlAaUK9s9XKZKtOhzaO7b7mTUx~o-wSI5dpHLgpGDrn-x8r6h5-daMJWSLlb49jMQ7aw8rmkq84QW8bDVP8Bk-bTUOcAfSViMMUpFxpgLvVHwmBpYt-b~xvvd6bfPs70K~J92aVbpGlMxxMe5snn1b9B9Cl-oBk3JVBs9gKynQ52zM0EEfygVB03G-LwVS~rh-D2DZvY5JAIC-igI5d5DzHz888aVU4JcLr5IOVUfmHpZAX~1n7upxE3yup2ZLsuarMvkOifu0t6ahdlGLXez6vKhzn4cBZN6VESfEn0zaqDnZQV8Z-QtW3JFu4dY4zW5pDw__",
      },
      {
        id: 3,
        color: "#FFD04E",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/925f/db32/932854437cdd0ca62219d14292addd9f?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=AMaugjQ33imAVHH0OIWcTuVCIvRbxvNFz0c1gNPSY-Gd0F0T~oBI7h9e26w8C2TNMznHTr~cgEOfLCO72AD8PGFQuYG4TCQDBkPUdzjhWCD-dwW317Ii~2WHyDNTWD4Fe2E7Roc3M8RdtWpvZHDe81sqDvNGsq6TrOYe6m5qXj4pgEpArphrC3DsP57UESqLY963i5cSiKPMY-~gcnykcKqiIWJooEp8LfCwfKycKf23WLaiVwUiEIssC4eLfYCY907pnLJVczRfSvStwOo9A1ZgB3pqTbIIUYJdMXVZNaaZZ48jWnqpiP9wutDfDZZe-dOFkHHZ4LTrELlCaBXESw__",
      },
      {
        id: 4,
        color: "#F8BBD0",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/6b13/1f5a/dd5f069edbf2a7e8c5415c16f3408ee1?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=D7sonbaEk6nSD5LAHT0l05rQakjEWxFg5FSj4H-YppGsSliFHICiYQdcABw-vPJ6FhDgZ5pagxTxjxuypn68VWeWBc6resdVwUW~0Oja2pK7dJTS4DITePwZ81dy6nQv9Q9k7-4bgI2Pc5o5-~iqJO8Z3P~6mLWsq6gZ6t-9LYREY1Ds4RNDsiBvDdblBbDwRvUO3HCA2Z8hThfvsH5jf4oOGmFaRecjH9Qx8~krTBRkYWTYLxoWXJD7-sMdW0wHdFtG~8n~zkC38d205RohDXABDoHubCl28p71gR8RArgALYeLzvvxXaWgRuhz7Z0EBoj8cIFbwJGaKpXNR93FWQ__",
      },
      {
        id: 5,
        color: "#FF9800",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/b665/6127/71311acd80379f3d33ef07757eaded2e?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=U7f020wqoQ~KrAfVEeMSZccosI5I1U-uD9lpoYKsUz8X03NRLi7N8UwYzkyROynBR7~zgWGV-YqYoyBii~E8X8IF5oFr6xsC~HHV7K3WTpbl8F1Mut4eea78VJVM58Wdt6oEszcvMBTaGp1FgTDntcc71y~hEdSOBFSEDJPd~1kN7Ok~yMJKFzcO8yqTMYZ2YgFkINiqbY28cveW~0ARGcUnfWuA99mj8bia53yq5~Ai2K~CQ-YP8Bk0LVNDjV1YkZwNRhR2M8nPZZxQqHq6Jdox92cUWxXat~lGjhWG798NHPZxkeGcfe-NYl0cwuasuXBhTYBfYAhrvRCHqwIJjw__",
      },
      {
        id: 6,
        color: "#4B2E2E",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/3e1d/56e1/b14957a3076d79330e5ea08dc707fa6b?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=Fyrrx-LB6V3C2j8lFMn00gyhc9xO3Pz3RsXoEcO4h5XDRmv9AS9VvqXIoR7X6d~hqqwHG2b7fmkMFUaxTXJqrWiYtsceIyILxuAHERLGRmfapE49wE2xVgnrWe4O6Lak1G3Yhy8maTk2mwjhk0tQEYzvIIrIuMuu35GjcoNphsZzp4wnkeKCmBhlr~q8GT4xOZTr7Dy5xC7JesmJAArIl09lPwluGyHXpW8fGlZrgXNicVJSsHijDjNs~6W6RFQeal~2hdf2HcBZUOL-HKfIe~U0rkqONOAagsQea818h~28wRMzW~ow5j9Pu62kQzYeBVmZaR3eR-cnnNAcGW3TcQ__",
      },
      {
        id: 7,
        color: "#FFFFFF",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/383d/c642/0113669b7cb60e572b735f6f3affd486?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=BNgkIqH-3wfbL1KrsTU0nuGJaXIOc~zVpcL8StrYuVmuN5grUraXWQ5Q6Frl5ku3ADdTMib5O5tB8CBUpedeZvrhFNgw5eSBhVgFHdtFGCTwA2JiHfiA1RE8m0gUvj-UZkq91mdcvCsS7abzUzjpOip1CdRF4EFV9-xqQynkmAQyUo-DBjOHafcGdoz7LtTciqIc23WTdGPjtKXQ7oP7nBTdm2pLsKyJ98lGh6yywG7sZSW9tvJJq2fm0yTUK3Bn32VemfwJyy4Q1k95i~VrihkCqvNsQugKoAeVYBSGp6jYJOVZYgT1Z68QjVLX010f5IJQ4rNBk6J7o6DwnK6EpQ__",
      },
    ],
    bag: [
      {
        id: 1,
        color: "#ba0000",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/5b9d/202b/b3c765b3c1e8ea1d78a7584478613a5b?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=g1DmANTB5BJiTizRi4Y7tDbYenaqbPyMpvHnEz0SwyF38wtXit8P90HjmVQ~7mhvpQ5qaB457FSLtWVeXH~ZB6cIXE24tMOuaAeUVWg7msbghikZdBTe2wXprsn8vn8tnuwVRXVUkdu8AKRJH91HIIMZtqqsWnBpUhsJF7CREODoM24zgnogYuxev4nSscWZsiB4okJWtm33E~uyC6KvQn7YfaCyBERjQgh~xu228t5lPwRypjmquoAgSd16Mnog0IXkHWwXO8cZ7D7SItizC97IQz9LJpMRp09KFsJjndtkCe5zq0Bq4QxJWuPs6EiQJQFx8nImbCr5aAvFVwEj7g__",
      },
      {
        id: 2,
        color: "#078130",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/0c7a/c983/159c2716262369aaf9cdad681614d763?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=Htuy-YQyuJ-LItZbh5xwnii9Zz0WtUETbIdcZqXbNLnXcyVpucX7miXTOVFv4I2dwzaQv9wDnS4xffA4-zM76Y9OLbuVAp0iCMh~R09mQNEIaVwiA88D9VkWqqWfXwaJcTY31kAPKnvicOo21q3La9aAQ6J-ObtNbEuU3aq87e3jfwEuX31jFKO-ocKpQ-2f4PYYT18GB2whPnCMe2mDacTxh8wnfyWdPmEKZEXupzboDmzHhOPw047oRRDPwpS9kdgeQyK06LXEf0HBDga97HWQ5IY9H1L5rG58qHlmJ4uW6WVX40fusCXBWDkCwZ5AhJSafntCKlT8llRYV9wuCA__",
      },
      {
        id: 3,
        color: "#FFD04E",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/fa9b/92d5/70b1633226bd55ced67d27d137a62ee5?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=NWlxkvRBPNOc3ihqDJINXglvQeuQMyAptqwmTJdHpnReFabWRebcwfZ5EuyjUoz7sPfugBgqWGkf67h-ImSe5mEo28tR6X2z-WgqN2IoV5Kf55GyuCPFRhsvLU~1hu6su66GyWuEgqeDo2I4o9LgxplNCKe0KYv~3nusNW5ZLBvTy~6vvuhMVR5NMasAP~tIq9egoOmPfj-38sjYLQyrb6e7xgqxPE0vbAHuBzR2anLlHIlUXtfQkcRIwEiCTW4tYK~9kg2RIgkBJK7G7IAhnFV576DGL0xb12I5zbMv2Uuss9xD3aDsSswy2gn~gbPBfEDYvCtC6ww01zN2SO4KRg__",
      },
      {
        id: 4,
        color: "#F8BBD0",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/305a/f81c/60db78187061700116d719932f2a5c47?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=Z5qgpbFQmYdY4hrnZr2DpUxHjeTSKTAhWXhKYmnFgwx9~Dluco7GikwmKAd39rLrpuIMdra7rIACnC-EC1pgabuiFPZ~yiWKrWEOIsBkBUEYGhwQp4djiRKYGsBbkKM6bVkx~z-~EnCjNFECUavfDMqR6oTZ17QpoE-siv2rK1WOeBSteWsq9ylMxReO1PmVha~IgovZaNsgWuckhCzIf-OS0xH--CEnnTUZicWOoiV9xuTto7PkyadMgqwNypKDfYX7K5wdGeCo5~4420fzSN8C4OJcKeNciz8q3EVPIGYkvURP8g~D8xTaJMD3AVTh7PHt8huhdMfYp~EEOICWpg__",
      },
      {
        id: 5,
        color: "#FF9800",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/39e4/5caa/2b67f87ede6fbc51bb7ad24e8f938134?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=YBAl-In4aQvtRpgvTz-RgEFSy7DKZJh3LIh5hI52ihnLpzD1BGENS757XPko-k3jXkQYETJ4aB59FlalX4lenTdVZdGQ9wt31KfJwsObJBS6FJtg6XpuSlNY6ybuklvnp4F5KB~25uwZhlDTknGO37ZE74D-dIWHEDCRb3t4d1xMBJVuTpoyh9EhkWuJcip3vUvVF6mT-tsTLHWHfZ11ZngzvXR~H3OCqnsjGFpnNDuf3959-bSOEYxZkHSPdLinfcjFzi1OE53NMz7Xsu8sowRrgSXB-3wwGa70lmnQ2L1yp~tEiKaAvXN-EpMxGqKD1Fr0VFfKGDdka5OQk-gcKA__",
      },
      {
        id: 6,
        color: "#4B2E2E",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/35a7/297a/a260f45de46ee699294ac8be607d7dc2?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=gz0D5OzxUPouibVbUtWw49Za2bm63~qnKvQt34pVnl0N0cJjwt8NS8t7fyaJaQ5F9-KeRWx5owbCHVPLJkwB1j5JvE~sm1aY5p0keqg~2O1PWptYzTdF7qwA~d9rUjeeNhzrUSETKjuf7W1bd363O-nydsYfK0kBEBrhEOWsJtVQFJ6xT~h6b0GAbCAZA8fT5hmUrw6bqplNi-sUCdulihM6Yifqe0IRrDOTQSf5HHLqB0p9YI6uUR~E0SjtL1oc9J2SADmW5OWVz6lmrWEcHhAscyzXf4vxw1wzlUCh5D02pJI4ja0poUXll0zf0P9JpTGa8AxTVW4jnf5SX~-JPQ__",
      },
      {
        id: 7,
        color: "#FFFFFF",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/bd16/b31a/a2e266ae5ce1bc88b71e7e2a28851ae0?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=s4Lcve~LKqU-fsewswpWltHhYpqVA3EafF0U9IzIcCwwm87GSkoctLAn3nHky635Mcaai1SL2C8a-WY5r3D3BMYo-Gftw6uBbVQM6Uwwn8m0lSvbrdjPgPWQclHoLX~E6tHJMjARBHrIkurIK7w70-6jmYObhU6ip-C67thihVO20v3Y13mRfcEIXxln26fYfiIPzXl1tFgMd~38cPlbR4loJ-WldGrS3qQNlsPvitx6q9YELJmQyt~kMulG6Xx0lLDThNVFQqDgSq9xEFGOp8ayfnq-Qxw1kpYC8oQxiCsfDXIx29job0OBkMGqH9m1hWxbjN2e6xpM~8pE3mdw1A__",
      },
    ],
  });
  const [layout3, setLayout3] = useState({
    pattern1: [
      {
        id: 1,
        color: "#ba0000",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/6e4e/7cff/a99c7597c76f9b8bc826e604ddc87bd7?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=se9aWh8MIxBhtnTfzoXs22OIy3jjPXIFFA59oBnPl6WSkhJqswEDFTjw-SGvllNB6gM1mK0IUS1r3EARJakejDzog~0GGyXMJV15wqY50IKPNSyHGSJeR8-AHybrnk3gccHswZOo1EDkTjhsMH1nHGkxVnyMtMitPBTycv-Tf3K7YAMm-DbdRWN6K7u~YOc1um4EU1UsZxRyyHbXRX5uQevLBpYYHFPdLXCTt5Ce60kizjVK5951~JInOqCVwB-gn01IxU63EzXrA67kEPTjxyf7B3EYM2xRNTobIPwMgdWhLDaP6dsDyI~HtE6WWL88pk5PxM1OUHKe-nTfcWLv7g__",
      },
      {
        id: 2,
        color: "#078130",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/67a9/479d/45b10c849494911da97b117232cdf019?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=oqzGNkqWbiwYxHky9vcCGlkAifA1-tjAuS83v-LzJSqchfNgJ87jhUVHyRiDL8R1m-ANR~dPdTlglQPUsyGbBYtXpOHxUhh9f49Dfgq85Iuz3hgmxGphDJ5XxMzMSa02EEPgQAnYiaL4WQQRMofs8cS-tA~D4H6TFfoJnPFyKAEuFkt1hjmEBrON6R3qIC1uAIyDJMAih0RZDNjyOHqadrkPz82s0acmHjnVM5DnXIMOnvys19n3ksMBCZX6eWH4XQCcsPPQe2Qo4PilLMmg6fyQl1usxTwkatBbGpfCgfFtukDbi5~WoSdVnjLuMW5BzoCpyj8lhwCH9J28YIkAEw__",
      },
      {
        id: 3,
        color: "#FFD04E",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/ebf8/de95/2a5e55c7ff7e847734e587386138dfab?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=i1WvdLvF0hg-0aM44Ih5wv1rujn67ukjuqqRkj-W8U6i0cNXwOlQAaJey6M-ofhoIrSdlKEQiqX8pM-0f6FrBPZylivDkjfJ8fPNyGqqnpvV-OMbzX7SM3pi4BEspRboQnLKjZp0CRwGyRUBxeQ4WmpVTWDfLZgTT0QudqvDzavgYGSQ6G~V7i8mSvMnAnoKm5cmY3AfS~sl2eUJm~R~OTl-Zce~wdQgA7T~dGRNIjbYQ76sZtewPDpA9ZnPKYvsu--MxVWxK6DKxdWiJO97gwLUF8PSiBDwYh5CXtrMyiIFrAWS54D4jgu4GuiTuoFGoQ37zHvIZRympA-7B0GPwg__",
      },
      {
        id: 4,
        color: "#F8BBD0",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/a9ad/e360/c02c49b7fb2412161eef84312cea7a06?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=t1kulf5JKOQ4peP-pmWIx-fUTvrUUD25rK1sKlKZftHAzq6cO7JGlI-Bc28ZFzRdNEmanoaDomJtanAASl3utrkA1~XGxhIruG7xGcTvLYjP3LYvMsTcl3XT1QoSBhcrRjTUoyCbdBH1fDlxyz7IMvWv8tPBHCJ6frzRiX~pOV6D68GLL6DjBA3aA~TrRpRTrJ6a384yF9eq6AjPXQzSrwehHKqE6LmpsAl5LxA06yHyi5CTO4ky-FPQieO~J~IuOCLs-GuFncCN4gKAQydwXrpPjwzsGXGav0VRKM~1zRrQKArI-lfA1rssTnVY8tGYk4LCFx1Rlg1mFFER1kYjJg__",
      },
      {
        id: 5,
        color: "#FF8000",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/dc8c/5849/c2e5fb63b5feadad9c60ef3befd4c1f4?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=OjHop4aLQ~hirUD7vquSUJ3DsFZ8FXtVYlDxe8LCT151hD1Zx~Ooxw3OlPOv2XViZ3Ko6RzJlTAisW3v5aiNY3a0ot5QVCrFgsMJy79J3MaqJ2GdhHDwK32lsssah6KRSrTchCbRQLgpndOXGVRZSkTRCLufKAqBa~eG40IIx~AVMo-Udyzfq0iI-BfTf0XX2scQ0NJOPT3JnDcfQlT~9~gFDx6BW3AlWZIR~w2MywLZulYyL2X60HhW4kjz0MEzjh3wclHqb9gb4kUorMbFa1g-W2HkvmBlP12FoGTB9BM-4-7miq1YtXHr-z8qXjPvlgPs9ny~Pojzjh1jELpViA__",
      },
      {
        id: 6,
        color: "#4B2E2E",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/433d/99a4/7572f11186d5a2fc3ffaa9f39b7ab80b?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=U5Rcg9nlCUIpYx2LARenkWFcJidhhRnpIPqy-kFWJ5SOKAjwoKhjYoMp2FHCihgSRxaLr2uirm6qLR6AMJ9SDItbJ2Wx0yV0FW5OW2D4K8bVuE~KrriZp8m7fj1JAUUBqdmRUsuZqqRniS8FsN2J3ODh2MG0Dd4mrI2sYFQFRgp2B6Uzj-T2jzhz8kaUuuFAJMRxkyEBj3samf85NMCC7HnMd214nGevqTGVFdTpX8AS2fzbIoTfcdcWKdDPuSEfEMiCPr3IrahrB~0~IeWpZX~xTbkfl44faQaSBc2tXBUCHCYGhmlzb94zDFDSQKF0aFgs5vf0msSQWRnjdafxtg__",
      },
    ],
    pattern2: [
      {
        id: 1,
        color: "#ba0000",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/f236/8b42/79d6b1807fbe7dd867c3b537e4a63362?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=OLrUR6FNSljeaamaqAER95WMea7AWRUBXBkcYNWwqAoOVYvlo-wvk~JdPOx0E-9i9JdG4xvLP36VDwGJHgVY6Z23XHumWu3SoIMQ-TMrkq23YKUWGh5mZgVhfDB2eGr0KD~-54-EzBWazrG7TW~OxKt-byl7IPqxVo70qY-r6NNifovg1TxbS0dlNlkPGQflTPew9tYs4DOR8g6Qvt0b-vMnZet4auyovNJdpkVKNxaNxP-SViUtQHsC8WHHQ-2UZwwAAKfnnOAicBsbmFPA85MhhQFch6-OAEmDKdwf0hR8zr0OkN3ZGLNPFHgJczv~9lVPajt2UKu9Q1~dZKpcqg__",
      },
      {
        id: 2,
        color: "#078130",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/8887/5480/e4b555090323303b3eb07f035f2c6916?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=gaDrhzgMJ5Si8BbXq9x4vHjRzJQRV~fDck4TYJS5Sl4qc1cnbsfRp4RdyhjThHbv5EnhBnrMH8muNemgzWneud7fOv0W~GC5jOpurcTP45ibMXFAIkLG-G--d7RMyKz-dsQGwHNRfiNHXLSFn9a1RowadOuuB56G7g8OzQG57kOq48FZu-mO63tggN5S3hq50j66wZAxD4RfVLQyqpIZCbaMeWjYpX5SEtixN5pw-mK0iCg3Hs2ibZ0FELUnshXSwsNb~L2jFgQLxvsPtROhMfjlkaDXR2b9vdHJScojI1fDR32t0wrIHMpiEQp~ff8K4zOjUQ8SfkOyiBFBJdDHKw__",
      },
      {
        id: 3,
        color: "#FFD04E",
        imgPath:
          "http://s3-alpha-sig.figma.com/img/47f3/5656/1f458ee14e647dbcb8c406d0813938a2?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=bslEv1ndppLjNUNWwVBNjxP8mWcfQKhZox4kEGgX4lYayEWXkoh-huJHrC6YgY49FtPrA1TZ-Gt-8e79XQsrDbH3b9E-oXpt2pd8jMAbrukxLroBs~kVRjnYb51T4vn-ec15XohYHDG4qA6dQhO6BHLUYpZnd9iRhTUBONdMQ-SsVIQn0s3R6QYs3FFtrFJN1Xe7C2rM2goqdc4K0B2pUn-y3Bjxhg6h5ukA~zVPwPapicSzoDY0aK-ET~0KkfmtwNjGIUbtwvJWyAYl~I9QIyjTag6yHBDOkWxzXQnXKXGalIWdgw7odQYO3R~bDh-l4jUstQBT7zlwObBJS6Ka6Q__",
      },
      {
        id: 4,
        color: "#F8BBD0",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/e609/a5a2/e792ff2a88f2d42e065d16fdb33420cf?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=SfVuqr1OWt~s6CDoaTMyysMdSFJpL8xcl5bOpVSez-Ysr~khUWdsPVnKGzcziJkMq7cB2m-HnZcaapiDmtxJkd-elP5xBQQYbRMk4sy6JnqiCTxEGpwW2z9u8NUnearaxdHM6UggYsdM3xX-QvMg3gYkmC3cXgOI6sUClnh7aZJY6pStTaLG3cLg1C0v2Pci-N2iYau2IlmTifHQGiiPwVGiqJ~FF8G2VcVl-~J8P7BTiSJD3KFzQqrwt~Jt6Zj~KcMkGf0VN4V~JnVJHsUipSURasVuOW2xz5qUJP56jcQ5Y64PHSA15pFDALwYYjB0Er9Cok0MIP21llJPI4~-wQ__",
      },
      {
        id: 5,
        color: "#FF8000",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/6c93/c2b3/1b69b72a13798a966d8736a46f26e641?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=RfG4OR36o9rcbthowEnIyo-sk2BGC7ofLZR~HPm6fHmH8GxK2zox9~g2jQXqpHhBqd-DxVNjd59Dv1~JsbMc4MC~JrwuGLKun2PyhISGHjORG-TiN6Cb1fmkn6q5WmIiiVaS~3N6pSAck-pOuxhU64OqOq~RzO05Xprx76k8za4SrONbAxlXB9FSAolfib-xjqd2inEOSL8PRQ2bOYO6j-neV9xTWoqg8V94hMY~ormmqQPi-Ml5~I8zMfhYE7a8XDzVdPQIQ4POrDHKMaiAnKMAPsEiK3nU9DjC0J-d3xzSsriHt7SYazZvuFJJ3oVTBqdKnyQvn5vUkrEqwOxpMQ__",
      },
      {
        id: 6,
        color: "#4B2E2E",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/b458/d09f/301b63d0c4f91ff50c2f06fecb7a7f0b?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=YoI-dnG4-dzdURGAKdNdmplP7I2E0vePluc5lWWnHZauM7nI4PYR7xlX~qgvBQaIoiJCGDkSexmxnEldjtpheS0YfkHx~b~V8HUMDNastM1dT55P0pFEFr7ZfIq32jjI8ER7vNEN5hqukNHe~CVKFcI5SZx-YJ5UjccqbaYFtK8zcfNNpeuX5-LfhEgTxmfx16iLLfwUPfYxV8xcXuIOBKszL6F0UpoXDln9ZqbT5uL2g0K3ybBqyBJk11ouWb8nSymrDzwfKOajXTYI21eQ6zYq1CSylwRGbm2twzNDEtVTj8qKeIDMZx0L~IEn3kfkmlUU6K8i1og48nSglGKljw__",
      },
    ],
    pattern3: [
      {
        id: 1,
        color: "#ba0000",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/be12/665e/ee4b5d26fe2ca0d52b95d3d006a3a166?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=WeYxYtV4jBVZwywehFAJ0Sbn~3QtIqRr38c0ExcMN3KuUmMZR0gRC1~618RjWS2IJG5c4TkHVREkgKeQagHSsxJhbrIicxh-lvuSH9MtG5xa00hGiDT8XCRHhU7md1vmXTe9XUw-3OMzwLGBluCl80U69oI74ZV2MaLYrhftGyhGVx2xrast1wr0zjTaT8MTGJbM1qPn~37inZBuu9WBCrkLjwvAQGeQG4K7rWDyK~9HNaAVQVxrMaXIg0fjdqs-TTxGTGHQPlY2jWmRkb~x0-J8D1c--xPDMjpYUDUbxieg~B9vhXHu1OOWUTRiIQaH1-CXCDQWqznB-xl2rIVvPQ__",
      },
      {
        id: 2,
        color: "#078130",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/7c4e/9064/3326f417341e822670c056639906cbc4?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ImTMeXM4O1BmMcM~~E5vEUDRwtj7xysQyp74MRwkjnzMn-yKr7lswPacxJAv63wMJ6MW~5kxE6A32E4LP0rItagnTQwWcCCGvfvh73XCIA4xfjme6cKSat0BDO2suIAqKnFqnSgzQHMjPFkPZ7gTZhc60o8Ed00kTQ~0gUAsNQgufdWZQG9MYl2-ubQozNGsiES8MpDQf--zKZlM3sQPpPtI9b3QDUKInEauYuVYjGpreP~f93qLcV19EEYyagvMjGGnTwVqXa0vUNRnfGmhTaGttZPxI0UtIsieUZQO4WNwBlAFMJjrx4JgMunm~Bk~vkgtjWIVaOuJHVCdwRPl7Q__",
      },
      {
        id: 3,
        color: "#FFD04E",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/0526/db66/030ae1249c3bba7d0978fa38dd118ec3?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=Oicwa8PhwVFbfjcpybSwr16l12UzXXl9lsmo9tPvjtyPLrPpahjFJQaSSYpg~h9j~xcuUCqC4RdMywLP8G6c2kCcrUTtqFQ-~agAmdo~MONclBlA~IfLEPsZq2evNrNXBp9EoPV3Cal-lGEONUzCJq4ijeHFeDyCzAnIY3dSkwI7zwzNd5GMD4zS2FLjH9EUdV~88yMi6pvODJlSrRGLRbCXdA47HllpR5Tvo~iVV6LkjB4crBu9pRfJjEZiXJGtUCxi1SZWA0wzVOEll0JeHQDU9HBP6Xpe8kvAfkvyxFmpVxE2RTL5rdccdWCUqUQE0G4OTMsxMMMpuS5yiUYEnA__",
      },
      {
        id: 4,
        color: "#F8BBD0",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/b6f7/6d13/11cd602a1cb76091e767c0752d6d54cf?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ms5WSUMdQiZvR9NGY0GSdfx7WksQdSghSErJsmEDzWjkGYWUXI1CeOoUDQDQcVaCaKJ6REjyCT~xdroxnXXepjglBPuXxT9WLNCd-sRSAL3wP0iiB4ugAEGVsVhNcnv17wSDXJ7W8TFsAbnjHKULKEQIw0GoB7~xHgCYaBtrz2mKdr8tECps5o2yCPevBcHjc8zl1Y8q4vK9VaPBoFcLfnjia2AVDV5WFROxx18niAu7vy4yKJLekjEXPcUKTv9IORV6lNEvr1KP2VIpzDmMf4qZeZDeE~y96O4lU022sDhwFhmEkS4n8sYHMf1S~j0MKbzFjzCK1g8M0AesJo~hOQ__",
      },
      {
        id: 5,
        color: "#FF8000",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/2bb2/f6f5/92f72c2da80ac628ade89be4196f4d5d?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=JlbtWpNcZm94go0PMuUz-M00O6akwtMIl8Hnb2CdgZEmoq-cO67nhDTwmDqb3txVJBa0YqPicrTZ2mDApuAiFpF2V0JfQgHXKspv0Gei7KpUhB9pKzsq20NWEEfA68Z0mTpRJpaBdpRrUJOG-G16w8s7KJzSWAaPfuBZRUDX7CDhNjPNJHhpKvqHLtWgPvbYIqmVafCLG8w2~wyD8v4hlRTcTE2AFYH3GOmR9alBHSCTCae71abcCDKqci9tts6jC5CqNRAJa2~d-8lSZiCcX9rt4k9S4bG2-N0ipUEqAnzzF-tSlGqatevoeiqE4QWpuUIeC6NLltb0DI0XUbRh1Q__",
      },
      {
        id: 6,
        color: "#4B2E2E",
        imgPath:
          "https://s3-alpha-sig.figma.com/img/ba7b/d3fe/444a1566c7513a5b574bf2bcef0c7298?Expires=1742169600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=JAQK1dLumvT2ngWjnUS06uJ-r9KR2d65NOC~qk5ESspua4uuYu3Ok3baVBMzp4BVcrhbbNrQGCOlPiAn-hJCXdH5zoW2oyhA4gwIRQ51H84RBlMMHJo-VPsSZ~Etu0itNf4LzX-xiJT5Rb34xFKuAYO2VdNSDn-Vtsl~HgC23vTycDjMOMGepg9lF5Ve-oa-wrmgiEtAXQCXdXIS9pN13AWyhjKfUFQZByLeUw7dve3Pj4AA92CtcGhf5ticfKCXHo90ngEh1LNI9RPNCA2~7I8u5CmlzTzWTmD8bjqAotKjXWv2PPt06oxg0gymfeGkIHgVpR4LrQhHaLNY2S7lPg__",
      },
    ],
  });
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

  const [coffeePercents, setCoffeePercents] = useState([]);

  // Khởi tạo state khi có dữ liệu từ props
  // useEffect(() => {
  //   if (coffeeBeanLs.length > 0) {
  //     setCoffeePercents(
  //       coffeeBeanLs.map((_, index) => (index === 0 ? 100 : 0))
  //     );
  //   }
  // }, [coffeeBeanLs]);
  useEffect(() => {
    if (Array.isArray(coffeeBeanLs) && coffeeBeanLs.length > 0) {
      setCoffeePercents(
        coffeeBeanLs.map((_, index) => (index === 0 ? 100 : 0))
      );
    }
  }, [coffeeBeanLs]);

  const updatePercent = (index, change) => {
    let newPercents = [...coffeePercents];
    let newValue = newPercents[index] + change;
    let total = coffeePercents.reduce((sum, p) => sum + p, 0);

    if (newValue < 0 || newValue > 100 || total + change > 100) return;

    newPercents[index] = newValue;
    setCoffeePercents(newPercents);
  };

  const totalPercent = coffeePercents.reduce((sum, p) => sum + p, 0);

  const handleSelectImage = (layout, image) => {
    setSelectedImages((prev) => ({
      ...prev,
      [layout]: [image],
    }));
  };

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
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

  const getAllCoffeeBean = async () => {
    try {
      const res = await fetchAllCoffeeBean();
      setCoffeeBeanLs(res.items);
    } catch (error) {
      console.error("Error fetching coffee bean", error);
    }
  };

  useEffect(() => {
    getAllCoffeeBean();
  }, []);

  console.log("coffee bean", coffeeBeanLs);

  // console.log("Device Pixel Ratio:", window.devicePixelRatio);

  return (
    <div className="mt-[82px] custom-container">
      {/* <div className="custom-wrapper">
        <h3></h3>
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
      </div> */}
      <div className="custom-wrapper">
        {/* <div className="custom-item"> */}
        {/* <CoffeeSelection coffeeBeanLs={coffeeBeanLs} /> */}
        <div className="custom-item">
          <h1 className="custom-h1" onClick={() => toggleDropdown(1)}>
            1. Chọn loại hạt cà phê
          </h1>
          {openDropdown === 1 && (
            <div>
              <p className="custom-p">
                Bạn có thể chọn tỉ lệ 1 loại hạt bất kì 100%, hoặc kết hợp tỉ lệ
                2 loại hạt, hoặc tỉ lệ 3 loại hạt dựa vào nhu cầu của bạn miễn
                tổng là 100%
              </p>

              <div className="choose-coffee-ls">
                {coffeePercents.length > 0 &&
                  coffeeBeanLs.map((coffee, index) => (
                    <div
                      className="coffee-bean-wrapper"
                      key={coffee.coffeeBeanId}
                    >
                      <h3>
                        {coffee.name} - {coffee.description}
                      </h3>
                      <p>Tỉ lệ pha trộn</p>
                      <div className="coffee-percent">
                        <button onClick={() => updatePercent(index, 10)}>
                          <TiPlus />
                        </button>
                        <h1>{coffeePercents[index]}%</h1>
                        <button onClick={() => updatePercent(index, -10)}>
                          <TiMinus />
                        </button>
                      </div>
                    </div>
                  ))}
                <h1 className="percent-result">
                  Tổng:{" "}
                  {/* {coffeePercents.length > 0
                ? coffeePercents.reduce((sum, p) => sum + p, 0)
                : 0} */}
                  {totalPercent}%
                </h1>
              </div>

              <button
                className={`btn-custom-page ${
                  totalPercent !== 100
                    ? "cursor-not-allowed opacity-50"
                    : "btn-active"
                }`}
                disabled={totalPercent !== 100}
                onClick={() => toggleDropdown(2)}
              >
                TIẾP TỤC
              </button>
            </div>
          )}
        </div>
        {/* </div> */}
        <div className="custom-item">
          <h1 className="custom-h1" onClick={() => toggleDropdown(2)}>
            2. Chọn loại bao bì cà phê
          </h1>
          {openDropdown === 2 && <div></div>}
        </div>
        {/* <div className="custom-item"></div> */}
        {/* <div className="custom-item"></div> */}
        {/* <div className="custom-item"></div> */}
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

const CoffeeSelection = ({ coffeeBeanLs }) => {
  const [coffeePercents, setCoffeePercents] = useState([]);

  // Khởi tạo state khi có dữ liệu từ props
  useEffect(() => {
    if (coffeeBeanLs.length > 0) {
      setCoffeePercents(
        coffeeBeanLs.map((_, index) => (index === 0 ? 100 : 0))
      );
    }
  }, [coffeeBeanLs]);

  const updatePercent = (index, change) => {
    let newPercents = [...coffeePercents];
    let newValue = newPercents[index] + change;
    let total = coffeePercents.reduce((sum, p) => sum + p, 0);

    if (newValue < 0 || newValue > 100 || total + change > 100) return;

    newPercents[index] = newValue;
    setCoffeePercents(newPercents);
  };

  return (
    <div className="custom-item">
      <h1 className="custom-h1">1. Chọn loại hạt cà phê</h1>
      <p className="custom-p">
        Chọn tỷ lệ hạt cà phê, tổng các thành phần phải bằng 100%.
      </p>

      <div className="choose-coffee-ls">
        {coffeePercents.length > 0 &&
          coffeeBeanLs.map((coffee, index) => (
            <div className="coffee-bean-wrapper" key={coffee.coffeeBeanId}>
              <h3>
                {coffee.name} - {coffee.description}
              </h3>
              <p>Tỉ lệ pha trộn</p>
              <div className="coffee-percent">
                <button onClick={() => updatePercent(index, 10)}>
                  <TiPlus />
                </button>
                <h1>{coffeePercents[index]}%</h1>
                <button onClick={() => updatePercent(index, -10)}>
                  <TiMinus />
                </button>
              </div>
            </div>
          ))}
        <h1 className="percent-result">
          Tổng:{" "}
          {coffeePercents.length > 0
            ? coffeePercents.reduce((sum, p) => sum + p, 0)
            : 0}
          %
        </h1>
      </div>

      <button className="btn-custom-page">TIẾP TỤC</button>
    </div>
  );
};

export default CustomPage;
