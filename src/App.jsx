import star from "./assets/images/icon-star.svg";
import plus from "./assets/images/icon-plus.svg";
import minus from "./assets/images/icon-minus.svg";
import data from "./util/data.json";
import { useState } from "react";

export default function App() {
  const [datas, setDatas] = useState(data);

  const handleClick = (id) => {
    setDatas((current) =>
      current.map((item) =>
        item.id === id ? { ...item, isActive: !item.isActive } : item,
      ),
    );
  };

  return (
    <article className="box">
      <div className="title-box">
        <img className="star" src={star} alt="star" />
        <h1 id="title">FAQs</h1>
      </div>
      <ul className="data-list">
        {datas.map((data) => (
          <li key={data.id} className="list-item">
            <div className="top-list">
              <p
                className={`title isActive ${data.isActive && "active"}`}
                onClick={() => handleClick(data.id)}
              >
                {data.title}
              </p>
              <img
                className="operation"
                src={data.isActive ? plus : minus}
                alt="Operation"
                onClick={() => handleClick(data.id)}
              />
            </div>
            {data.isActive && <p className="des">{data.des}</p>}
          </li>
        ))}
      </ul>
    </article>
  );
}
