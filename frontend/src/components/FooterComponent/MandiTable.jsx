import "./MandiPrices.css";
const MandiTable = ({ data, lang }) => {
  return (
    <div className="table-responsive">
      <table className="mandi-table">
        <thead>
          <tr>
            <th>{lang === "en" ? "State" : "राज्य"}</th>
            <th>{lang === "en" ? "District" : "जिला"}</th>
            <th>{lang === "en" ? "Mandi" : "मंडी"}</th>
            <th>{lang === "en" ? "Crop" : "फसल"}</th>
            <th>{lang === "en" ? "Price ₹" : "भाव ₹"}</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, i) => (
            <tr key={i}>
              <td>{item.state}</td>
              <td>{item.district}</td>
              <td>{item.market}</td>
              <td>{item.commodity}</td>
              <td>₹{item.modal_price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MandiTable;
