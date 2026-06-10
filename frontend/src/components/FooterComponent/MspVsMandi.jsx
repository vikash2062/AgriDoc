import React, { useMemo } from "react";
import MSP_DATA from "./mspData";
import "./MandiPrices.css";

// 🔹 Commodity name mapping (API → MSP)
const normalizeCommodity = (name) => {
  if (!name) return null;

  const n = name.toLowerCase();

   // 🌾 CEREALS
  if (n.includes("wheat") || n.includes("gehun") || n.includes("गेहूं")) return "Wheat";
  if (n.includes("paddy") || n.includes("rice") || n.includes("धान")) return "Paddy";
  if (n.includes("maize") || n.includes("corn") || n.includes("मक्का")) return "Maize";
  if (n.includes("barley") || n.includes("जौ")) return "Barley";
  if (n.includes("jowar") || n.includes("sorghum") || n.includes("ज्वार")) return "Jowar";
  if (n.includes("bajra") || n.includes("pearl millet") || n.includes("बाजरा")) return "Bajra";
  if (n.includes("ragi") || n.includes("finger millet") || n.includes("रागी")) return "Ragi";

  // 🌱 PULSES
  if (n.includes("gram") || n.includes("chana") || n.includes("चना")) return "Gram";
  if (n.includes("tur") || n.includes("arhar") || n.includes("अरहर")) return "Tur";
  if (n.includes("moong") || n.includes("mung") || n.includes("मूंग")) return "Moong";
  if (n.includes("urad") || n.includes("black gram") || n.includes("उड़द")) return "Urad";
  if (n.includes("masur") || n.includes("lentil") || n.includes("मसूर")) return "Masur";
  if (n.includes("pea") || n.includes("matar") || n.includes("मटर")) return "Peas";

  // 🌼 OILSEEDS
  if (n.includes("mustard") || n.includes("sarson") || n.includes("सरसों")) return "Mustard";
  if (n.includes("soybean") || n.includes("soy") || n.includes("सोयाबीन")) return "Soybean";
  if (n.includes("groundnut") || n.includes("peanut") || n.includes("मूंगफली")) return "Groundnut";
  if (n.includes("sunflower") || n.includes("सूरजमुखी")) return "Sunflower";
  if (n.includes("sesame") || n.includes("til") || n.includes("तिल")) return "Sesame";
  if (n.includes("safflower") || n.includes("कुसुम")) return "Safflower";
  if (n.includes("niger")) return "Nigerseed";

  // 🍬 COMMERCIAL CROPS
  if (n.includes("cotton") || n.includes("kapas") || n.includes("कपास")) return "CottonMedium";
  if (n.includes("sugarcane") || n.includes("ganna") || n.includes("गन्ना")) return "Sugarcane";
  if (n.includes("jute") || n.includes("जूट")) return "Jute";

  // 🥔 VEGETABLES
  if (n.includes("potato") || n.includes("aloo") || n.includes("आलू")) return "Potato";
  if (n.includes("onion") || n.includes("pyaz") || n.includes("प्याज")) return "Onion";
  if (n.includes("tomato") || n.includes("tamatar") || n.includes("टमाटर")) return "Tomato";
  if (n.includes("brinjal") || n.includes("eggplant") || n.includes("बैंगन")) return "Brinjal";
  if (n.includes("cabbage") || n.includes("पत्ता गोभी")) return "Cabbage";
  if (n.includes("cauliflower") || n.includes("फूल गोभी")) return "Cauliflower";
  if (n.includes("okra") || n.includes("bhindi") || n.includes("भिंडी")) return "Okra";
  if (n.includes("peas green")) return "Peas";
  if (n.includes("carrot") || n.includes("गाजर")) return "Carrot";
  if (n.includes("radish") || n.includes("mooli") || n.includes("मूली")) return "Radish";

  // 🌶️ SPICES
  if (n.includes("chilli") || n.includes("mirch") || n.includes("मिर्च")) return "Chilli";
  if (n.includes("turmeric") || n.includes("haldi") || n.includes("हल्दी")) return "Turmeric";
  if (n.includes("coriander") || n.includes("dhania") || n.includes("धनिया")) return "Coriander";
  if (n.includes("cumin") || n.includes("jeera") || n.includes("जीरा")) return "Cumin";
  if (n.includes("garlic") || n.includes("lahsun") || n.includes("लहसुन")) return "Garlic";
  if (n.includes("ginger") || n.includes("adrak") || n.includes("अदरक")) return "Ginger";

  // 🍎 FRUITS
  if (n.includes("banana") || n.includes("kela") || n.includes("केला")) return "Banana";
  if (n.includes("mango") || n.includes("aam") || n.includes("आम")) return "Mango";
  if (n.includes("apple") || n.includes("seb") || n.includes("सेब")) return "Apple";
  if (n.includes("orange") || n.includes("santra") || n.includes("संतरा")) return "Orange";
  if (n.includes("grapes") || n.includes("angoor") || n.includes("अंगूर")) return "Grapes";
  if (n.includes("guava") || n.includes("amrud") || n.includes("अमरूद")) return "Guava";

  // 🌿 OTHERS
  if (n.includes("fodder")) return "FodderMaize";
  if (n.includes("guar") || n.includes("ग्वार")) return "Guar";
  if (n.includes("isabgol") || n.includes("इसबगोल")) return "Isabgol";

  return null;
};

const MspVsMandi = ({ data = [], lang }) => {

  // 🔹 Remove duplicate crops (take latest price)
  const uniqueCropData = useMemo(() => {
    const map = {};

    data.forEach((item) => {
      const key = normalizeCommodity(item.commodity);
      if (!key || !MSP_DATA[key]) return;

      map[key] = {
        commodityKey: key,
        mandiPrice: Number(item.modal_price),
      };
    });

    return Object.values(map);
  }, [data]);

  return (
    <div className="msp-container">
      <h3>
        {lang === "en"
          ? "📊 MSP vs Live Mandi Price (Govt Data)"
          : "📊 एमएसपी बनाम लाइव मंडी भाव"}
      </h3>

      <div className="msp-grid">
        {uniqueCropData.map((item, index) => {
          const mspInfo = MSP_DATA[item.commodityKey];
          const diff = item.mandiPrice - mspInfo.msp;

          return (
            <div
              className={`msp-card ${
                diff < 0 ? "below-msp" : ""
              }`}
              key={index}
            >
              <h4>{lang === "en" ? mspInfo.en : mspInfo.hi}</h4>

              <p>
                {lang === "en" ? "MSP" : "एमएसपी"}: ₹{mspInfo.msp}
              </p>

              <p>
                {lang === "en"
                  ? "Live Mandi Price"
                  : "लाइव मंडी भाव"}
                : ₹{item.mandiPrice}
              </p>

              <p className={diff >= 0 ? "profit" : "loss"}>
                {diff >= 0
                  ? `+₹${diff} ${
                      lang === "en" ? "Profit" : "लाभ"
                    }`
                  : `₹${Math.abs(diff)} ${
                      lang === "en" ? "Loss" : "नुकसान"
                    }`}
              </p>

              {diff < 0 && (
                <span className="warning">
                  {lang === "en"
                    ? "⚠ Below MSP"
                    : "⚠ एमएसपी से कम"}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MspVsMandi;
