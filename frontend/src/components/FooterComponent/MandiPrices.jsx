import React, { useEffect, useState } from "react";
import axios from "axios";
import MandiTable from "./MandiTable";
import MandiChart from "./MandiChart";
import LanguageToggle from "./LanguageToggle";
import MspVsMandi from "./MspVsMandi";


const API_KEY = "579b464db66ec23bdd00000151adbcdc44f94d7c5c00dc8e12843440";

const MandiPrices = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  const [stateFilter, setStateFilter] = useState("");
  const [districtFilter, setDistrictFilter] = useState("");
  const [cropFilter, setCropFilter] = useState("");

  const [lang, setLang] = useState("en");

  const fetchPrices = async () => {
    try {
      const res = await axios.get(
        "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070",
        {
          params: {
            "api-key": API_KEY,
            format: "json",
            limit: 2000, // all states + all fasal
          },
        }
      );

      setData(res.data.records);
      setFilteredData(res.data.records);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPrices();
    const interval = setInterval(fetchPrices, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let temp = data;

    if (stateFilter) {
      temp = temp.filter((i) => i.state === stateFilter);
    }

    if (districtFilter) {
      temp = temp.filter((i) => i.district === districtFilter);
    }

    if (cropFilter) {
      temp = temp.filter((i) => i.commodity === cropFilter);
    }

    setFilteredData(temp);
  }, [stateFilter, districtFilter, cropFilter, data]);

  // dropdown values
  const states = [...new Set(data.map((i) => i.state))];
  const districts = [
    ...new Set(
      data
        .filter((i) => i.state === stateFilter)
        .map((i) => i.district)
    ),
  ];
  const crops = [
    ...new Set(
      data
        .filter((i) => !stateFilter || i.state === stateFilter)
        .map((i) => i.commodity)
    ),
  ];

  return (
    <div className="mandi-container">
      <div className="mandi-header">
        <h2>
          {lang === "en"
            ? "🌾 All India Mandi Prices (All Crops)"
            : "🌾 अखिल भारतीय मंडी भाव (सभी फसलें)"}
        </h2>
        <LanguageToggle lang={lang} setLang={setLang} />
      </div>

      {/* FILTER SECTION */}
      <div className="filter-row">
        <select onChange={(e) => setStateFilter(e.target.value)}>
          <option value="">
            {lang === "en" ? "Select State" : "राज्य चुनें"}
          </option>
          {states.map((s, i) => (
            <option key={i} value={s}>{s}</option>
          ))}
        </select>

        <select onChange={(e) => setDistrictFilter(e.target.value)}>
          <option value="">
            {lang === "en" ? "Select District" : "जिला चुनें"}
          </option>
          {districts.map((d, i) => (
            <option key={i} value={d}>{d}</option>
          ))}
        </select>

        <select onChange={(e) => setCropFilter(e.target.value)}>
          <option value="">
            {lang === "en" ? "Select Crop (Fasal)" : "फसल चुनें"}
          </option>
          {crops.map((c, i) => (
            <option key={i} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <MspVsMandi data={filteredData} lang={lang} />
      
      

      <MandiTable data={filteredData} lang={lang} />
      <MandiChart data={filteredData} lang={lang} />

     

    </div>
  );
};

export default MandiPrices;
