import React, { Component } from "react";
import type { FormEvent, CSSProperties } from "react";
interface State {
  color: string;
  bgColor: string;
}
export default class Bai2 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      color: "",
      bgColor: "",
    };
  }
  handChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({
      color: event.target.value,
    });
  };
  handSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    this.setState({
      bgColor: this.state.color,
    });
  };
  render() {
    const styleForm: CSSProperties = {
      display: "flex",
      flexDirection: "column",
      gap: 10,
      width: 100,
    };
    return (
      <div style={{paddingLeft:50}}>
        <h3>Form</h3>
        <form action="" onSubmit={this.handSubmit} style={styleForm}>
          <label htmlFor="color">Mau sac</label>
          <input
            type="text"
            name="color"
            value={this.state.color}
            onChange={this.handChange}
          />
          <div
            style={{
              backgroundColor: this.state.bgColor,
              width: 100,
              height: 25,
            }}
          ></div>
          <button type="submit" style={{width:100, border: '1px solid black'}}>Submit</button>
        </form>
      </div>
    );
  }
}
