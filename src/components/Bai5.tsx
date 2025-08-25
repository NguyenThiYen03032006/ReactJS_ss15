import { Component } from "react";
import type { CSSProperties } from "react";
import Bai5_tbody from "./Bai5_tbody";
import Bai5_page from "./Bai5_page";
import "./Bai5.css";
export default class Bai5 extends Component {
  render() {
    const style: CSSProperties = {
      display: "flex",
      flexDirection: "column",
    };
    const styleTable: CSSProperties = {
      display: "flex",
      flexDirection: "column",
    };
    return (
      <div style={style}>
        <div className="nav">
          <div>
            <button>Them moi sinh vien</button>
          </div>
          <div className="select-input">
            <select>
              <option value="choose">Sap xep theo tuoi</option>
              <option value="choose">Sap xep theo ten</option>
              <option value="choose">Sap xep theo ten</option>
            </select>
            <input
              className="input"
              type="text"
              placeholder="Tim kiem tu khoa theo ten hoac email"
            />
          </div>
        </div>
        <div>
          <table style={styleTable}>
            <thead>
              <tr className="tr">
                <th className="stt">STT</th>
                <th className="msv">Ma sinh vien</th>
                <th className="tensv">Ten sinh vien</th>
                <th className="msv">Ngay sinh</th>
                <th className="tensv">Email</th>
                <th className="tensv">Trang thai</th>
                <th className="cn" colSpan={3}>
                  Chuc nang
                </th>
              </tr>
            </thead>
            <Bai5_tbody />
          </table>
          <Bai5_page />
        </div>
      </div>
    );
  }
}
